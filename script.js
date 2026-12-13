/* كود الموقع. الإعدادات والكلام كله في config.js */

/* =====================================================
   الـ200 نية: كل سطر نية، غيّر اللي تحبه (الترتيب = رقم الحتة)
   ===================================================== */
const NIYYAT = [
  "نتقابل تاني ونقعد من غير ما نبص في الساعة",
  "نتصور صورة جديدة سوا",
  "أشوف ضحكتك تاني قدامي",
  "أجيبلك ورد من غير مناسبة",
  "أعملك مفاجأة وإنتي مش واخدة بالك",
  "أجيبلك صينية بسبوسة كاملة ليكي لوحدك",
  "نقعد قدام البحر وإنتي تحكي وأنا أسمع",
  "نتفرج على الغروب ونشوف الأزرق والبرتقالي",
  "أسمعك للآخر من غير ما أقاطعك",
  "أقولك صباح الخير كل يوم",
  "أطمن عليكي قبل ما أنام",
  "أصالحك قبل ما اليوم يخلص",
  "مزعلكيش في حاجة تافهة",
  "أعتذر لما أغلط من غير ما أعاند",
  "أستحمل نكدك وأنا مبتسم",
  "أعديلك رخامتك، مرة واحدة على الأقل",
  "لما تقوليلي امشي، أقعد",
  "أجيبلك الشوكولاتة اللي بتحبيها",
  "نتمشى سوا من غير مكان محدد",
  "ناكل آيس كريم في عز الشتا",
  "نتخانق مين يختار الأكل، وتكسبي إنتي",
  "أجرب الأكلة اللي بتحبيها حتى لو مش بحبها",
  "نطبخ سوا ونبوظ الأكلة ونضحك",
  "أعملك قهوة أو شاي على مزاجك",
  "نفطر سوا في يوم رايق",
  "نتعشى في مكان جديد عمرنا ما رحناه",
  "نشرب عصير مانجا ونرغي",
  "أجيبلك أكل لما تنسي تاكلي",
  "نعمل يوم كامل أكل حلو وبس",
  "أسيبلك آخر حتة دايماً",
  "نسهر نتكلم بالساعات زي يوم 3 فبراير",
  "أبعتلك أغنية وأقولك دي شبهك",
  "نسمع أغانينا سوا",
  "نتفرج على فيلم كرتون",
  "نتفرج على ستيتش سوا",
  "أجيبلك ستيتش تاني أكبر",
  "أجيبلك لعبة جديدة تفرحك",
  "نلعب لعبة وأسيبك تكسبي",
  "نلعب لعبة ومسيبكيش تكسبي",
  "نروح الملاهي لما تبقي كويسة",
  "أكسبلك دبدوب من لعبة",
  "نطير طيارة ورق",
  "نعمل بالونات صابون زي العيال",
  "نركب مركب في النيل",
  "نزور جنينة كلها ورد",
  "نروح معرض تصميمات ونتخانق على الألوان",
  "نصمم حاجة سوا من غير ما نشد مع بعض",
  "أخلي رأيك في التصميم هو اللي يمشي",
  "أعملك تصميم باسمك",
  "نرسم بعض ونضحك على الرسم",
  "نلون كتاب تلوين سوا",
  "نعمل ألبوم ورقي لصورنا",
  "نكتب تاريخ كل صورة ورا ضهرها",
  "نصور فيديو ونحن بنهزر",
  "نفتح صورنا القديمة ونفتكر",
  "نحتفل بيوم 2 فبراير كل سنة",
  "نفتكر يوم 3 فبراير بمكالمة طويلة",
  "نروح نفس مكان أول مقابلة",
  "أكتبلك رسالة بخط إيدي",
  "أسيبلك ورقة صغيرة فيها كلمة حلوة",
  "أبعتلك صورة لكل حاجة تفكرني بيكي",
  "أناديكي نونو لما تكوني زعلانة",
  "أخترعلك دلع جديد",
  "أسجلك في موبايلي باسم يضحكك",
  "أفتكر التفاصيل الصغيرة اللي بتقوليها",
  "أعرف إيه اللي بيضايقك وأبعد عنه",
  "أعرف إيه اللي بيفرحك وأكرره",
  "أسألك يومك كان إزاي وأهتم بالإجابة",
  "أسيب الموبايل وإنتي بتتكلمي",
  "أقولك إنك جميلة وإنتي مش مصدقة",
  "أقولك أنا فخور بيكي كل ما تعدي حاجة صعبة",
  "أفكرك بقوتك لما تنسيها",
  "أدعيلك في كل صلاة",
  "ندعي لبعض من غير ما التاني يعرف",
  "نحمد ربنا على كل يوم حلو",
  "نصلي الفجر ونصحي بعض",
  "نختم جزء قرآن، كل واحد يشجع التاني",
  "نطلع صدقة بنية شفاكي",
  "نفرح حد محتاج سوا",
  "نوزع بسبوسة يوم ما تقومي بالسلامة",
  "نحتفل بكل خطوة في تعافيكي",
  "أكون جنبك بالكلام في كل ميعاد دكتور",
  "أفكرك بمواعيد الدوا لو حابة",
  "أسألك محتاجة إيه بدل ما أخمن",
  "أستناكي لحد ما ترتاحي من غير ما أزعل",
  "مخليكيش تحسي إنك تقيلة عليا",
  "أسمعك وإنتي بتشتكي من غير ما أقول معلش وخلاص",
  "أضحكك في الأيام التقيلة",
  "أبعتلك نكتة بايخة لما تتعبي",
  "أحكيلك حكاية لحد ما تنامي",
  "أقعد معاكي على التليفون وإحنا ساكتين",
  "أقولك خدي وقتك",
  "أشجعك على أول مشوار بعد التعب",
  "نتمشى خطوة خطوة على مهلك",
  "نحتفل أول يوم تحسي فيه إنك أحسن",
  "نعمل ليستة بالحاجات اللي هنعملها لما تخفي",
  "أصدقك لما تقولي تعبانة",
  "أصدقك كمان لما تقولي عايزة أبقى لوحدي شوية",
  "أرجع أطمن عليكي بعدها",
  "نزرع زرعة ونسميها بسبوسة",
  "نربي قطة ونتخانق على اسمها",
  "أصور قطة في الشارع وأقولك دي إنتي",
  "نشوف النجوم ونختار واحدة لينا",
  "نستنى المطر ونتمشى تحته",
  "نشتري حاجتين شبه بعض، واحدة زرقا وواحدة برتقاني",
  "ألبس أزرق عشانك",
  "أخليكي تحبي البرتقاني أكتر",
  "أجيبلك كوباية زرقا عليها اسمك",
  "أعملك سلسلة مفاتيح فيها تاريخنا",
  "أجيبلك دفتر تكتبي فيه اللي مش عارفة تقوليه",
  "أجيبلك كتاب وأكتبلك إهداء",
  "نقرا نفس الكتاب ونتناقش",
  "نتعلم حاجة جديدة سوا",
  "نتعلم أكلة من بلد تانية",
  "نتعلم كلمتين بلغة جديدة ونهزر بيهم",
  "أعلمك حاجة في التصميم",
  "تعلميني حاجة إنتي شاطرة فيها",
  "أشجعك على حلمك مهما كان",
  "أسألك عن أحلامك وأفتكرها",
  "أحكيلك أحلامي من غير كسوف",
  "أقولك على اللي مزعلني بهدوء",
  "منامش وإحنا زعلانين",
  "منسيبش سوء تفاهم يكبر",
  "أفتكر يوم التصميم ومكررهوش",
  "أختار كلامي وأنا متعصب",
  "أديكي وقتك لما تزعلي وأرجع أصالحك",
  "أقول حقك عليا من القلب",
  "أسامح بسرعة",
  "أثق فيكي وأخليكي تثقي فيا",
  "أوفي بكل وعد صغير",
  "موعدكيش بحاجة مش قدها",
  "أوصل في ميعادي",
  "أستناكي من غير ما أتنرفز من التأخير",
  "أرد عليكي حتى لو بكلمة وأنا مشغول",
  "أطمنك لو هغيب",
  "أشاركك أخباري الحلوة أول واحدة",
  "أسمع رأيك قبل أي قرار يخصنا",
  "أحترم رأيك حتى لو مختلف",
  "أخليكي على راحتك تكوني زي ما إنتي",
  "أحب التفاصيل اللي إنتي مش بتحبيها",
  "أمدح ضحكتك كل مرة كأنها أول مرة",
  "أخليكي تضحكي لحد ما تقولي كفاية",
  "أقلد طريقتك وإنتي متعصبة وأجري",
  "أرخم عليكي مرة كل يوم، وبالعقل",
  "أطلب صورتك تاني زي يوم 5 ديسمبر",
  "أبعتلك صورتي وأنا صاحي من النوم",
  "نعمل مسابقة أوحش صورة",
  "نتكلم بصوت الكرتون خمس دقايق",
  "نفضل نضحك على حاجة محدش غيرنا فاهمها",
  "نعمل كلمة سر جديدة بينا",
  "نكتب قانون للخناق وأول بند فيه بسبوسة",
  "أعملك شهادة أرخم واحدة وأحلى واحدة",
  "نحدد يوم في الشهر ممنوع فيه النكد، ونفشل",
  "أديكي كوبون مصالحة تستعمليه وقت ما تحبي",
  "أديكي كوبون طلب واحد من غير مناقشة",
  "نشتغل على مشروع صغير سوا",
  "نحوش لحاجة نفسنا فيها",
  "نخطط لخروجة قبلها بأسبوع ونستناها",
  "نعمل خروجة فجأة من غير تخطيط",
  "نزور مكان قديم في بلدنا",
  "نشوف البحر في الشتا",
  "نشرب حمص الشام على الكورنيش",
  "ناكل ذرة مشوي ونتمشى",
  "ناكل كشري ونتخانق على الشطة",
  "نقعد على قهوة هادية ونرسم",
  "نحضر حفلة لحد بنحبه",
  "نعمل فانوس رمضان سوا",
  "أجيبلك عيدية وإنتي تعملي مكسوفة",
  "أقولك كل سنة وإنتي طيبة قبل أي حد",
  "أحتفل بعيد ميلادك كأنه عيد",
  "أعملك تورتة على شكل بسبوسة",
  "نفتح الدفتر ده سوا ونقرا الحكاية",
  "نزود صفحة جديدة في الحكاية",
  "نلون حتت الصينية واحدة واحدة",
  "لما نخلص الـ200 نعمل 200 غيرهم",
  "أشكرك إنك فضلتي إنتي",
  "أحمد ربنا على يوم ما عرفتك",
  "مبطلش أقولك وجودك فرق معايا",
  "أحاول أكون شخص أحسن عشان وجودك",
  "أشوفك فرحانة من قلبك",
  "أختارك تاني، كل مرة",
  "نرجع من كل خروجة ونتفق على اللي بعدها",
  "أوصلك وأستنى لما تطمنيني إنك دخلتي",
  "أبعتلك فويس أغني فيه بصوتي الوحش",
  "أسمع فويساتك القديمة وأبتسم",
  "نكتب كل واحد تلات حاجات بيحبها في التاني",
  "أقولك على أول حاجة لفتت نظري فيكي",
  "أحكيلك كنت حاسس بإيه يوم أول مقابلة",
  "أشاركك الأكل حتى لو جعان جداً",
  "نعمل عصير سوا ونسيب المطبخ نضيف",
  "أجيبلك شراب ناعم لأيام البرد",
  "أفكرك تشربي مية",
  "نتفرج على ألبوم طفولتك وأقول كنتي سكر",
  "أوريكي صوري وأنا صغير وتضحكي براحتك",
  "نزور الأكواريوم وندور على سمكة زرقا",
  "نجمع صدف من على البحر",
  "نلون مجات سوا، واحدة زرقا وواحدة برتقاني",
  "أجيبلك بلونة زرقا من غير سبب",
  "أعملك قايمة أغاني للأيام الصعبة",
  "نقول لبعض كل يوم حاجة حلوة حصلت",
];

