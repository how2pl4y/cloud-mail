import app from '../hono/hono';
import result from '../model/result';
import { localIdentity, registerIdentity } from '../security/identity';
import settingService from '../service/setting-service';

app.get('/identity/status', async c => {
    const centerUser = c.get('centerUser');
    const user = await localIdentity(c, centerUser);
    const { domainList } = await settingService.query(c);
    return c.json(result.ok({
        bound: !!user, username: centerUser.username, role: centerUser.role,
        permissions: c.get('permissions'), domains: domainList,
        managementUrl: c.env.AUTH_ORIGIN + '/account/admin',
    }));
});

app.post('/identity/register', async c => {
    const { email } = await c.req.json();
    await registerIdentity(c, c.get('centerUser'), email);
    return c.json(result.ok());
});
