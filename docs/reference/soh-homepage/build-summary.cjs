const fs = require("node:fs");
const path = require("node:path");

const root = __dirname;
const definitions = [
  ["375", "375-metrics.json", "Mobile <576"],
  ["575", "575-before-576-metrics.json", "Before 576"],
  ["576", "576-metrics.json", "Breakpoint 576"],
  ["767", "767-before-768-metrics.json", "Before 768"],
  ["768", "768-metrics.json", "Breakpoint 768"],
  ["991", "991-before-992-metrics.json", "Before 992"],
  ["992", "992-metrics.json", "Breakpoint 992"],
  ["1199", "1199-before-1200-metrics.json", "Before 1200"],
  ["1200", "1200-metrics.json", "Breakpoint 1200"],
  ["1399", "1399-before-1400-metrics.json", "Before 1400"],
  ["1400", "1400-metrics.json", "Breakpoint 1400"],
  ["1599", "1599-before-1600-metrics.json", "Before 1600"],
  ["1600", "1600-metrics.json", "Breakpoint 1600"],
  ["1920", "1920-wide-check-metrics.json", "Wide verification"]
];
const round = value => value == null ? null : Math.round(value * 100) / 100;
const summary = definitions.map(([width, file, label]) => {
  const data = JSON.parse(fs.readFileSync(path.join(root, "data", file), "utf8"));
  const gridWidth = data.cardGrid?.rect.width;
  const cardWidth = data.firstCard?.rect.width;
  return {
    label,
    requestedWidth: Number(width),
    actualWidth: data.viewport.innerWidth,
    capturedAt: data.capturedAt,
    documentHeight: round(data.viewport.documentScrollHeight),
    horizontalOverflow: data.viewport.documentScrollWidth > data.viewport.innerWidth,
    containerMaxWidth: data.main?.styles.maxWidth,
    containerWidth: round(data.main?.rect.width),
    articleWidth: round(data.article?.rect.width),
    headerHeight: round(data.header?.rect.height),
    headerSearchDisplay: data.headerSearch?.styles.display,
    headerNavDisplay: data.headerNav?.styles.display,
    heroHeight: round(data.heroInner?.rect.height),
    heroTitleSize: data.heroTitle?.styles.fontSize,
    heroTitleLineHeight: data.heroTitle?.styles.lineHeight,
    highlightsTitleSize: data.highlightsTitle?.styles.fontSize,
    gridTemplateColumns: data.cardGrid?.styles.gridTemplateColumns,
    visualCardColumns: gridWidth && cardWidth ? Math.round(gridWidth / cardWidth) : null,
    cardWidth: round(cardWidth),
    cardImageHeight: round(data.firstCardImage?.rect.height),
    cardHeadingSize: data.typography.cardHeading?.styles.fontSize,
    pageCardColumns: data.pageCardGrid?.styles.gridTemplateColumns,
    footerHeight: round(data.footer?.rect.height),
    footerColumns: data.footerContainer?.styles.gridTemplateColumns
  };
});
fs.writeFileSync(path.join(root, "data", "breakpoint-summary.json"), JSON.stringify(summary, null, 2) + "\n");
console.log(JSON.stringify(summary, null, 2));
