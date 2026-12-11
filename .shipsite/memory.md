# Site memory

<!-- site-memory/1 -->

What this site's agents (the engineer, its repairs, the designer and the maker) decided and learned, so a mistake fixed once stays fixed.
Every build, repair and design run reads it first. It is your file: edit, add or delete any line, and add sections of your own.
One line per entry: `- date · what — why: reason (from where)`.
An owner decision that relays your words reads `- date · intent — owner's words: "…" — examples, not rules: … — why: …`: your words kept verbatim, the intent in one sentence, and what you named only as an example.

## Owner decisions
_(none yet)_

## Never do
_(none yet)_

## Product decisions
- 2026-12-06 · Speech To Text：调研（12月6日）与《增长计划》v2（12月7日 00:36）已完成，不要再重做调研或规划；后续直接按增长计划里的关键词与页面矩阵推进搭建与上线。 — why: owner 明确要求；避免重复消耗额度并让建站直接进入搭建阶段 (from dijiang:turn_8c3fdf008b714301ae77)

## Open issues
- 2026-12-11 · owner Cloudflare 浏览器当日额度用尽时 render_draft 全部拒绝（owner_browser_unavailable:daily_allowance_spent），同日重试无用；先交付契约与草稿，渲染待次日额度恢复后任何一轮补做。 — why: turn 2 与 turn 3 共三次渲染均被同一平台错误拒绝，非站点问题；首页草稿已含 idle/listening/answered 三态与全部修复。 (from run_d9488791-877-design)

## Lessons
- 2026-12-11 · tool_specs 的 error 用例 expect 必须用与 actions 相同的断言形状（{"do":"assert-text","target":...,"contains":...}），平铺的 {"contains":...} 会被判 tool-spec-acceptance-invalid；组件规格写在 design_system.components（英文）才会被识别。 — why: turn 1/2 两轮 check_design 反复报同样两条 finding，根因是 expect 形状与组件节位置；照 tool-specs 指南的示例形状写后一次通过。 (from run_d9488791-877-design)
- 2026-12-11 · render_draft 报 "/ already has a draft" 时草稿其实已存（上轮的 html 已保存），用 read_draft 取回后用 edits 续改即可，不必重发整篇 html。 — why: turn 3 里两次 render_draft 调用：第一次因缺 html 被拒、第二次报 already has a draft，说明草稿在浏览器失败前已落盘；重发整篇会浪费上万字符。 (from run_d9488791-877-design)
