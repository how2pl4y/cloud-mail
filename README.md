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
| `/api/identity/status`、`/api/identity/register` | 中心 `admin` 或 `member`，注册另需 `account:register`，使用稳定的中心用户 ID 绑定新邮箱，校验 CSRF、域名、地址冲突及默认资源策略 |
| 邮箱、邮件、收藏、个人设置 | 已绑定且未禁用的中心 `member` 或 `admin`，逐项校验中心权限、资源归属及配额，写操作校验 CSRF |
| 系统设置、用户、角色、全体邮件、分析及开放 API 密钥生成 | 中心应用 `admin` 且具备对应的管理权限，写操作校验 CSRF |
| `/api/public/emailList` | 独立的开放 API 密钥 |
| 网站配置、邮件 Webhook、Telegram 签名查看链接和现有静态资源 | 保留原有访问协议 |

迁移已有账号先执行 `mail-worker/migrations/1017k.sql`，由管理员根据中心 `users.id` 和本地 `user.user_id` 确认并插入 `identity_binding`。已有邮箱不允许通过同名注册认领。未绑定的旧业务记录等待管理员后续授权和绑定。新登录验证后执行 `retire-legacy-login.sql`，清理旧用户会话 KV 并刷新设置缓存。邮件、邮箱、附件和其他业务记录保持原有 ID。

### 1017K 应用权限配置

在中心服务管理的 `cloud-mail` 卡片中，填写用户、角色和需要授予的权限，权限之间用英文逗号分隔。应用角色限定权限范围，每项权限均需明确授予，包括 `admin`。角色为 `member` 的账户无法获得跨用户的管理权限，即使在其权限列表中填写管理权限。

| 普通功能权限 | 用途 |
| --- | --- |
| `account:register` | 首次创建并绑定新邮箱 |
| `account:query` | 查看自己的邮箱地址列表 |
| `account:add`、`account:set`、`account:delete` | 添加、修改、删除自己的邮箱地址 |
| `email:query` | 查看、标记已读、收藏自己的邮件 |
| `email:send`、`email:delete` | 发送和删除自己的邮件 |
| `my:delete` | 注销自己的 Cloud Mail 账号 |

普通用户完整功能权限（角色 `member`）：

```text
account:register,account:query,account:add,account:set,account:delete,email:query,email:send,email:delete,my:delete
```

| 管理权限（仅角色 `admin`） | 用途 |
| --- | --- |
| `user:query`、`user:set-status`、`user:set-type`、`user:reset-send`、`user:delete` | 用户查看、停用/恢复、资源策略分配、发件计数重置、删除 |
| `role:query`、`role:add`、`role:set`、`role:delete` | 查看、新建、设置、删除资源策略 |
| `all-email:query`、`all-email:delete` | 查看与删除全体邮件 |
| `analysis:query` | 查看统计分析 |
| `setting:query`、`setting:set` | 查看和修改系统设置 |
| `public:token` | 签发独立的开放 API 密钥 |

管理员完整权限（角色 `admin`）：

```text
account:register,account:query,account:add,account:set,account:delete,email:query,email:send,email:delete,my:delete,user:query,user:set-status,user:set-type,user:reset-send,user:delete,role:query,role:add,role:set,role:delete,all-email:query,all-email:delete,analysis:query,setting:query,setting:set,public:token
```

如需只读管理员，仅授予所需查看权限。在 Cloud Mail 的「权限与资源策略」页面管理本地发件限额、邮箱数量、可用域名和拦截规则。中心功能授权和本地资源限制共同生效，旧的本地功能权限勾选结果不再参与授权。中心撤销角色或权限后，后端下一次请求即执行新的授权结果。已打开的页面刷新后反映菜单变化。
