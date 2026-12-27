import BizError from '../error/biz-error';
import constant from '../const/constant';
import KvConst from '../const/kv-const';
import { applicationRole, effectivePermissions, ROUTE_PERMISSIONS } from './permissions';
import { t } from '../i18n/i18n';
import app from '../hono/hono';
import { identityClient, localIdentity } from './identity';

const publicRoutes = new Set(['/setting/websiteConfig', '/webhooks']);
const retiredRoutes = /^(?:\/login|\/register|\/logout|\/oauth|\/regKey|\/user\/add|\/user\/setPwd|\/my\/resetPassword|\/public\/addUser)(?:\/|$)/;
app.use('*', async (c, next) => {
    const path = c.req.path;
    if (retiredRoutes.test(path)) throw new BizError('This login or registration endpoint has been retired', 410);
    if (publicRoutes.has(path) || path.startsWith('/telegram/getEmail/') || path.startsWith('/oss/') || path.startsWith('/init/')) return next();
    if (path === '/public/emailList') {
        const token = await c.env.kv.get(KvConst.PUBLIC_KEY);
        if (!token || c.req.header(constant.TOKEN_HEADER) !== token) throw new BizError(t('publicTokenFail'), 401);
        return next();
    }
    let key;
    try { key = identityClient(c.env); } catch { throw new BizError('1017K authentication unavailable', 503); }
    const guard = await key.requireUser(c.req.raw);
    if (!guard.ok) throw new BizError('1017K authentication required', guard.response.status);
    const centerUser = guard.user;
    const role = applicationRole(centerUser);
    if (!role) throw new BizError(t('unauthorized'), 403);
    if (!['GET', 'HEAD', 'OPTIONS'].includes(c.req.method) && !await key.verifyCsrf(c.req.raw)) {
        throw new BizError('Invalid CSRF token', 403);
    }
    c.header('Cache-Control', 'no-store');
    c.set('centerUser', centerUser);
    c.set('applicationRole', role);
    if (role === 'guest' && path !== '/identity/status') {
        return c.json({ code: 403, message: t('unauthorized'), reason: 'guest' }, 403);
    }
    const effective = effectivePermissions(role);
    c.set('permissions', effective);
    if (path === '/identity/status') return next();
    const user = await localIdentity(c, centerUser);
    const required = ROUTE_PERMISSIONS[path];
    if (!required || (required.length && !required.some(permission => effective.includes(permission)))) {
        throw new BizError(t('unauthorized'), 403);
    }
    if (path === '/identity/register') return next();
    if (!user) throw new BizError('Bind a Cloud Mail address first', 409);
    c.set('user', user);
    c.set('admin', role === 'admin');
    return next();
});