const $ = s => document.querySelector(s);
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const el = (tag, props = {}, ...kids) => {
  const n = Object.assign(document.createElement(tag), props);
  n.append(...kids);
  return n;
};
// يقبل الأرقام العربية والإنجليزية
const normalize = s => s.trim().toLowerCase()
  .replace(/[٠-٩]/g, d => "٠١٢٣٤٥٦٧٨٩".indexOf(d))
  .replace(/[۰-۹]/g, d => "۰۱۲۳۴۵۶۷۸۹".indexOf(d));

/* القفل */
let tries = 0;
$("#gateForm").addEventListener("submit", e => {
  e.preventDefault();
  const input = $("#pass"), form = $("#gateForm");
  if (normalize(input.value) !== normalize(CONFIG.password)) {
    $("#gateError").textContent = CONFIG.wrongMessages[tries++ % CONFIG.wrongMessages.length];
    form.classList.remove("shake");
    void form.offsetWidth;            // لإعادة تشغيل الحركة
    form.classList.add("shake");
    input.select();
    return;
  }
  input.blur();
  bgBtn.hidden = false;
  playBg();
  $("#gate").hidden = true;
  $("#site").hidden = false;
  scrollTo({ top: 0, behavior: "instant" });
  start();
});

/* نافذة العرض */
const viewer = $("#viewer"), viewerBody = $("#viewerBody");
function show(...nodes) { viewerBody.replaceChildren(...nodes); viewer.showModal(); }
viewer.addEventListener("click", e => { if (e.target === viewer) viewer.close(); });

