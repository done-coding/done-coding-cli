# 发布流程（npm 可信发布，可选同版本发 PyPI）

发布由 `.github/workflows/oidc-release.yml` 一个工作流完成：PR 合并到 `prerelease`（预发，`alpha` 标签）或 `release`（正式，`latest` 标签）时触发。流程是先把 master 同步进目标分支，`lerna version` 定版本，再构建，再 `lerna publish from-package`，然后推分支与标签；正式发布时还会把 master 快进到 release，并把 prerelease 重置到 master。

正式发布的 `lerna version` 带 `--conventional-graduate`：当前是预发布版本（如 `0.0.1-alpha.4`）时转为正式版本，已是正式版本时不起作用。仓根 `package.json` 声明了 `pypi` 时，工作流还会把一个 Python 包以同一版本发到 PyPI，见文末「同版本发 PyPI」；没声明时 Python 步骤全部跳过，日志里只有一条「未声明 PyPI 包」的提示。

## 前提（缺一项就发布失败，不会改用别的方式）

ⓐ **npm 上逐包登记可信发布者**。在每个要发布的包的 npmjs.com 设置页「Trusted Publisher」里填：
   - GitHub 用户或组织；
   - 仓库名；
   - 工作流文件名 `oidc-release.yml`：只写文件名，带扩展名，大小写与拼写须完全一致；改文件名就要逐包重新登记。
   
   要求包的 `package.json` 里 `repository.url` 与该 GitHub 仓库完全一致。新建的登记须在 2 天内完成第一次成功发布，否则失效，要删掉重建。
ⓑ **仓库密钥 `RELEASE_GITHUB_TOKEN`**：用于检出、推分支与标签、快进 master；需要对这些分支的写权限。发布到 npm 不用任何 npm 令牌：工作流不设 `NODE_AUTH_TOKEN` / `NPM_TOKEN`，经 OIDC（`permissions.id-token: write`）换临时凭据。
ⓒ **工具版本**：可信发布要求 npm CLI 11.5.1 及以上、Node 22.14.0 及以上。工作流把 npm 升到 11.21.1，Node 用 22 的最新版；仓里的 lerna 须为 9（lerna 9 才支持经 OIDC 发布，lerna 7 没有这部分实现）。
ⓓ **只在 GitHub 托管的 runner 上运行**（不支持自托管 runner）；公开仓库发公开包时自动生成 provenance。

没有登记可信发布者、文件名对不上，或缺 `id-token: write` 时，发布步骤会以认证错误（`ENEEDAUTH` / Unable to authenticate）失败。工作流里没有长期令牌，所以不会悄悄改用其他凭据。

## 新包第一次发布

npm 的可信发布者只能在**已存在的包**的设置页里登记（官方文档的配置第一步是「到 npmjs.com 的包设置里找 Trusted Publisher」）。文档里没有写可信发布能不能创建尚不存在的包。所以按以下做法：

1. 新包第一次由包的维护者在本机手动发布（`npm publish --access public`；带 scope 的公开包必须加 `--access public`）。
2. 到该包设置页登记可信发布者（见上文 ⓐ），之后的版本走工作流。
3. 登记后 2 天内要有一次成功的工作流发布，否则登记失效。

来源：npm 官方文档 <https://docs.npmjs.com/trusted-publishers>（页脚最后编辑 2026-10-06）与 <https://docs.npmjs.com/generating-provenance-statements>（2026-05-04），查证日期 2026-11-16。文档没写到的地方，上面已标明是按文档推断。

## 已生成仓从旧的双工作流升级

旧版是 `release-publish.yml` 与 `prerelease-publish.yml` 两个文件，用 `secrets.NPM_TOKEN` 一条 `lerna publish`。升级步骤：

