# 私人阅读进度：启用与验收
公开 Pages 仍是静态阅读器；论文与制作状态在 Git，个人状态只在私人 Postgres 中。没有配置时沿用旧的设备本地标记，不据此生成重写队列。

1. 拥有者创建或指定专用 Supabase 项目，在 SQL Editor 执行一次 [reading-progress.sql](reading-progress.sql)。此版本仅允许通过 GitHub 验证、身份关联到 sk-yan（数字 ID 139631602）的用户读写自己的记录。若部署 fork，先同时修改数据库及前端的拥有者 ID。不要把 auth 或 atlas_private 加到 exposed schemas；确保 Data API 对 public.atlas_reading 启用。
2. 在 Supabase Authentication 设置允许 GitHub provider。按[官方步骤](https://supabase.com/docs/guides/auth/social-sign-in/auth-github)创建 GitHub OAuth App，回调为项目控制台提供的 /auth/v1/callback。Client Secret 只填入 Supabase 控制台。关闭不需的登录方式。Site URL 和精确 redirect allowlist 都填 https://sk-yan.github.io/paper-reader/；不要加通配符。
3. GitHub 仓库 Settings → Secrets and variables → Actions → Variables：设置 ATLAS_DB_URL（https://项目号.supabase.co，不带末尾斜杠）和 ATLAS_DB_PUBLISHABLE_KEY（sb_publishable_ 开头）。这两个值会进入公开 JS。严禁填 secret/service_role、数据库密码或 GitHub token。重新运行 Publish Paper Atlas frontend 工作流。
4. 用保存旧标记的浏览器进入首页，用 GitHub 登录，点“合并本机 N 篇已读”。按账号和论文主键只插入缺少的记录，多次运行不会覆盖已有记录；旧标记不删除。其他用过的浏览器也应登录合并。若发生冲突，以云端为准，拥有者可手工修正。老域名或不同浏览器的 localStorage 无法跨域自动读取。
5. 页面只有未读和已读：没有记录及原来的在读均显示未读。点一次标为已读，再点一次恢复未读。首次打开不批量写库；既有已读记录不变。卡片在云端保存并回读成功后翻面。旧标记的导入时间不是历史真实完读日期。显示的默认未读不改变下方重写前核对规则。
6. 第二台设备登录：同一论文应显示相同状态；无痕未登录、另一 GitHub 账号均不能获得拥有者数据。断网后尝试标记，不应显示保存成功。不要把真实阅读清单、截图、访问令牌、SQL 查询结果提交到 Git。

## 重写前与发布前都查
在私人 SQL Editor 中运行下列查询（不要把服务密钥交给聊天或前端）。开始时选候选；发布前针对本批 slug 重新执行，以最新结果为准。查不到记录、权限失败、数据过期或状态已变为 read 均跳过；不从公开 Git 构建历史推断状态。复查和公开发布不是同一事务；未经复查不发布。
```sql
select r.slug, r.status, r.updated_at from public.atlas_reading r
join auth.identities i on i.user_id=r.user_id
where i.provider='github' and i.provider_id='139631602'
  and r.status in ('reading','unread')
order by r.updated_at;
```
部署前也可运行 [test-reading.sql](test-reading.sql) 在一次性本地 PostgreSQL 测试库里配合仓库 migration 检查权限；不要在真实 auth 表中插入测试身份。
