import http from '@/axios/index.js';

export async function csrfToken() {
    const response = await fetch('/auth/csrf', { cache: 'no-store' });
    const payload = await response.json();
    if (!response.ok || !payload.ok) throw new Error('1017K authentication required');
    return payload.data.csrfToken;
}

export function identityStatus() {
    return http.get('/identity/status', { noMsg: true });
}

export function registerIdentity(email) {
    return http.post('/identity/register', { email });
}

export async function logout() {
    const response = await fetch('/auth/logout', {
        method: 'POST', headers: { 'X-CSRF-Token': await csrfToken() },
    });
    if (!response.ok) throw new Error('1017K logout failed');
}