function placeholder(title, path) {
  return el("div", { className: "ph" }, el("b", { textContent: title }), el("small", { textContent: path }));
}

const svg = (cls, ...paths) => {
  const box = document.createElement("div");
  box.innerHTML = `<svg class="draw" viewBox="0 0 320 110" aria-hidden="true">${paths.map(([c, d]) => `<path class="${c}" pathLength="1" d="${d}"/>`).join("")}</svg>`;
  return box.firstChild;
};
// صورة، ولو الملف مش موجود يظهر مكانها
function picture(src, alt) {
  const img = el("img", { src, alt });
  img.onerror = () => img.replaceWith(el("div", { className: "ph" }, el("b", { textContent: "حط صورتنا هنا" }), el("small", { textContent: src })));
  return img;
}

function confetti(box) {
  if (calm) return;
  for (let i = 0; i < 24; i++) {
    const bit = el("i", { className: "bit" });
    bit.style.cssText = `left:50%;top:50%;background:${i % 2 ? "#2f7bf5" : "#ff7a1a"}`;
    box.append(bit);
    const a = Math.random() * 6.28, r = 60 + Math.random() * 110;
    bit.animate([{ transform: "none", opacity: 1 }, { transform: `translate(${Math.cos(a) * r}px,${Math.sin(a) * r}px) rotate(400deg)`, opacity: 0 }],
      { duration: 900, easing: "cubic-bezier(.23,1,.32,1)", fill: "forwards" }).onfinish = () => bit.remove();
  }
}

