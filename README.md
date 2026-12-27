<p align="center">
    <img src="doc/demo/logo.png" width="80px" />
    <h1 align="center">Cloud Mail</h1>
    <p align="center">基于 Cloudflare 的简约响应式邮箱服务，支持邮件发送、附件收发 🎉</p> 
    <p align="center">
        简体中文 | <a href="/README-en.md" style="margin-left: 5px">English </a>
    </p>
    <p align="center">
        <a href="https://github.com/maillab/cloud-mail/tree/main?tab=MIT-1-ov-file" target="_blank" >
            <img src="https://img.shields.io/badge/license-MIT-green" />
        </a>    
        <a href="https://github.com/maillab/cloud-mail/releases" target="_blank" >
            <img src="https://img.shields.io/github/v/release/maillab/cloud-mail" alt="releases" />
        </a>  
        <a href="https://github.com/maillab/cloud-mail/issues" >
            <img src="https://img.shields.io/github/issues/maillab/cloud-mail" alt="issues" />
        </a>  
        <a href="https://github.com/maillab/cloud-mail/stargazers" target="_blank">
            <img src="https://img.shields.io/github/stars/maillab/cloud-mail" alt="stargazers" />
        </a>  
        <a href="https://github.com/maillab/cloud-mail/forks" target="_blank" >
            <img src="https://img.shields.io/github/forks/maillab/cloud-mail" alt="forks" />
        </a>
    </p>
    <p align="center">
        <a href="https://trendshift.io/repositories/20459" target="_blank" >
            <img src="https://trendshift.io/api/badge/repositories/20459" alt="trendshift" >
        </a>
    </p>
</p>


## 项目简介

只需要一个域名，就可以创建多个不同的邮箱，类似各大邮箱平台，本项目支持署到 Cloudflare Workers ，降低服务器成本，搭建自己的邮箱服务

## 项目展示

