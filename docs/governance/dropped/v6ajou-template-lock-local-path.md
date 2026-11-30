---
id: v6ajou
title: create 生成的 template.lock.json 记录本机模板仓绝对路径
created: 2026-11-28
from: blueprint
dropped: 用户 2026-11-29 决定整批废弃：此前由各会话自行投递的 issue 不再处理（该投递方式已停用）；未逐条判定是否成立，需要时由用户重新点名提出
dropped_at: 2026-11-29
---

## 现象

用 `create-done-coding` 从模板建出的前端成员，`.done-coding/template.lock.json` 的 `template` 与 `url` 两个字段记的是建项目那台机器上模板仓的本机绝对路径，`remoteUrl` 才是远端地址。下游 7 个仓的前端都是这样（例：`template`、`url` 为本机 `…/done-coding-template-hub`，`remoteUrl` 为 `git@gitee.com:done-coding/done-coding-template-hub.git`，另记 `directory`、`branch`、`commit`）。

## 为什么是问题

使用方现在要求各仓之间只经包源或远端依赖，不读、不引用本机其他仓。锁文件把本机路径当作模板来源，意味着：
- 换一台机器或别人检出时，这两个字段指向不存在的目录；
- 若 cli 以后有按锁文件 `url` 重新取模板的子命令（升级、比对、重生成），它会去读建项目那台机器上的另一个仓，形成按本机路径的跨仓依赖。目前 cli 是否会按 `url` 读本机目录，使用方没有核实。
- 提交进仓的文件里出现本机家目录绝对路径，也会把机器用户名带进仓。

## 复现路径

1. 本机有模板仓的检出，用本机路径作 `-p` 建项目：`done-coding create -p <本机模板仓根> --templateDirectory templates/apps/admin-app-vue3-member -b master -n x --env '{…}'`。
2. 查看生成的 `x/.done-coding/template.lock.json`：`template`、`url` 为本机绝对路径。

## 使用方期望（供参考，取舍由维护方定）

锁文件只记可在任何机器复现的来源（远端地址 + 提交），不记本机路径；或本机路径不写进要提交的锁文件。