const art = {
  design: () => el("div", { className: "art design" }, el("i"), el("i"), el("i"), el("i"),
    svg("", ["b", "M20 70C60 10 90 100 130 55s40-30 60 0"], ["o", "M190 55l18-30 16 55 18-60 16 50 18-35 24 20"])),
  chat: m => el("div", { className: "art chat" }, ...m.bubbles.map(t => el("span", { textContent: t }))),
  photo: m => el("div", { className: "art polaroid" }, el("span", { className: "tape" }), picture(m.src, m.caption), el("div", { textContent: m.caption })),
  laugh: () => el("div", { className: "art laugh" }, svg("", ["b", "M70 30q20-24 40 0"], ["b", "M210 30q20-24 40 0"], ["o", "M60 60q100 80 200 0"])),
  ticket: m => el("div", { className: "art ticket" }, el("span", { textContent: "مقابلة" }), el("span", { textContent: "أنا وإنتي" })),
  gift: m => {
    const lid = el("span", { className: "lid" }, el("b", { textContent: "افتحي الهدية" }));
    const b = el("button", { type: "button", className: "art gift" }, el("span", { textContent: m.inside }), lid);
    b.onclick = () => { if (b.classList.toggle("open")) confetti(b); };
    return b;
  },
  last: () => ""
};

