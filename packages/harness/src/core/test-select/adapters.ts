import type { AdapterContext, LanguageAdapter } from "./adapter";
import { jsAdapter } from "./js";

/** 已登记的语言适配器（第二轮加 Python：新增实现并登记于此） */
export const ADAPTERS: LanguageAdapter[] = [jsAdapter];

/** 按配置 `tests.language` 指定，缺省逐个探测 */
export const pickAdapter = (
  ctx: AdapterContext,
  language?: string,
): LanguageAdapter | undefined =>
  language
    ? ADAPTERS.find((a) => a.id === language)
    : ADAPTERS.find((a) => a.detect(ctx));
