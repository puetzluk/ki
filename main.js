// Sport und KI – kleine Helfer für Menü, Animationen und Artikel

// Mobiles Menü auf- und zuklappen
const menueKnopf = document.querySelector(".menue-knopf");
const menue = document.querySelector(".menue");
if (menueKnopf) {
  menueKnopf.addEventListener("click", () => menue.classList.toggle("offen"));
}

// Elemente mit der Klasse "zeigen" beim Scrollen einblenden
const beobachter = new IntersectionObserver((eintraege) => {
  eintraege.forEach((e) => {
    if (e.isIntersecting) {
      e.target.classList.add("da");
      beobachter.unobserve(e.target);
    }
  });
}, { threshold: 0.15 });
document.querySelectorAll(".zeigen").forEach((el) => beobachter.observe(el));

// Zahlen hochzählen lassen (data-ziel="…")
document.querySelectorAll("[data-ziel]").forEach((el) => {
  const ziel = Number(el.dataset.ziel);
  const zaehler = new IntersectionObserver(([e]) => {
    if (!e.isIntersecting) return;
    let wert = 0;
    const schritt = () => {
      wert += Math.max(1, Math.ceil(ziel / 30));
      el.textContent = Math.min(wert, ziel);
      if (wert < ziel) requestAnimationFrame(schritt);
    };
    schritt();
    zaehler.disconnect();
  });
  zaehler.observe(el);
});

// Artikel-Filter (Alle / KI / Sport / Ernährung)
document.querySelectorAll(".filter button").forEach((knopf) => {
  knopf.addEventListener("click", () => {
    document.querySelectorAll(".filter button").forEach((b) => b.classList.remove("aktiv"));
    knopf.classList.add("aktiv");
    const f = knopf.dataset.filter;
    document.querySelectorAll(".karten .karte").forEach((k) => {
      const passt = f === "alle" || k.dataset.bereich.split(" ").includes(f);
      k.classList.toggle("versteckt", !passt);
    });
  });
});

// "Nach oben"-Knopf
const nachOben = document.querySelector(".nach-oben");
if (nachOben) {
  nachOben.addEventListener("click", () => window.scrollTo({ top: 0 }));
}

// Artikel: Inhaltsverzeichnis, Lesezeit und Fortschrittsbalken
const text = document.querySelector(".text");
const inhaltNav = document.querySelector(".inhalt-nav");
const balken = document.querySelector(".fortschritt");

if (text && inhaltNav) {
  const ueberschriften = text.querySelectorAll("h2, h3");
  ueberschriften.forEach((h, i) => {
    if (!h.id) h.id = "abschnitt-" + i;
    const link = document.createElement("a");
    link.href = "#" + h.id;
    link.textContent = h.textContent;
    link.className = h.tagName.toLowerCase();
    inhaltNav.appendChild(link);
  });

  // aktuellen Abschnitt im Inhaltsverzeichnis markieren
  const aktivBeobachter = new IntersectionObserver((eintraege) => {
    eintraege.forEach((e) => {
      if (e.isIntersecting) {
        inhaltNav.querySelectorAll("a").forEach((a) => a.classList.remove("aktiv"));
        const a = inhaltNav.querySelector(`a[href="#${e.target.id}"]`);
        if (a) a.classList.add("aktiv");
      }
    });
  }, { rootMargin: "-80px 0px -70% 0px" });
  ueberschriften.forEach((h) => aktivBeobachter.observe(h));

  // Lesezeit schätzen (ca. 200 Wörter pro Minute)
  const lesezeit = document.querySelector("[data-lesezeit]");
  if (lesezeit) {
    const woerter = text.innerText.trim().split(/\s+/).length;
    lesezeit.textContent = Math.max(1, Math.round(woerter / 200)) + " Min. Lesezeit";
  }
}

window.addEventListener("scroll", () => {
  const y = window.scrollY;
  if (nachOben) nachOben.classList.toggle("sichtbar", y > 600);
  if (balken) {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    balken.style.width = (max > 0 ? (y / max) * 100 : 0) + "%";
  }
}, { passive: true });
