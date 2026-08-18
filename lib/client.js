// DeepSeek Harness 客户端插件 bundle（window.__ModuleLoader__ 惰性 CJS 工厂格式）。
// 挂载点：shell.overlay —— 一个 frame 级浮动层，右下角 💧 悬浮按钮 + 可开关的喝水打卡面板。
window.__ModuleLoader__.load({
  id: "dsh-plugin-water-tracker",
  factory: function (require) {
    var module = { exports: {} };
    var exports = module.exports;
    Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });

    var React = require("react");
    var h = React.createElement;

    // ------------------------------------------------------------------
    // CSS（wt- 前缀，避免与产品样式冲突；热力图配色严格采用 GitHub 绿）
    // ------------------------------------------------------------------
    var CSS = `
.wt-fab{position:fixed;right:24px;bottom:24px;width:52px;height:52px;border-radius:50%;
border:none;background:linear-gradient(135deg,#7cc7ff,#2f9ff0);color:#fff;font-size:24px;
cursor:pointer;box-shadow:0 6px 18px rgba(47,159,240,.45);pointer-events:auto;
display:flex;align-items:center;justify-content:center;transition:transform .12s,box-shadow .12s;z-index:2147483000}
.wt-fab:hover{transform:scale(1.06);box-shadow:0 8px 24px rgba(47,159,240,.55)}
.wt-fab:active{transform:scale(.94)}

.wt-panel{
--wt-bg:#ffffff;--wt-surface:#f6f8fa;--wt-surface-2:#eaeef2;--wt-hover:#f3f6f8;
--wt-border:#d0d7de;--wt-border-strong:#afb8c1;--wt-text:#1f2328;--wt-muted:#59636e;
--wt-accent:#2da44e;--wt-accent-border:#a5d6b4;--wt-accent-bg:#f0fff4;--wt-input-bg:#ffffff;
--wt-focus:#bfe3ff;
--wt-cell-0:#ebedf0;--wt-cell-1:#9be9a8;--wt-cell-2:#40c463;--wt-cell-3:#30a14e;--wt-cell-4:#216e39;
--wt-future-bg:#f6f8fa;--wt-future-border:#eaeef2;--wt-celebrate:#1a7f37;
position:fixed;right:24px;bottom:88px;width:700px;max-width:calc(100vw - 32px);
max-height:min(78vh,660px);display:flex;flex-direction:column;background:var(--wt-bg);color:var(--wt-text);
border:1px solid var(--wt-border);border-radius:14px;box-shadow:0 12px 40px rgba(31,35,40,.22);
pointer-events:auto;z-index:2147483000;overflow:hidden;
font-family:-apple-system,BlinkMacSystemFont,'Segoe UI','PingFang SC','Microsoft YaHei',Helvetica,Arial,sans-serif}
body[data-ds-dark-theme] .wt-panel{
--wt-bg:#161b22;--wt-surface:#1c2128;--wt-surface-2:#21262d;--wt-hover:#30363d;
--wt-border:#30363d;--wt-border-strong:#484f58;--wt-text:#e6edf3;--wt-muted:#8b949e;
--wt-accent:#3fb950;--wt-accent-border:#2ea043;--wt-accent-bg:#12261b;--wt-input-bg:#0d1117;
--wt-focus:#1f6feb;
--wt-cell-0:#161b22;--wt-cell-1:#0e4429;--wt-cell-2:#006d32;--wt-cell-3:#26a641;--wt-cell-4:#39d353;
--wt-future-bg:#0d1117;--wt-future-border:#21262d;--wt-celebrate:#3fb950}

.wt-header{display:flex;align-items:center;justify-content:space-between;padding:12px 16px;
border-bottom:1px solid var(--wt-surface-2);background:var(--wt-surface)}
.wt-title{font-size:15px;font-weight:700;display:flex;align-items:center;gap:6px}
.wt-close{border:none;background:transparent;color:var(--wt-muted);font-size:16px;cursor:pointer;
width:26px;height:26px;border-radius:6px;line-height:1}
.wt-close:hover{background:var(--wt-surface-2);color:var(--wt-text)}

.wt-tabs{display:flex;gap:4px;padding:8px 12px 0}
.wt-tab{border:none;background:transparent;padding:7px 14px;border-radius:8px;font-size:13px;
font-weight:600;color:var(--wt-muted);cursor:pointer}
.wt-tab.active{background:var(--wt-surface-2);color:var(--wt-text)}
.wt-body{flex:1;overflow:auto;padding:14px 16px 18px}

.wt-stage{display:flex;flex-direction:column;align-items:center;gap:8px}
.wt-cup-svg{width:190px;height:auto}
.wt-status{font-size:14px;color:var(--wt-muted)}
.wt-status b{color:var(--wt-text);font-size:18px}
.wt-bar{width:100%;height:8px;background:var(--wt-surface-2);border-radius:999px;overflow:hidden}
.wt-bar-fill{height:100%;background:linear-gradient(90deg,#7cc7ff,#3aa0e8);
border-radius:999px;transition:width .6s cubic-bezier(.4,0,.2,1)}
.wt-msg{font-size:15px;font-weight:600;min-height:22px;text-align:center}
.wt-msg.celebrate{color:var(--wt-celebrate)}

.wt-btns{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin-top:12px}
.wt-btn{border:1px solid var(--wt-border);background:var(--wt-bg);color:var(--wt-text);font-size:14px;font-weight:600;
padding:9px 16px;border-radius:9px;cursor:pointer}
.wt-btn:hover{background:var(--wt-hover);border-color:var(--wt-border-strong)}
.wt-btn.custom{border-style:dashed;color:var(--wt-accent);border-color:var(--wt-accent-border)}
.wt-btn.custom:hover{background:var(--wt-accent-bg);border-color:var(--wt-accent)}

.wt-custom{display:flex;gap:8px;justify-content:center;align-items:center;margin-top:10px}
.wt-custom input{width:112px;border:1px solid var(--wt-border);border-radius:8px;padding:7px 8px;
font-size:13px;text-align:center;background:var(--wt-input-bg);color:var(--wt-text)}
.wt-custom input:focus{outline:2px solid var(--wt-focus);border-color:#3aa0e8}
.wt-custom button{border:1px solid var(--wt-border);background:var(--wt-bg);color:var(--wt-muted);padding:7px 12px;
border-radius:8px;font-size:13px;font-weight:600;cursor:pointer}
.wt-custom button:hover{background:var(--wt-hover)}
.wt-subtle{display:flex;gap:8px;justify-content:center;margin-top:10px}
.wt-subtle button{border:none;background:transparent;color:var(--wt-muted);font-size:12px;padding:5px 9px;
border-radius:6px;cursor:pointer}
.wt-subtle button:hover{background:var(--wt-surface-2);color:var(--wt-text)}

.wt-goal{display:flex;align-items:center;justify-content:center;gap:8px;margin-bottom:8px;
font-size:13px;color:var(--wt-muted)}
.wt-goal input{width:70px;border:1px solid var(--wt-border);border-radius:8px;padding:4px 8px;
font-size:13px;text-align:center;background:var(--wt-input-bg);color:var(--wt-text)}

.wt-heatmap{position:relative}
.wt-hm-scroll{overflow-x:auto;padding-bottom:2px}
.wt-hm-months{position:relative;height:14px;font-size:10px;color:var(--wt-muted)}
.wt-hm-months span{position:absolute;top:0}
.wt-hm-body{display:flex}
.wt-hm-days{display:flex;flex-direction:column;gap:2px;width:28px;margin-right:4px;
font-size:10px;color:var(--wt-muted);flex:none}
.wt-hm-days span{height:10px;line-height:10px}
.wt-hm-grid{display:flex}
.wt-hm-col{display:flex;flex-direction:column;gap:2px;margin-right:2px}
.wt-cell{width:10px;height:10px;border-radius:2px;background:var(--wt-cell-0);flex:none}
.wt-cell.future{background:var(--wt-future-bg);box-shadow:inset 0 0 0 1px var(--wt-future-border)}
.wt-cell.l1{background:var(--wt-cell-1)}
.wt-cell.l2{background:var(--wt-cell-2)}
.wt-cell.l3{background:var(--wt-cell-3)}
.wt-cell.l4{background:var(--wt-cell-4)}
.wt-legend{display:flex;align-items:center;justify-content:flex-end;gap:4px;margin-top:10px;
font-size:11px;color:var(--wt-muted)}
.wt-legend .wt-cell{width:10px;height:10px}
.wt-summary{margin-top:10px;font-size:13px;color:var(--wt-muted)}
.wt-tip{position:fixed;z-index:2147483100;pointer-events:none;background:#1f2328;color:#fff;
font-size:12px;line-height:1.5;padding:5px 8px;border-radius:6px;white-space:nowrap;
box-shadow:0 4px 12px rgba(0,0,0,.2);transform:translate(-50%,-110%)}`;

    var tagId = "dsh-plugin-water-tracker/style.css";
    if (typeof document !== "undefined" &&
        document.querySelector("style[data-plugin-css=" + JSON.stringify(tagId) + "]") === null) {
      var styleTag = document.createElement("style");
      styleTag.dataset.plugin = "dsh-plugin-water-tracker";
      styleTag.dataset.pluginCss = tagId;
      styleTag.textContent = CSS;
      document.head.appendChild(styleTag);
    }

    // ------------------------------------------------------------------
    // 数据层（localStorage 持久化）
    // ------------------------------------------------------------------
    var STORAGE_KEY = "water-tracker-v1";
    var ENCOURAGE = [
      "喝饱了！",
      "今日目标达成，太棒了！🎉",
      "水分充足，身体满分！💪",
      "完美收官，记得继续坚持！",
      "给身体补满水啦，真棒！💙",
      "达标！今天也好好爱自己～"
    ];

    function blankState() {
      return { goal: 1000, records: {}, entries: [], custom: 0 };
    }
    function loadState() {
      try {
        var raw = JSON.parse(
          (typeof localStorage !== "undefined" ? localStorage.getItem(STORAGE_KEY) : null) || "null"
        );
        if (!raw || typeof raw !== "object") return blankState();
        return {
          goal: isFinite(raw.goal) && raw.goal > 0 ? raw.goal : 1000,
          records: raw.records && typeof raw.records === "object" ? raw.records : {},
          entries: Array.isArray(raw.entries) ? raw.entries : [],
          custom: isFinite(raw.custom) && raw.custom > 0 ? raw.custom : 0
        };
      } catch (e) {
        return blankState();
      }
    }
    function saveState(s) {
      try {
        if (typeof localStorage !== "undefined") localStorage.setItem(STORAGE_KEY, JSON.stringify(s));
      } catch (e) {}
    }
    function dateStr(d) {
      var y = d.getFullYear();
      var m = String(d.getMonth() + 1).padStart(2, "0");
      var day = String(d.getDate()).padStart(2, "0");
      return y + "-" + m + "-" + day;
    }
    function todayKey() { return dateStr(new Date()); }

    function addWater(s, ml) {
      if (!isFinite(ml) || ml <= 0) return s;
      var k = todayKey();
      var records = Object.assign({}, s.records);
      records[k] = (records[k] || 0) + ml;
      var entries = s.entries.slice();
      entries.push({ date: k, amt: ml });
      return { goal: s.goal, records: records, entries: entries, custom: s.custom };
    }
    function undoWater(s) {
      if (s.entries.length === 0) return s;
      var entries = s.entries.slice();
      var last = entries.pop();
      var records = Object.assign({}, s.records);
      var v = (records[last.date] || 0) - last.amt;
      if (v <= 0) delete records[last.date]; else records[last.date] = v;
      return { goal: s.goal, records: records, entries: entries, custom: s.custom };
    }
    function resetToday(s) {
      var k = todayKey();
      var records = Object.assign({}, s.records);
      delete records[k];
      var entries = s.entries.filter(function (e) { return e.date !== k; });
      return { goal: s.goal, records: records, entries: entries, custom: s.custom };
    }
    function setGoal(s, v) {
      if (!isFinite(v) || v <= 0) return s;
      return { goal: Math.round(v), records: s.records, entries: s.entries, custom: s.custom };
    }
    function setCustom(s, v) {
      if (!isFinite(v) || v <= 0) return s;
      return { goal: s.goal, records: s.records, entries: s.entries, custom: Math.round(v) };
    }

    function consumedToday(s) {
      var v = s.records[todayKey()];
      return isFinite(v) && v > 0 ? v : 0;
    }
    function levelFor(s) {
      var consumed = consumedToday(s);
      var r = s.goal > 0 ? consumed / s.goal : 0;
      return Math.max(0, Math.min(1, 1 - r));
    }
    function ratioOf(s) {
      var consumed = consumedToday(s);
      return s.goal > 0 ? consumed / s.goal : 0;
    }

    // ------------------------------------------------------------------
    // 面板开关（模块级外部 store，供悬浮按钮与面板共享）
    // ------------------------------------------------------------------
    var open = false;
    var openListeners = [];
    function getOpen() { return open; }
    function setOpen(v) {
      open = v;
      for (var i = 0; i < openListeners.length; i++) openListeners[i]();
    }
    function subscribeOpen(l) {
      openListeners.push(l);
      return function () {
        var i = openListeners.indexOf(l);
        if (i >= 0) openListeners.splice(i, 1);
      };
    }
    function useOpen() {
      return React.useSyncExternalStore(subscribeOpen, getOpen, getOpen);
    }

    function useWaterData() {
      var store = React.useState(loadState);
      var data = store[0];
      var setData = store[1];
      function update(fn) {
        setData(function (prev) {
          var next = fn(prev);
          saveState(next);
          return next;
        });
      }
      return [data, update];
    }

    // ------------------------------------------------------------------
    // 组件
    // ------------------------------------------------------------------
    var RIM_Y = 56;
    var BOTTOM_Y = 238;
    var INNER_H = BOTTOM_Y - RIM_Y; // 182

    function Cup(props) {
      var lv = props.level;
      var topY = RIM_Y + (1 - lv) * INNER_H;
      var wh = lv * INNER_H;
      var waterStyle = {
        y: String(topY) + "px",
        height: String(wh) + "px",
        transition: "y .6s cubic-bezier(.4,0,.2,1), height .6s cubic-bezier(.4,0,.2,1)"
      };
      return h("svg", { className: "wt-cup-svg", viewBox: "0 0 220 270" },
        h("defs", null,
          h("linearGradient", { id: "wt-water-grad", x1: "0", y1: "0", x2: "0", y2: "1" },
            h("stop", { offset: "0", stopColor: "#8fd0ff" }),
            h("stop", { offset: "1", stopColor: "#3aa0e8" })),
          h("clipPath", { id: "wt-cup-clip" },
            h("path", { d: "M48 56 L172 56 L172 224 Q172 238 158 238 L62 238 Q48 238 48 224 Z" }))),
        h("path", { d: "M44 52 L176 52 L176 222 Q176 238 160 238 L60 238 Q44 238 44 222 Z", fill: "#ffffff", fillOpacity: 0.42, stroke: "#9db9cf", strokeWidth: 2.5, strokeLinejoin: "round" }),
        h("rect", {
          className: "wt-water", x: 48, width: 124,
          fill: "url(#wt-water-grad)", clipPath: "url(#wt-cup-clip)", style: waterStyle
        }),
        h("ellipse", { cx: 110, rx: 62, ry: 4, fill: "#bfe6ff", fillOpacity: 0.9, style: { cy: (topY + 2) + "px", transition: "cy .6s cubic-bezier(.4,0,.2,1)" } }));
    }

    var LEVEL_CLASS = ["", "l1", "l2", "l3", "l4"];
    var MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    var DAY_LABELS = [null, "Mon", null, "Wed", null, "Fri", null]; // getDay() 0=Sun

    function levelIndexFor(s, ml) {
      var r = s.goal > 0 ? ml / s.goal : 0;
      if (r <= 0) return 0;
      if (r <= 0.25) return 1;
      if (r <= 0.5) return 2;
      if (r <= 0.75) return 3;
      return 4;
    }

    function Heatmap(props) {
      var s = props.data;
      var tipStore = React.useState({ show: false, text: "", x: 0, y: 0 });
      var tip = tipStore[0];
      var setTip = tipStore[1];

      var WEEKS = 52;
      var today = new Date();
      var currentWeekSunday = new Date(today);
      currentWeekSunday.setDate(today.getDate() - today.getDay());
      var start = new Date(currentWeekSunday);
      start.setDate(start.getDate() - (WEEKS - 1) * 7);

      var cols = [];
      var monthMarks = [];
      var prevMonth = -1;
      for (var col = 0; col < WEEKS; col++) {
        var cells = [];
        var colMonth = -1;
        for (var row = 0; row < 7; row++) {
          var d = new Date(start);
          d.setDate(start.getDate() + col * 7 + row);
          var key = dateStr(d);
          var future = d > today;
          // 用局部常量保存 key，避免事件闭包捕获到循环结束后的最后值
          var cellKey = key;
          var cls = "wt-cell";
          var ml = s.records[key] || 0;
          if (future) cls = "wt-cell future";
          else {
            var li = levelIndexFor(s, ml);
            if (li > 0) cls = "wt-cell " + LEVEL_CLASS[li];
          }
          cells.push(h("div", {
            key: key,
            className: cls,
            "data-date": key,
            onMouseEnter: function (e) {
              var amt = s.records[cellKey] || 0;
              var pct = s.goal > 0 ? Math.round(amt / s.goal * 100) : 0;
              setTip({ show: true, text: cellKey + " · " + amt + " ml · " + pct + "%", x: e.clientX, y: e.clientY });
            },
            onMouseLeave: function () { setTip({ show: false, text: "", x: 0, y: 0 }); }
          }));
          if (row === 0) colMonth = d.getMonth();
        }
        cols.push(h("div", { key: "col" + col, className: "wt-hm-col" }, cells));
        if (colMonth !== prevMonth) {
          monthMarks.push({ col: col, label: MONTHS[colMonth] });
          prevMonth = colMonth;
        }
      }

      var dayLabels = [];
      for (var i = 0; i < 7; i++) {
        dayLabels.push(h("span", { key: "d" + i }, DAY_LABELS[i] || ""));
      }

      var monthEls = monthMarks.map(function (m) {
        return h("span", { key: m.col + m.label, style: { left: (m.col * 12) + "px" } }, m.label);
      });

      var legendCells = [null, "l1", "l2", "l3", "l4"].map(function (c, idx) {
        return h("span", { key: idx, className: "wt-cell" + (c ? " " + c : "") });
      });

      return h("div", null,
        h("div", { className: "wt-hm-scroll" },
          h("div", { className: "wt-heatmap" },
            h("div", { className: "wt-hm-months", style: { marginLeft: "32px" } }, monthEls),
            h("div", { className: "wt-hm-body" },
              h("div", { className: "wt-hm-days" }, dayLabels),
              h("div", { className: "wt-hm-grid" }, cols)))),
        h("div", { className: "wt-legend" },
          h("span", null, "Less"),
          legendCells,
          h("span", null, "More")),
        tip.show && h("div", { className: "wt-tip", style: { left: tip.x, top: tip.y } }, tip.text));
    }

    function TodayPanel(props) {
      var s = props.data;
      var update = props.update;
      var consumed = consumedToday(s);
      var lv = levelFor(s);
      var ratio = ratioOf(s);

      var msgText;
      var msgClass = "wt-msg";
      if (consumed <= 0) {
        msgText = "今天也要记得喝水哦 💧";
      } else if (consumed >= s.goal) {
        msgText = ENCOURAGE[Math.floor(Math.random() * ENCOURAGE.length)];
        msgClass = "wt-msg celebrate";
      } else {
        msgText = "已喝 " + Math.round(ratio * 100) + "%，还差 " + (s.goal - consumed) + " ml 达标，继续加油！";
      }

      var customInputRef = React.useRef(null);
      var btns = [
        h("button", { key: "100", className: "wt-btn", onClick: function () { update(function (d) { return addWater(d, 100); }); } }, "💧 100 ml"),
        h("button", { key: "300", className: "wt-btn", onClick: function () { update(function (d) { return addWater(d, 300); }); } }, "🥤 300 ml"),
        h("button", { key: "500", className: "wt-btn", onClick: function () { update(function (d) { return addWater(d, 500); }); } }, "🫖 500 ml")
      ];
      if (s.custom > 0) {
        btns.push(h("button", {
          key: "custom", className: "wt-btn custom",
          onClick: function () { update(function (d) { return addWater(d, d.custom); }); }
        }, "✏️ " + s.custom + " ml"));
      }

      return h("div", null,
        h("div", { className: "wt-goal" },
          h("span", null, "每日目标"),
          h("input", {
            type: "number", min: 1, step: 50, defaultValue: String(s.goal),
            onChange: function (e) {
              update(function (d) { return setGoal(d, Number(e.target.value)); });
            }
          }),
          h("span", null, "ml")),
        h("div", { className: "wt-stage" },
          h(Cup, { level: lv }),
          h("div", { className: "wt-status" }, "已喝 ", h("b", null, String(consumed)), " / ", String(s.goal), " ml"),
          h("div", { className: "wt-bar" }, h("div", { className: "wt-bar-fill", style: { width: Math.min(100, ratio * 100) + "%" } })),
          h("div", { className: msgClass }, msgText)),
        h("div", { className: "wt-btns" }, btns),
        h("div", { className: "wt-custom" },
          h("input", { ref: customInputRef, type: "number", min: 1, step: 10, placeholder: "自定义 ml" }),
          h("button", {
            onClick: function () {
              var el = customInputRef.current;
              if (!el) return;
              var v = Number(el.value);
              if (!isFinite(v) || v <= 0) return;
              update(function (d) { return setCustom(d, v); });
              el.value = "";
            }
          }, "添加")),
        h("div", { className: "wt-subtle" },
          h("button", { onClick: function () { update(undoWater); } }, "↩ 撤销上次"),
          h("button", {
            onClick: function () {
              if (typeof confirm === "function" && confirm("确定要重置今天的饮水记录吗？")) update(resetToday);
            }
          }, "↺ 重置今日")));
    }

    function WaterPanel() {
      var openVal = useOpen();
      var store = useWaterData();
      var data = store[0];
      var update = store[1];
      var tabStore = React.useState("today");
      var tab = tabStore[0];
      var setTab = tabStore[1];

      if (!openVal) return null;

      return h("div", { className: "wt-panel" },
        h("div", { className: "wt-header" },
          h("div", { className: "wt-title" }, "💧 喝水打卡"),
          h("button", { className: "wt-close", onClick: function () { setOpen(false); } }, "✕")),
        h("div", { className: "wt-tabs" },
          h("button", { className: "wt-tab" + (tab === "today" ? " active" : ""), onClick: function () { setTab("today"); } }, "今日打卡"),
          h("button", { className: "wt-tab" + (tab === "heatmap" ? " active" : ""), onClick: function () { setTab("heatmap"); } }, "饮水热力图")),
        h("div", { className: "wt-body" },
          tab === "today" ? h(TodayPanel, { data: data, update: update }) : h(Heatmap, { data: data })));
    }

    function Overlay() {
      var openVal = useOpen();
      return h(React.Fragment, null,
        !openVal && h("button", {
          className: "wt-fab",
          title: "喝水打卡",
          onClick: function () { setOpen(true); }
        }, "💧"),
        h(WaterPanel, null));
    }

    // ------------------------------------------------------------------
    // Cordis 插件入口
    // ------------------------------------------------------------------
    function apply(ctx) {
      var slots = ctx.get("slots");
      if (slots === undefined) return;
      slots.inject("shell.overlay", function () {
        return slots.register(
          { name: "shell.overlay", id: "water-tracker", order: 100 },
          function () { return h(Overlay); });
      });
    }

    exports.apply = apply;
    return module.exports;
  }
});
