import http from '@/axios/index.js';

export function loginUserInfo() {
    return http.get('/my/loginUserInfo')
}


export function userDelete() {
    return http.delete('/my/delete')
}

