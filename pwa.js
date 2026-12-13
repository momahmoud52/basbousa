/* تثبيت الموقع على الهاتف */
(() => {
  if ("serviceWorker" in navigator && location.protocol !== "file:") navigator.serviceWorker.register("sw.js").catch(() => {});

  const installed = matchMedia("(display-mode: standalone)").matches || navigator.standalone;
  if (installed || location.protocol === "file:") return;

  const ua = navigator.userAgent;
  const ios = /iphone|ipad|ipod/i.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  const inApp = /FBAN|FBAV|Instagram|Line\/|Snapchat|TikTok/i.test(ua);
  let prompt = null, bar = null;
  const closed = () => { try { return sessionStorage.getItem("install-closed"); } catch { return null; } };

  function banner(text, action) {
    if (closed()) return;
    bar?.remove();
    bar = document.createElement("aside");
    bar.id = "install";
    bar.setAttribute("aria-label", "تثبيت التطبيق");
    bar.innerHTML = `<img src="icons/icon-192.png" alt="">
      <div class="words"><strong>ثبّتي دفتر بسبوسة</strong><small></small></div>
      <button type="button" class="btn">ثبّتي</button>
      <button type="button" class="close" aria-label="إغلاق">×</button>`;
    bar.querySelector("small").textContent = text;
    const go = bar.querySelector(".btn");
    action ? go.onclick = action : go.remove();
    bar.querySelector(".close").onclick = () => {
      bar.classList.remove("show");
      try { sessionStorage.setItem("install-closed", "1"); } catch {}
    };
    document.body.append(bar);
    bar.getBoundingClientRect();          // حتى تتحرك من أعلى
    bar.classList.add("show");
  }

  // أندرويد وكروم: زر تثبيت حقيقي
  addEventListener("beforeinstallprompt", e => {
    e.preventDefault();
    prompt = e;
    banner("يفتح زي التطبيق من الشاشة الرئيسية", async () => {
      bar.classList.remove("show");
      prompt.prompt();
      await prompt.userChoice;
      prompt = null;
    });
  });
  addEventListener("appinstalled", () => bar?.classList.remove("show"));

  // آيفون: لا يوجد زر تثبيت، فنشرح الخطوات
  if (inApp) setTimeout(() => banner("افتحي الرابط في Safari أو Chrome الأول"), 1200);
  else if (ios) setTimeout(() => banner("دوسي زر المشاركة، وبعدين «إضافة إلى الشاشة الرئيسية»"), 1200);
})();