/* ملصقات الدلع: تتسحب بالإصبع */
function stickers() {
  CONFIG.nicknames.forEach(name => {
    const s = el("span", { className: "sticker", textContent: name });
    let x = 0, y = 0, from = null;
    s.addEventListener("pointerdown", e => { s.setPointerCapture(e.pointerId); from = [e.clientX - x, e.clientY - y]; });
    s.addEventListener("pointermove", e => {
      if (!from) return;
      x = e.clientX - from[0]; y = e.clientY - from[1];
      s.style.setProperty("--x", x + "px"); s.style.setProperty("--y", y + "px");
    });
    ["pointerup", "pointercancel"].forEach(n => s.addEventListener(n, () => from = null));
    $("#stickers").append(s);
  });
}

/* صينية النيات: اللي تعلّم عليه يتحفظ على جهازها */
const SAVE_KEY = "basbousa-niyyat";
const loadDone = () => { try { return new Set(JSON.parse(localStorage.getItem(SAVE_KEY)) || []); } catch { return new Set(); } };
const saveDone = set => { try { localStorage.setItem(SAVE_KEY, JSON.stringify([...set])); return true; } catch { return false; } };

function tray() {
  const box = $("#tray"), out = $("#niyya"), total = CONFIG.niyyatTotal;
  const marked = loadDone();
  const isDone = n => marked.has(n) || Boolean(CONFIG.niyyatDone[n]);
  let pieces = [];
  $("#total").textContent = total;
  box.before(out);                       // العدّاد فوق الصينية

  const summary = () => {
    const done = pieces.filter((_, i) => isDone(i + 1)).length;
    return done === total ? `حققنا الـ${total} كلهم! يلا نكتب غيرهم`
                          : `حققنا ${done}، وفاضل ${total - done} نية`;
  };
  const refresh = () => {
    pieces.forEach((p, i) => {
      p.classList.toggle("done", isDone(i + 1));
      p.setAttribute("aria-label", "النية " + (i + 1) + (isDone(i + 1) ? "، اتحققت" : ""));
    });
    out.textContent = summary();
  };

  // محتوى نافذة النية
  const card = (i, saved = true) => {
    const n = i + 1, done = isDone(n), fixed = CONFIG.niyyatDone[n];
    const nodes = [
      el("h4", { textContent: "النية رقم " + n }),
      el("p", { textContent: NIYYAT[i] || "نية جديدة لسه هنكتبها سوا" }),
      el("p", {}, el("small", { textContent: done ? (fixed ? "حققناها: " + fixed : "اتحققت الحمد لله") : "لسه مستنيانا" }))
    ];
    if (!fixed) {                        // المكتوبة في config.js ثابتة
      const b = el("button", { type: "button", className: "btn" + (done ? " ghost" : ""), textContent: done ? "لأ، لسه متحققتش" : "تحققت" });
      b.onclick = () => {
        done ? marked.delete(n) : marked.add(n);
        const ok = saveDone(marked);
        refresh();
        viewerBody.replaceChildren(...card(i, ok));
        viewerBody.querySelector("button").focus();
        if (!done) confetti(viewerBody);
      };
      nodes.push(b);
    }
    nodes.push(el("p", { textContent: summary() }));
    if (!saved) nodes.push(el("p", {}, el("small", { textContent: "المتصفح مش راضي يحفظ. افتحي الموقع من غير التصفح الخاص" })));
    return nodes;
  };

  pieces = Array.from({ length: total }, (_, i) => {
    const p = el("button", { type: "button", className: "piece", tabIndex: i ? -1 : 0 });
    p.onclick = () => {
      pieces.forEach(o => o.classList.remove("picked"));
      p.classList.add("picked");
      show(...card(i));
    };
    return p;
  });
  box.append(...pieces);
  refresh();
  box.addEventListener("keydown", e => {
    const step = { ArrowLeft: 1, ArrowRight: -1 }[e.key], i = pieces.indexOf(e.target);
    if (!step || !pieces[i + step]) return;
    e.preventDefault();
    e.target.tabIndex = -1; pieces[i + step].tabIndex = 0; pieces[i + step].focus();
  });
}

