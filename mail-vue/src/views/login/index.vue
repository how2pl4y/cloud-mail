<template>
  <div class="login-page" :style="backgroundStyle">
    <section class="login-panel">
      <img src="/mail.png" alt="" width="64" height="64" />
      <h1>{{ settingStore.settings.title || 'Cloud Mail' }}</h1>
      <template v-if="identity?.loginOnly">
        <p>{{ zh ? `已登录 1017K：${identity.username}` : `Signed in as ${identity.username}` }}</p>
        <p>{{ $t('guestLoginOnly') }}</p>
        <el-button text @click="signOut">{{ zh ? '退出登录' : 'Sign out' }}</el-button>
      </template>
      <template v-else-if="identity && !identity.bound">
        <p>{{ zh ? `已登录 1017K：${identity.username}` : `Signed in as ${identity.username}` }}</p>
        <template v-if="identity.permissions?.includes('account:register')">
        <p>{{ zh ? '创建并绑定一个新的邮箱地址。已有邮箱请联系管理员绑定。' : 'Create and bind a new address. Ask an administrator to bind an existing mailbox.' }}</p>
        <el-input v-model="prefix" :placeholder="zh ? '邮箱名称' : 'Mailbox name'" @keyup.enter="register">
          <template #append>
            <el-select v-model="domain" style="width: 170px">
              <el-option v-for="item in identity.domains" :key="item" :value="item" :label="item" />
            </el-select>
          </template>
        </el-input>
        <el-button type="primary" :loading="loading" :disabled="!prefix || !domain" @click="register">{{ zh ? '创建并绑定邮箱' : 'Create and bind mailbox' }}</el-button>
        </template>
        <p v-else>{{ $t('bindingPermissionRequired') }}</p>
        <el-button text @click="signOut">{{ zh ? '退出登录' : 'Sign out' }}</el-button>
      </template>
      <template v-else>
        <p>{{ zh ? '使用获得授权的 1017K 统一通行证访问邮箱。' : 'Access your mailbox with an authorized 1017K account.' }}</p>
        <el-button type="primary" @click="signIn">{{ zh ? '使用 1017K 登录' : 'Sign in with 1017K' }}</el-button>
      </template>
      <a href="/auth/account">{{ zh ? '管理 1017K 账号' : 'Manage 1017K account' }}</a>
    </section>
  </div>
</template>
<script setup>
import { computed, ref } from 'vue';
import { useSettingStore } from '@/store/setting.js';
import { useUserStore } from '@/store/user.js';
import { registerIdentity, logout } from '@/request/identity.js';
import { cvtR2Url } from '@/utils/convert.js';
const settingStore = useSettingStore();
const identity = useUserStore().identity;
const zh = computed(() => settingStore.lang === 'zh');
const prefix = ref('');
const domain = ref(identity?.domains?.[0] || '');
const loading = ref(false);
const backgroundStyle = computed(() => settingStore.settings.background ? { backgroundImage: `url(${cvtR2Url(settingStore.settings.background)})` } : {});
function signIn() { location.assign('/auth/login?returnTo=%2Finbox'); }
async function register() {
  loading.value = true;
  try {
    await registerIdentity(prefix.value + domain.value);
    location.replace('/inbox');
  } finally { loading.value = false; }
}
async function signOut() { await logout(); location.replace('/login'); }
</script>
<style scoped>
.login-page { min-height: 100vh; display: grid; place-items: center; padding: 20px; background-size: cover; background-position: center; }
.login-panel { box-sizing: border-box; width: min(440px, 100%); padding: 32px; display: flex; flex-direction: column; gap: 16px; align-items: stretch; text-align: center; background: var(--el-bg-color); border: 1px solid var(--el-border-color); border-radius: 12px; }
.login-panel img { align-self: center; } .login-panel h1, .login-panel p { margin: 0; } .login-panel p { line-height: 1.6; color: var(--el-text-color-secondary); }
.login-panel :deep(.el-button) { margin: 0; } .login-panel a { color: var(--el-color-primary); }
</style>