- [在线演示](https://skymail.ink)<br>
- [部署文档](https://doc.skymail.ink)<br>

| ![](/doc/demo/demo1.png) | ![](/doc/demo/demo2.png) |
|-----------------------|-----------------------|
| ![](/doc/demo/demo3.png) | ![](/doc/demo/demo4.png) |




## 功能介绍

- **💰 低成本使用**： 可部署到 Cloudflare Workers 降低服务器成本

- **💻 响应式设计**：响应式布局自动适配PC和大部分手机端浏览器

- **📧 邮件发送**：集成Resend发送邮件，支持群发，内嵌图片和附件发送，发送状态查看

- **🛡️ 管理员功能**：可以对用户，邮件进行管理，RABC权限控制对功能及使用资源限制

- **📦 附件收发**：支持收发附件，使用R2对象存储保存和下载文件

- **🔔 邮件推送**：接收邮件后可以转发到TG机器人或其他服务商邮箱

- **📡 开放API**：支持使用API批量生成用户，多条件查询邮件 

- **🔢 验证码识别**：使用Workers AI，自动识别邮件验证码 

- **📈 数据可视化**：使用ECharts对系统数据详情，用户邮件增长可视化显示

- **🎨 个性化设置**：可以自定义网站标题，登录背景，透明度

- **🤖 人机验证**：集成Turnstile人机验证，防止人机批量注册

- **📜 更多功能**：正在开发中...



## 技术栈

- **平台**：[Cloudflare Workers](https://developers.cloudflare.com/workers/)

- **Web框架**：[Hono](https://hono.dev/)

- **ORM：**[Drizzle](https://orm.drizzle.team/)

- **前端框架**：[Vue3](https://vuejs.org/) 

- **UI框架**：[Element Plus](https://element-plus.org/) 

- **邮件推送：** [Resend](https://resend.com/)

- **缓存**：[Cloudflare KV](https://developers.cloudflare.com/kv/)

- **数据库**：[Cloudflare D1](https://developers.cloudflare.com/d1/)

- **文件存储**：[Cloudflare R2](https://developers.cloudflare.com/r2/)

## 目录结构

```
cloud-mail
├── mail-worker				    # worker后端项目
│   ├── src                  
│   │   ├── api	 			    # api接口层			
│   │   ├── const  			    # 项目常量
│   │   ├── dao                 # 数据访问层
│   │   ├── email			    # 邮件处理接收
│   │   ├── entity			    # 数据库实体
│   │   ├── error			    # 自定义异常
│   │   ├── hono			    # web框架配置、拦截器、全局异常等
│   │   ├── i18n			    # 语言国际化
│   │   ├── init			    # 数据库缓存初始化
│   │   ├── model			    # 响应体数据封装
│   │   ├── security			# 身份权限认证
│   │   ├── service			    # 业务服务层
│   │   ├── template			# 消息模板
│   │   ├── utils			    # 工具类
│   │   └── index.js			# 入口文件
│   ├── pageckge.json			# 项目依赖
│   └── wrangler.toml			# 项目配置
│
├── mail-vue				    # vue前端项目
│   ├── src
│   │   ├── axios 			    # axios配置
│   │   ├── components			# 自定义组件
│   │   ├── echarts			    # echarts组件导入
│   │   ├── i18n			    # 语言国际化
│   │   ├── init			    # 入站初始化
│   │   ├── layout			    # 主体布局组件
│   │   ├── perm			    # 权限认证
│   │   ├── request			    # api接口
│   │   ├── router			    # 路由配置
│   │   ├── store			    # 全局状态管理
│   │   ├── utils			    # 工具类
│   │   ├── views			    # 页面组件
│   │   ├── app.vue			    # 入口组件
│   │   ├── main.js			    # 入口js
│   │   └── style.css			# 全局css
│   ├── package.json			# 项目依赖
└── └── env.release				# 项目配置
```

## 赞助

<a href="https://doc.skymail.ink/support.html" >
<img width="170px" src="./doc/images/support.png" alt="">
</a>

## 许可证

本项目采用 [MIT](LICENSE) 许可证	


## 交流

[Telegram](https://t.me/cloud_mail_tg)




## 1017K 统一通行证

此分支通过 Worker 的 `AUTH` 命名 Service Binding 接入 `1017-key` 的 `AuthService`，使用 `APP_ID=cloud-mail`。部署前配置 `APP_ORIGIN`、`AUTH_ORIGIN`，并将中心登记的 `APP_SECRET` 和独立生成的 `TX_SECRET` 设置为 Worker Secret。初始化数据库使用独立的 `INIT_SECRET`。如需保留 Telegram 邮件查看链接，配置 `TELEGRAM_LINK_SECRET`（仅验证邮件分享链接）。

| 入口 | 授权及业务边界 |
| --- | --- |
| `/auth/*` | 1017K SDK 管理登录、回调、CSRF、退出、账号管理 |
| `/api/identity/status`、`/api/identity/register` | `admin` 或 `user` 可以创建绑定邮箱，绑定使用中心稳定用户 ID，校验 CSRF、域名、地址冲突及默认资源策略；`guest` 仅可查询登录状态 |
| 邮箱、邮件、收藏、个人设置 | 已绑定且未禁用的 `user` 或 `admin`，检查权限范围、资源归属及配额，写操作校验 CSRF |
| 系统设置、用户、角色、全体邮件、分析及开放 API 密钥生成 | `admin`，写操作校验 CSRF |
| `/api/public/emailList` | 独立的开放 API 密钥 |
| 网站配置、邮件 Webhook、Telegram 签名查看链接和现有静态资源 | 保留原有访问协议 |

迁移已有账号先执行 `mail-worker/migrations/1017k.sql`，由管理员根据中心 `users.id` 和本地 `user.user_id` 确认并插入 `identity_binding`。已有邮箱不允许通过同名注册认领。未绑定的旧业务记录等待管理员后续授权和绑定。新登录验证后执行 `retire-legacy-login.sql`，清理旧用户会话 KV 并刷新设置缓存。邮件、邮箱、附件和其他业务记录保持原有 ID。

### 1017K 应用权限配置

在 1017K 服务管理的 `cloud-mail` 卡片中，为用户填写下列三个角色之一，并将「应用权限」填写为同名的单个值。

| 应用角色 | 应用权限 | 功能范围 |
| --- | --- | --- |
| `admin` | `admin` | 自己的邮箱和邮件，用户管理、资源策略、全体邮件、系统设置、统计与开放 API 管理 |
| `user` | `user` | 首次创建并绑定一个 Cloud Mail 账号，管理个人邮箱、收发邮件、收藏与个人设置 |
| `guest` | `guest` | 仅登录页，无邮箱注册、读取、写入或管理功能 |

角色与同名权限必须同时匹配。应用在后台自动展开对应的操作能力。每个 `admin` 或 `user` 1017K 账号最多绑定一个 Cloud Mail 用户账户，额外邮箱数量及发件限制由本地资源策略决定。

在 Cloud Mail 的「权限与资源策略」中管理发件限额、邮箱数量、可用域名和拦截规则。中心撤销访问或将角色降为 `guest` 后，后端下一次请求即阻止邮箱访问。已打开的页面刷新后反映角色变化。
