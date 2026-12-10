async () => {
  const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));
  const root = document.documentElement;
  const previousBehavior = root.style.scrollBehavior;
  root.style.scrollBehavior = "auto";
  for (let y = 0; y < root.scrollHeight; y += Math.max(innerHeight * 0.8, 400)) {
    window.scrollTo(0, y);
    await sleep(120);
  }
  window.scrollTo(0, 0);
  root.style.scrollBehavior = previousBehavior;
  const images = [...document.querySelectorAll("main img, header img, footer img")].filter(img => {
    const r = img.getBoundingClientRect();
    return r.width > 0 && r.height > 0;
  });
  await Promise.race([
    Promise.all(images.map(img => img.complete
      ? Promise.resolve()
      : new Promise(resolve => {
          img.addEventListener("load", resolve, { once: true });
          img.addEventListener("error", resolve, { once: true });
        })
    )),
    sleep(10000)
  ]);
  await sleep(300);
  return {
    width: innerWidth,
    images: images.length,
    loaded: images.filter(img => img.complete && img.naturalWidth > 0).length,
    broken: images.filter(img => img.complete && img.naturalWidth === 0).map(img => img.currentSrc || img.src)
  };
}
