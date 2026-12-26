-- Run after 1017K cutover and explicit existing account bindings have been verified.
UPDATE user SET password = '', salt = '', reg_key_id = 0;
DELETE FROM reg_key;
UPDATE setting SET register=1, reg_key=1, register_verify=1,
    linuxdo_client_id='', linuxdo_client_secret='', linuxdo_switch=1,
    github_client_id='', github_client_secret='', github_switch=1,
    google_client_id='', google_client_secret='', google_switch=1;
DELETE FROM role_perm WHERE perm_id IN (
    SELECT perm_id FROM perm WHERE perm_key IN ('user:add','user:set-pwd')
    OR perm_key LIKE 'reg-key:%' OR name='注册密钥'
);
DELETE FROM perm WHERE perm_key IN ('user:add','user:set-pwd')
    OR perm_key LIKE 'reg-key:%' OR name='注册密钥';
-- Delete only auth-uid:* keys in the bound KV namespace and refresh setting: cache.