function build() {
  $("#heroText").textContent = CONFIG.heroText;

  CONFIG.moments.forEach(m => $("#moments").append(
    el("li", { className: "moment reveal " + (m.kind === "last" ? "last" : "") },
      el("time", { textContent: m.date }),
      el("h4", { textContent: m.title }),
      el("p", { textContent: m.text }),
      art[m.kind](m))
  ));

  CONFIG.photos.forEach(p => {
    const img = picture(p.src, p.caption);
    const card = el("button", { type: "button", className: "polaroid" }, img, el("div", { textContent: p.caption }));
    card.onclick = () => img.isConnected && show(el("h4", { textContent: p.caption }), el("img", { src: p.src, alt: p.caption }));
    $("#gallery").append(card);
  });

  CONFIG.videos.forEach(v => {
    const video = el("video", { src: v.src, controls: true, preload: "metadata", playsInline: true });
    video.onerror = () => video.replaceWith(el("div", { className: "ph" }, el("b", { textContent: "حط الفيديو هنا" }), el("small", { textContent: v.src })));
    $("#videos").append(el("figure", { className: "paper" }, video, el("figcaption", { textContent: v.caption })));
  });

  CONFIG.letters.forEach(l => {
    const b = el("button", { type: "button", className: "sticky", textContent: l.when });
    b.onclick = () => show(el("h4", { textContent: l.when }), el("p", { textContent: l.text }));
    $("#letters").append(b);
  });

  // الحكاية: **كلام** يتلوّن
  CONFIG.story.trim().split(/\n\s*\n/).forEach(block => {
    const p = el("p", { className: "reveal" });
    block.split("**").forEach((part, i) => p.append(i % 2 ? el("mark", { textContent: part }) : part));
    $("#story").append(p);
  });
}

function start() {
  const io = new IntersectionObserver(list => list.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
  }), { threshold: .15 });
  document.querySelectorAll(".reveal").forEach(n => io.observe(n));
}

/* الصوت: لا يعمل إلا مصدر واحد في كل لحظة */
const bg = $("#bg"), bgBtn = $("#bgToggle");
let wantBg = true, resumeTimer = 0;
const media = () => [...document.querySelectorAll("audio, video")];
const playBg = () => bg.play().catch(() => {});   // إن منعه المتصفح يبقى الزر للتشغيل

function paintBgButton() {
  const on = !bg.paused;
  bgBtn.classList.toggle("playing", on);
  bgBtn.setAttribute("aria-pressed", on);
  bgBtn.querySelector(".txt").textContent = on ? "وقّفي المزيكا" : "شغّلي المزيكا";
}

// أحداث الصوت لا تصعد في الصفحة، لذلك نلتقطها بـ true
document.addEventListener("play", e => {
  clearTimeout(resumeTimer);
  media().forEach(m => m !== e.target && m.pause());
}, true);
["pause", "ended"].forEach(type => document.addEventListener(type, e => {
  if (e.target === bg || !CONFIG.resumeBackground) return;
  clearTimeout(resumeTimer);
  resumeTimer = setTimeout(() => {
    if (wantBg && media().every(m => m.paused || m.ended)) playBg();
  }, 600);
}, true));

bg.src = CONFIG.background;
bg.onplay = bg.onpause = paintBgButton;
bg.onerror = () => bgBtn.remove();
bgBtn.onclick = () => {
  wantBg = bg.paused;
  wantBg ? playBg() : bg.pause();
};

const time = s => isFinite(s) ? Math.floor(s / 60) + ":" + String(Math.floor(s % 60)).padStart(2, "0") : "0:00";

function buildMusic() {
  CONFIG.music.forEach(t => {
    const audio = el("audio", { src: t.src, preload: "metadata" });
    const btn = el("button", { type: "button", className: "play" });
    const seek = el("input", { type: "range", min: 0, max: 1000, value: 0 });
    const clock = el("bdi", { textContent: "0:00" });
    const note = el("small", { textContent: t.note });
    const eq = el("span", { className: "eq" }, el("i"), el("i"), el("i"), el("i"));
    const item = el("li", { className: "track" }, btn,
      el("div", { className: "info" }, el("strong", { textContent: t.title }), note,
        el("div", { className: "bar" }, seek, clock)),
      eq, audio);
    const paint = () => {
      item.classList.toggle("playing", !audio.paused);
      btn.setAttribute("aria-label", (audio.paused ? "شغّلي " : "وقّفي ") + t.title);
    };
    seek.setAttribute("aria-label", "موضع " + t.title);
    btn.onclick = () => audio.paused ? audio.play().catch(() => {}) : audio.pause();
    seek.oninput = () => { if (audio.duration) audio.currentTime = seek.value / 1000 * audio.duration; };
    audio.onplay = audio.onpause = paint;
    audio.ontimeupdate = () => {
      seek.value = audio.duration ? audio.currentTime / audio.duration * 1000 : 0;
      clock.textContent = time(audio.currentTime);
    };
    audio.onerror = () => { btn.disabled = seek.disabled = true; note.textContent = "حط الملف هنا: " + t.src; };
    paint();
    $("#tracks").append(item);
  });
}

