/*!
 * Convite para instalar o site como app no celular. O mesmo arquivo é usado em todos os sites da B3 Tecnologias
 * (no vempraigreja, que serviu de modelo, é o componente Install.tsx).
 * Android: abre o diálogo do próprio navegador. iPhone e iPad: mostra o passo a passo, porque o iOS não tem diálogo.
 * Só aparece em telas de toque e some se o site já estiver aberto como app.
 *
 * Uso: <div data-instalar></div> no lugar do convite e
 * <script src="/js/instalar.js" defer data-lang="pt-BR" data-title="Tenha o Nome no seu celular" data-icon="/icone.png"
 *   data-bg="#fff" data-text="#111" data-accent="#0a5" data-accent-text="#fff" data-radius="14px"></script>
 */
(function () {
  "use strict";
  var me = document.currentScript;
  if (!me) return;
  var cfg = me.dataset, nav = navigator, prompt = null, mounted = false;
  if (nav.standalone || matchMedia("(display-mode: standalone)").matches || !matchMedia("(pointer: coarse)").matches) return;

  var PT = cfg.lang === "pt-PT", EN = cfg.lang === "en";
  function t(br, pt, en) { return EN ? en : PT ? pt : br; }

  /** Como se instala neste aparelho da Apple. A versão vem de "Version/", porque o Safari 26 deixou de atualizar a do sistema. */
  function iosMode() {
    var ua = nav.userAgent, ipad = /iPad/.test(ua) || (nav.platform === "MacIntel" && nav.maxTouchPoints > 1);
    if (!ipad && !/iPhone|iPod/.test(ua)) return "";
    if (/FBAN|FBAV|FB_IAB|Instagram|Barcelona|Messenger|TikTok|musical_ly|BytedanceWebview|LinkedInApp|Snapchat|Pinterest|Twitter|Line\//i.test(ua)) return "inapp";
    var v = /Version\/(\d+)/.exec(ua);
    if (!v || !/Safari\//.test(ua) || /CriOS|FxiOS|EdgiOS|OPiOS|OPT\/|GSA\/|DuckDuckGo|YaBrowser|Brave/.test(ua)) return "outro";
    return ipad ? "ipad" : +v[1] >= 26 ? "safari26" : "safari";
  }

  var PATHS = { share: "M12 15V3m-4 4 4-4 4 4M8 10H6v11h12V10h-2", add: "M4 4h16v16H4Zm8 4v8m-4-4h8", more: "M6 12h.01M12 12h.01M18 12h.01" };
  function sym(n) {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="' + (n === "more" ? 3.2 : 1.8) +
      '" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + PATHS[n] + '"/></svg>';
  }
  function el(tag, cls, html) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html) e.innerHTML = html; // só textos fixos deste arquivo
    return e;
  }

  var accent = cfg.accent || "#111", accentText = cfg.accentText || "#fff", radius = cfg.radius || "14px";
  var css =
    ".ia-card{box-sizing:border-box;display:flex;flex-wrap:wrap;align-items:center;gap:14px;max-width:560px;margin:32px auto;width:calc(100% - 32px);padding:18px 20px;" +
    "border-radius:" + radius + ";background:" + (cfg.bg || "#fff") + ";color:" + (cfg.text || "#111") + ";box-shadow:0 0 0 1px rgba(0,0,0,.1),0 10px 30px -18px rgba(0,0,0,.4);font-family:inherit;text-align:left}" +
    ".ia-card img{width:48px;height:48px;border-radius:11px;flex:none}" +
    ".ia-card p{margin:0;flex:1 1 170px;font-size:1.05rem;font-weight:600;line-height:1.35;color:inherit}" +
    ".ia-btn{box-sizing:border-box;min-height:46px;padding:10px 20px;border:0;border-radius:" + radius + ";background:" + accent + ";color:" + accentText + ";font:inherit;font-size:1rem;font-weight:600;cursor:pointer}" +
    ".ia-card .ia-btn{flex:1 0 auto}.ia-btn:focus-visible{outline:3px solid " + accent + ";outline-offset:3px}" +
    ".ia-dlg{box-sizing:border-box;width:min(440px,calc(100% - 32px));max-height:85vh;overflow:auto;margin:auto;padding:24px;border:0;border-radius:" + radius + ";background:" + (cfg.bg || "#fff") + ";color:" + (cfg.text || "#111") + ";font-family:inherit;font-size:1rem;line-height:1.5;text-align:left}" +
    ".ia-dlg::backdrop{background:rgba(0,0,0,.55)}" +
    ".ia-dlg h2{margin:0 0 6px;font-size:1.25rem;line-height:1.3;font-weight:700;color:inherit}.ia-dlg p{margin:0 0 14px;color:inherit}" +
    ".ia-dlg ol{margin:14px 0 18px;padding:0 0 0 22px;list-style:decimal}.ia-dlg li{margin:0 0 12px;padding-left:4px;color:inherit}" +
    ".ia-dlg svg{display:inline-block;width:1.25em;height:1.25em;vertical-align:-.25em}.ia-dlg input{box-sizing:border-box;width:100%;margin:8px 0;padding:10px 12px;border:1px solid rgba(0,0,0,.35);border-radius:8px;background:#fff;color:#111;font:inherit;font-size:16px}" +
    ".ia-dlg .ia-btn{width:100%}@media print{.ia-card{display:none}}";

  function steps(mode) {
    var share = "<b>" + t("Compartilhar", "Partilhar", "Share") + " " + sym("share") + "</b>";
    var first = mode === "safari26"
      ? t("Toque em <b>" + sym("more") + "</b> no canto inferior do Safari e depois em " + share + ". Se o botão Compartilhar já estiver visível, toque nele.",
          "Toque em <b>" + sym("more") + "</b> no canto inferior do Safari e depois em " + share + ". Se o botão Partilhar já estiver visível, toque nele.",
          "Tap <b>" + sym("more") + "</b> in the bottom corner of Safari, then " + share + ". If the Share button is already visible, tap it.")
      : mode === "safari" ? t("Toque em " + share + ", na barra do Safari.", "Toque em " + share + ", na barra do Safari.", "Tap " + share + " in the Safari toolbar.")
      : mode === "ipad" ? t("Toque em " + share + ", no topo do Safari.", "Toque em " + share + ", no topo do Safari.", "Tap " + share + " at the top of Safari.")
      : t("Toque em " + share + ", junto ao endereço ou no menu do navegador.", "Toque em " + share + ", junto ao endereço ou no menu do navegador.", "Tap " + share + " next to the address or in the browser menu.");
    return "<ol><li>" + first + "</li><li>" +
      t("Role a lista e escolha <b>Adicionar à Tela de Início " + sym("add") + "</b>. Se não aparecer, toque em <b>Ver mais</b>.",
        "Deslize a lista para cima e escolha <b>Adicionar ao ecrã principal " + sym("add") + "</b>. Se não aparecer, toque em <b>Ver mais</b>.",
        "Scroll the list and choose <b>Add to Home Screen " + sym("add") + "</b>. If it is not there, tap <b>View More</b>.") + "</li><li>" +
      t("Toque em <b>Adicionar</b>. Se houver uma opção para abrir como app da web, deixe-a ativada.",
        "Toque em <b>Adicionar</b>. Se houver uma opção para abrir como app web, deixe-a ligada.",
        "Tap <b>Add</b>. If there is an option to open as a web app, leave it on.") + "</li></ol>";
  }

  function dialog(mode) {
    var inapp = mode === "inapp", d = el("dialog", "ia-dlg");
    var title = inapp ? t("Abra no Safari", "Abra no Safari", "Open in Safari") : t("Adicionar no iPhone ou iPad", "Adicionar no iPhone ou iPad", "Add to iPhone or iPad");
    d.setAttribute("aria-label", title);
    d.appendChild(el("h2", "", title));
    if (inapp) {
      d.appendChild(el("p", "", t("Você está vendo o site dentro de outro app, que pode não permitir adicioná-lo à tela. Copie o endereço, abra o <b>Safari</b>, cole-o e toque outra vez no botão.",
        "Está a ver o site dentro de outra app, que pode não permitir adicioná-lo ao ecrã. Copie o endereço, abra o <b>Safari</b>, cole-o e toque outra vez no botão.",
        "You are viewing the site inside another app, which may not let you add it. Copy the address, open <b>Safari</b>, paste it and tap the button again.")));
      var f = el("input");
      f.readOnly = true; f.value = location.origin; f.setAttribute("aria-label", t("Endereço do site", "Endereço do site", "Site address"));
      f.addEventListener("focus", function () { f.setSelectionRange(0, f.value.length); });
      d.appendChild(f);
    } else d.appendChild(el("div", "", steps(mode)));
    var ok = el("button", "ia-btn", t("Entendi", "Percebi", "Got it"));
    ok.type = "button";
    ok.addEventListener("click", function () { d.close(); });
    d.appendChild(ok);
    document.body.appendChild(d);
    return d;
  }

  function mount(mode) {
    var slot = document.querySelector("[data-instalar]");
    if (mounted || !slot) return;
    mounted = true;
    var st = el("style"); st.textContent = css; document.head.appendChild(st);
    var card = el("div", "ia-card"), p = el("p"), b = el("button", "ia-btn", t("Adicionar à tela", "Adicionar ao ecrã", "Add to home screen")), d = null;
    p.textContent = cfg.title;
    if (cfg.icon) { var i = el("img"); i.src = cfg.icon; i.alt = ""; i.width = i.height = 48; card.appendChild(i); }
    b.type = "button";
    b.addEventListener("click", function () {
      if (mode !== "native") { d = d || dialog(mode); d.showModal(); return; }
      if (!prompt) return;
      var e = prompt; prompt = null;
      e.prompt();
      e.userChoice.then(function () { card.remove(); });
    });
    card.appendChild(p); card.appendChild(b); slot.appendChild(card);
  }

  addEventListener("beforeinstallprompt", function (e) { e.preventDefault(); prompt = e; ready(function () { mount("native"); }); });
  addEventListener("appinstalled", function () { var c = document.querySelector(".ia-card"); if (c) c.remove(); });
  function ready(fn) { if (document.readyState === "complete") fn(); else addEventListener("load", fn, { once: true }); }
  var ios = iosMode();
  if (ios) ready(function () { mount(ios); });
})();