1. 用本模板最新版的 `.github/workflows/oidc-release.yml` 与本文件替换，删除那两个旧文件。
2. 仓根 `package.json`：`lerna` 升到 `9.0.7`；`engines.node` 改为 `>=20.19.0`（lerna 9 要求）。然后 `pnpm install`（不手改锁文件）。
3. 本机核对拆开的两步：`npx lerna version prerelease --preid alpha --no-git-tag-version --no-push --yes`，看各包版本和内部依赖版本是否一起更新；核对后用 `git checkout -- .` 还原。不要真的发布。
4. 按「前提」逐包在 npm 登记可信发布者（文件名 `oidc-release.yml`）。还没发过的包按「新包第一次发布」处理。
5. 全部登记完、确认一次工作流发布成功后，再删掉 GitHub 仓库里的 `NPM_TOKEN` 密钥。保留 `RELEASE_GITHUB_TOKEN`。

## 同版本发 PyPI（可选）

适用：仓里有一个要发到 PyPI 的 Python 库，与某个 npm 包共用一个版本号。工作流按声明执行，不按有没有 `pyproject.toml` 判断，所以 Python 服务等不发布的成员不受影响。

ⓐ **声明**：在仓根 `package.json` 加

   ```json
   "pypi": { "directory": "python", "versionFrom": "packages/api" }
   ```

   `directory` 是 Python 包目录（含 `pyproject.toml`），`versionFrom` 是共用版本号的 npm 包目录，都相对仓根。

ⓑ **版本同步**：仓根 `package.json` 的 `version` 生命周期脚本 `node scripts/pypi-version.mjs sync` 在 lerna 提交版本前，把 npm 包的版本写进 `pyproject.toml` 与 `uv.lock`（`X.Y.Z-alpha.N` 写作 `X.Y.ZaN`），两个包的版本落在同一个版本提交里。`pnpm check:pypi-version` 与提交钩子核对两包版本一致。monorepo-standalone 模板自带这个脚本与生命周期；用其他 monorepo 模板建的仓要声明 PyPI 包，须先把这两处补上，否则工作流在核对版本那一步停下，不上传任何包。

ⓒ **有声明时工作流多做的事**：安装 uv；`lerna version` 加 `--force-publish`（只改了 Python 包时 lerna 会判 npm 包「无变化」而不出版本，发布就此停住）；构建后 `uv build`；核对两包版本一致与版本形态（`prerelease` 只收 PEP 440 预发布 `aN` / `bN` / `rcN`，`release` 只收 `X.Y.Z`。PyPI 没有 dist-tag，上传即可安装，这道检查是防线）；npm 之后 `uv publish --trusted-publishing always` 上传 wheel 与 sdist。`--force-publish` 会让仓里每个 npm 包都出新版本，只发一个 npm 包的仓不受影响。

ⓓ **PyPI 可信发布登记**：PyPI 项目页 Manage → Publishing 添加 GitHub 发布者，填所有者、仓库名、工作流文件名 `oidc-release.yml`，环境名称留空（工作流没有声明 `environment:`，填了会被拒）。项目还不存在时在账号的 Publishing 页用 pending publisher 登记，第一次发布即创建项目。工作流不设 `UV_PUBLISH_TOKEN`，没登记时上传以认证错误失败。

ⓔ **从预发布转正式时，提交类型会影响版本号**：`--conventional-graduate` 之外还按约定式提交定级，0.x 版本上的 `feat:` 会升次版本，例如 `0.0.1-alpha.4` 直接成了 `0.1.0`。

ⓕ **中途失败**：npm 已上传、PyPI 失败时，在同一个标签的提交上补传（`uv build --project <目录>` 后 `uv publish --check-url https://pypi.org/simple/ <目录>/dist/*`），不另起版本号；`--check-url` 会跳过已上传的文件。不要为补齐单独改某一个包的版本号。

实测：这套做法已在实际仓库经 CI 发出预发布 `0.0.1-alpha.5` / `0.0.1a5` 与正式版 `0.1.0`。