/* الضغط المطول */
function holdButton() {
  const btn = $("#hold"), msg = $("#holdMsg"), label = btn.querySelector(".label");
  let p = 0, holding = false, raf = 0, last = 0, done = false;
  const tick = t => {
    const dt = (t - last) / 1000; last = t;
    p = Math.min(1, Math.max(0, p + (holding ? dt / 2.2 : -dt / .4)));
    btn.style.setProperty("--p", p);
    if (p === 1 && !done) {
      done = true;
      msg.textContent = CONFIG.holdMessage;
      label.textContent = "أنا معاكي";
      navigator.vibrate?.(40);
    }
    raf = (holding && p < 1) || (!holding && p > 0 && !done) ? requestAnimationFrame(tick) : 0;
  };
  const set = on => {
    if (done) return;
    holding = on;
    if (!raf) { last = performance.now(); raf = requestAnimationFrame(tick); }
  };
  btn.addEventListener("pointerdown", e => { btn.setPointerCapture(e.pointerId); set(true); });
  ["pointerup", "pointercancel", "blur"].forEach(n => btn.addEventListener(n, () => set(false)));
  btn.addEventListener("keydown", e => { if (e.key === " " || e.key === "Enter") { e.preventDefault(); if (!e.repeat) set(true); } });
  btn.addEventListener("keyup", () => set(false));
  btn.addEventListener("contextmenu", e => e.preventDefault());
}

/* لوحة الرسم: خطها أزرق وانعكاسه برتقالي */
function drawingPad() {
  const c = $("#pad"), ctx = c.getContext("2d");
  let strokes = [], current = null;
  const paint = () => {
    ctx.fillStyle = "#fff";
    ctx.fillRect(0, 0, c.width, c.height);
    ctx.lineCap = ctx.lineJoin = "round";
    ctx.lineWidth = c.width / 90;
    for (const s of strokes) for (const mirror of [false, true]) {
      ctx.strokeStyle = mirror ? "#ff7a1a" : "#2f7bf5";
      ctx.beginPath();
      s.forEach(([x, y], i) => ctx[i ? "lineTo" : "moveTo"]((mirror ? 1 - x : x) * c.width, y * c.height));
      if (s.length === 1) ctx.lineTo((mirror ? 1 - s[0][0] : s[0][0]) * c.width + .1, s[0][1] * c.height);
      ctx.stroke();
    }
  };
  const resize = () => {
    const d = Math.min(devicePixelRatio || 1, 2);
    c.width = c.clientWidth * d; c.height = c.clientHeight * d; paint();
  };
  const point = e => {
    const r = c.getBoundingClientRect();
    return [(e.clientX - r.left - c.clientLeft) / c.clientWidth, (e.clientY - r.top - c.clientTop) / c.clientHeight];
  };
  c.addEventListener("pointerdown", e => {
    c.setPointerCapture(e.pointerId);
    strokes.push(current = [point(e)]); paint();
  });
  c.addEventListener("pointermove", e => { if (current) { current.push(point(e)); paint(); } });
  ["pointerup", "pointercancel"].forEach(n => c.addEventListener(n, () => current = null));
  $("#clearPad").onclick = () => { strokes = []; paint(); };
  $("#savePad").onclick = () => el("a", { href: c.toDataURL("image/png"), download: "basbousa.png" }).click();
  new ResizeObserver(resize).observe(c);
}

build();
buildMusic();
stickers();
tray();
holdButton();
drawingPad();
