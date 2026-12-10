() => {
  const box = el => {
    if (!el) return null;
    const r = el.getBoundingClientRect();
    return { x: r.x, y: r.y, width: r.width, height: r.height };
  };
  const computed = (el, properties) => {
    if (!el) return null;
    const style = getComputedStyle(el);
    return Object.fromEntries(properties.map(property => [property, style[property]]));
  };
  const visible = selector => [...document.querySelectorAll(selector)].find(el => {
    const r = el.getBoundingClientRect();
    return r.width > 0 && r.height > 0;
  });
  const detail = (el, properties = []) => ({
    tag: el?.tagName.toLowerCase() ?? null,
    id: el?.id ?? null,
    class: typeof el?.className === "string" ? el.className : null,
    rect: box(el),
    styles: computed(el, [
      "display", "position", "width", "maxWidth", "height", "minHeight", "aspectRatio",
      "padding", "margin", "fontFamily", "fontSize", "fontWeight", "lineHeight",
      "color", "backgroundColor", "gridTemplateColumns", "gap", "flexDirection",
      "objectFit", "overflow", ...properties
    ])
  });
  const activePanel = visible(".soh--tabs__tabpanel");
  const cardGrid = activePanel?.querySelector(".card-grid");
  const firstCard = activePanel?.querySelector(".card");
  const pageCard = visible(".card--page");
  const header = document.querySelector(".soh-header");
  const hero = document.querySelector(".soh-hero-banner");
  const footer = document.querySelector(".soh-footer");
  const contentImages = [...document.querySelectorAll("main img, header img, footer img")];
  return {
    capturedAt: new Date().toISOString(),
    url: location.href,
    viewport: {
      innerWidth,
      innerHeight,
      visualWidth: visualViewport?.width ?? null,
      devicePixelRatio,
      documentClientWidth: document.documentElement.clientWidth,
      documentScrollWidth: document.documentElement.scrollWidth,
      documentScrollHeight: document.documentElement.scrollHeight,
      horizontalOverflow: document.documentElement.scrollWidth > innerWidth
    },
    media: Object.fromEntries([568, 575, 576, 767, 768, 991, 992, 1024, 1025, 1199, 1200, 1399, 1400, 1599, 1600].map(width => [`min-${width}`, matchMedia(`(min-width: ${width}px)`).matches])),
    main: detail(document.querySelector("#main-content")),
    article: detail(document.querySelector("#main-content article")),
    header: detail(header),
    headerContainer: detail(header?.querySelector(".soh-header__container")),
    headerSearch: detail(header?.querySelector("form")),
    headerNav: detail(header?.querySelector(".soh-header__nav")),
    headerControls: [...header.querySelectorAll("button, a")].filter(el => {
      const r = el.getBoundingClientRect();
      return r.width > 0 && r.height > 0;
    }).map(el => ({
      label: el.getAttribute("aria-label") || el.textContent.trim(),
      rect: box(el),
      styles: computed(el, ["display", "visibility", "opacity", "width", "height"])
    })),
    hero: detail(hero),
    heroInner: detail(hero?.querySelector(".hero")),
    heroContent: detail(hero?.querySelector(".hero__content")),
    heroTitle: detail(hero?.querySelector(".hero__title")),
    heroMedia: detail(hero?.querySelector("video")),
    highlights: detail(document.querySelector(".soh--tabs")),
    highlightsTitle: detail(document.querySelector(".soh--tabs__title")),
    activePanel: detail(activePanel),
    cardGrid: detail(cardGrid),
    firstCard: detail(firstCard),
    firstCardContent: detail(firstCard?.querySelector(".card__content")),
    firstCardImage: detail(firstCard?.querySelector(".card__image")),
    visibleCardCount: activePanel?.querySelectorAll(".card").length ?? 0,
    pageCard: detail(pageCard),
    pageCardGrid: detail(pageCard?.parentElement),
    footer: detail(footer),
    footerContainer: detail(footer?.querySelector(".container")),
    footerMenu: detail(footer?.querySelector('[id^="block-soh-footer"] ul')),
    footerSocial: detail(footer?.querySelector('[id^="block-social"]')),
    footerEnd: detail(footer?.querySelector('[id^="block-footerend"]')),
    typography: {
      body: detail(document.body),
      h2: detail(visible("h2")),
      cardHeading: detail(firstCard?.querySelector(".card__heading"))
    },
    images: {
      total: contentImages.length,
      loaded: contentImages.filter(img => img.complete && img.naturalWidth > 0).length,
      broken: contentImages.filter(img => img.complete && img.naturalWidth === 0).map(img => img.currentSrc || img.src)
    }
  };
}
