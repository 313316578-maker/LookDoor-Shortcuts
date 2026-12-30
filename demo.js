// 守望开门演示 · 仅模拟快捷指令传参，不访问网络或真实门禁。
const input = String(args.shortcutParameter ?? "").trim()
const doors = [
  { label: "演示门甲", parameter: "id:demo" },
  { label: "演示门乙", parameter: "id:sample" }
]
const selected = doors.find(door => door.parameter === input)
const result = { offline: true, opened: false }
if (!input || input === "check") {
  result.message = "离线演示：请选择虚拟门"
  result.doors = doors
} else if (selected) {
  result.message = "已选中" + selected.label + "，未发送开门请求"
} else {
  result.message = "未找到虚拟门，请使用 check 查看示例参数"
}
Script.setShortcutOutput(result)
if (config.runsInApp) {
  await QuickLook.present(JSON.stringify(result, null, 2))
}
Script.complete()
