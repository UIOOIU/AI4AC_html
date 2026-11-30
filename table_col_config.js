// 书页模式表格配置 —— 直接编辑下面的 JSON 对象即可，刷新页面生效，无需重新构建。
// 结构：章文件名(chNN) → 表题编号('表 N-M') → 列宽/软换行列/字号。
//   cols        : 各列宽度百分比数组，长度须等于列数，和约 100。
//   wrap_cols   : 允许长串软换行的列索引（0 起），用 overflow-wrap:anywhere，不拆英文单词。
//   font_size   : 该表在书页模式的字号（如 '11px'、'12px'）；不填则用全局 default_font_size。
// 说明：带配置的表跳过"自动降字号"；未配置的表在略超宽时自动降到 default_font_size。
//       default_font_size 同时供自动降字号使用。
window.TABLE_COL_CONFIG = {
  "default_font_size": "11px",
  "ch02": {
    "表 2-1": {
      "cols": [16, 44, 24, 16],
      "wrap_cols": [1],
      "font_size": "11px"
    }
  }
};
