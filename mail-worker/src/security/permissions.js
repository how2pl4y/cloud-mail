// Application permissions are issued by 1017K. Roles limit which permissions
// may be exercised; Cloud Mail still checks ownership, status and quotas.
export const MEMBER_PERMISSIONS = Object.freeze([
    'account:register', 'account:query', 'account:add', 'account:set', 'account:delete',
    'email:query', 'email:send', 'email:delete', 'my:delete',
]);

export const ADMIN_PERMISSIONS = Object.freeze([
    ...MEMBER_PERMISSIONS,
    'user:query', 'user:set-status', 'user:set-type', 'user:reset-send', 'user:delete',
    'role:query', 'role:add', 'role:set', 'role:delete',
    'all-email:query', 'all-email:delete', 'analysis:query',
    'setting:query', 'setting:set', 'public:token',
]);

export function effectivePermissions(centerUser) {
    const allowed = centerUser.role === 'admin' ? ADMIN_PERMISSIONS :
        centerUser.role === 'member' ? MEMBER_PERMISSIONS : [];
    return allowed.filter(permission => centerUser.permissions.includes(permission));
}

// A permission is required on every human business entry point. Profile and
// binding status are available to any valid application role so users can
// discover their current access or obtain a registration permission.
export const ROUTE_PERMISSIONS = Object.freeze({
    '/identity/register': ['account:register'],
    '/my/loginUserInfo': [],
    '/my/delete': ['my:delete'],
    '/email/list': ['email:query'],
    '/email/latest': ['email:query'],
    '/email/attList': ['email:query'],
    '/email/read': ['email:query'],
    '/email/send': ['email:send'],
    '/email/delete': ['email:delete'],
    '/star/list': ['email:query'],
    '/star/add': ['email:query'],
    '/star/cancel': ['email:query'],
    '/account/list': ['account:query'],
    '/account/add': ['account:add'],
    '/account/delete': ['account:delete'],
    '/account/setName': ['account:set'],
    '/account/setAllReceive': ['account:set'],
    '/account/setAsTop': ['account:set'],
    '/analysis/echarts': ['analysis:query'],
    '/role/list': ['role:query'],
    '/role/tree': ['role:query'],
    '/role/selectUse': ['role:query', 'user:query', 'user:set-type'],
    '/role/add': ['role:add'],
    '/role/set': ['role:set'],
    '/role/setDefault': ['role:set'],
    '/role/delete': ['role:delete'],
    '/user/list': ['user:query'],
    '/user/allAccount': ['user:query'],
    '/user/delete': ['user:delete'],
    '/user/deleteAccount': ['user:delete'],
    '/user/setStatus': ['user:set-status'],
    '/user/restore': ['user:set-status'],
    '/user/setType': ['user:set-type'],
    '/user/resetSendCount': ['user:reset-send'],
    '/allEmail/list': ['all-email:query'],
    '/allEmail/latest': ['all-email:query'],
    '/allEmail/delete': ['all-email:delete'],
    '/allEmail/batchDelete': ['all-email:delete'],
    '/setting/query': ['setting:query'],
    '/setting/set': ['setting:set'],
    '/setting/setBackground': ['setting:set'],
    '/setting/deleteBackground': ['setting:set'],
    '/setting/setBlacklist': ['setting:set'],
    '/public/genToken': ['public:token'],
});
