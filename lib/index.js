// Host 侧插件主体：本插件为纯客户端 UI 插件，host 侧无任何行为。
// 空 apply 仅用于让插件出现在 host Cordis Loader 中（生命周期跟随 host，
// 浏览器侧经 package.json 的 dsh.client 声明 + exports["./client"] 加载）。
function apply() {}

export { apply };
