import {useUserStore} from "@/store/user.js";
import {useSettingStore} from "@/store/setting.js";
import {useAccountStore} from "@/store/account.js";
import {loginUserInfo} from "@/request/my.js";
import {permsToRouter} from "@/perm/perm.js";
import router from "@/router";
import {websiteConfig} from "@/request/setting.js";
import i18n from "@/i18n/index.js";
import { identityStatus } from "@/request/identity.js";

export async function init() {
    document.title = '\u200B'

    const settingStore = useSettingStore();
    const userStore = useUserStore();
    const accountStore = useAccountStore();

    localStorage.removeItem('token');
    if (!settingStore.lang) {
        let lang = navigator.language.split('-')[0]
        lang = lang === 'zh' ? lang : 'en'
        settingStore.lang = lang
    }

    i18n.global.locale.value = settingStore.lang

    const [setting, identity] = await Promise.all([
        websiteConfig(), identityStatus().catch(() => null),
    ]);
    settingStore.settings = setting;
    settingStore.domainList = identity?.domains || setting.domainList;
    document.title = setting.title;
    userStore.identity = identity;
    if (identity?.bound && !identity.loginOnly) {
        const user = await loginUserInfo().catch(() => null);
        if (user) {
            accountStore.currentAccountId = user.account.accountId;
            accountStore.currentAccount = user.account;
            userStore.user = user;
            permsToRouter(user.permKeys).forEach(route => router.addRoute('layout', route));
        }
    }
}
