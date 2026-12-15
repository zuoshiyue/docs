# 踩过的坑

都是真踩过的，写下来省得再犯。

## 1. GitHub App 改不了 workflow 文件

用 GitHub App（mcode-tools connector）改普通文件没问题，但改 ``.github/workflows/` 下的文件会报：

```text
403 Resource not accessible by integration
```

**解法**：改工作流走 REST API，用 PAT（`GITHUB_TOKEN`）：

```bash
curl -X PUT https://api.github.com/repos/zuoshiyue/docs/contents/.github/workflows/pages.yml \
  -H "Authorization: token $GITHUB_TOKEN" \
  -d '{"message":"update workflow","content":"<base64>","sha":"<old sha>","branch":"main"}'
```

`content` 必须 base64 编码，改已有文件要带上旧的 blob sha。

## 2. 连续 push 被拒（非快进）

排队中的 CI 推送还没落地，你又推了一次，就会报：

```text
failed to push some refs
```

**解法**：一次提交完，等 CI 跑完再推下一次。

## 3. 同一仓库有并行 session 在提交

作者身份是你本人，所以另一个会话可能在你推送前后插队。**推送前务必 `fetch` + `rebase`**；被拒基本就是对方插队了。

## 4. git push / fetch 到 github.com 频繁 TLS 握手失败

报 `GnuTLS recv error -110` 或 `Empty reply from server`。这是网络层问题，不是仓库问题。

**解法**：git 通道连续失败就改走 REST API：

```bash
# 1. 拿 sha
curl -s -H "Authorization: token $GITHUB_TOKEN" \
  "https://api.github.com/repos/zuoshiyue/docs/contents/README.md?ref=main" | jq -r .sha

# 2. 带上 sha 覆盖
curl -X PUT https://api.github.com/repos/zuoshiyue/docs/contents/README.md \
  -H "Authorization: token $GITHUB_TOKEN" \
  -d '{"message":"update","content":"<base64>","sha":"<sha>","branch":"main"}'
```

一次一个文件。推送到 `github.io` 根仓库时，URL 要带 token：`https://x-access-token:TOKEN@github.com/...`，并加 `-c http.version=HTTP/1.1` 重试。

## 5. CDN 在国内抽风

jsDelivr / unpkg 的 TLS 握手失败率不低（和上面第 4 条同一个成因）。所以本文档站的 docsify 依赖**全部本地化**，不引外链。

## 6. 子路径站点的绝对路径

站点挂在 `/docs/` 下时，`/assets/style.css` 这种绝对路径会 404。本地预览看不出来，一上线就白板。

## 7. Markdown 里写代码块

用 `~~~` 或缩进，别在一段代码块里嵌套另一种围栏——渲染出来容易串味。

## 8. 私有仓库搜不到

`aqua-cup` 是私有仓库，公开 API 和 `search_repositories` 查不到它，但 discovery 脚本和 GitHub App 都有权限。别因为「搜不到」就以为仓库没了。
