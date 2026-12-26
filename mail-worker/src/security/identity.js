import { create1017Key } from '../1017k.js';
import BizError from '../error/biz-error';
import userService from '../service/user-service';
import roleService from '../service/role-service';
import settingService from '../service/setting-service';
import accountService from '../service/account-service';
import emailUtils from '../utils/email-utils';
import verifyUtils from '../utils/verify-utils';
import { isDel, userConst } from '../const/entity-const';

export function identityClient(env) {
    return create1017Key(env);
}

export async function localIdentity(c, centerUser) {
    const binding = await c.env.db.prepare('SELECT user_id FROM identity_binding WHERE center_id = ?')
        .bind(centerUser.id).first();
    if (!binding) return null;
    const user = await userService.selectByIdIncludeDel(c, binding.user_id);
    if (!user || user.isDel === isDel.DELETE || user.status === userConst.status.BAN) {
        throw new BizError('Cloud Mail account is disabled', 403);
    }
    return user;
}

export async function registerIdentity(c, centerUser, email) {
    if (await localIdentity(c, centerUser)) throw new BizError('Account already bound', 409);
    if (typeof email !== 'string' || !verifyUtils.isEmail(email) || email.includes('+')) {
        throw new BizError('Invalid email address', 400);
    }
    email = email.toLowerCase();
    const { domainList, minEmailPrefix, emailPrefixFilter } = await settingService.query(c);
    const prefix = emailUtils.getName(email);
    const role = await roleService.selectDefaultRole(c);
    if (!domainList.includes('@' + emailUtils.getDomain(email)) || prefix.length < minEmailPrefix ||
        prefix.length > 64 || emailPrefixFilter.some(filter => prefix.includes(filter)) ||
        !role || (centerUser.role !== 'admin' && !roleService.hasAvailDomainPerm(role.availDomain, email))) {
        throw new BizError('Email address is unavailable', 400);
    }
    if (await userService.selectByEmailIncludeDel(c, email) || await accountService.selectByEmailIncludeDel(c, email)) {
        throw new BizError('Email address is already reserved. Ask an administrator to bind the existing account.', 409);
    }
    const db = c.env.db;
    try {
        await db.batch([
            db.prepare("INSERT INTO user (email, type, password, salt) VALUES (?, ?, '', '')").bind(email, role.roleId),
            db.prepare('INSERT INTO account (email, name, user_id) SELECT ?, ?, user_id FROM user WHERE email = ?').bind(email, prefix, email),
            db.prepare('INSERT INTO identity_binding (center_id, user_id) SELECT ?, user_id FROM user WHERE email = ?').bind(centerUser.id, email),
        ]);
    } catch (error) {
        if (String(error.message).includes('CONSTRAINT')) throw new BizError('Account or address already reserved', 409);
        throw error;
    }
}
