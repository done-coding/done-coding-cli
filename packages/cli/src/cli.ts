#!/usr/bin/env node
import { assertNodeVersion } from "@done-coding/cli-utils";
import injectInfo from "@/injectInfo.json";

// 先查 Node 版本再加载各子命令：dex 的依赖在低版本 Node 上一加载就报错，看不出原因
assertNodeVersion({ name: injectInfo.name, range: injectInfo.engines?.node });

import("./main").then(({ createCommand }) => createCommand());
