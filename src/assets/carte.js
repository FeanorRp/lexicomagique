// Lexico Magique - parchemin plie de l'ecran de connexion : clic -> les deux volets se deplient et revelent le portail.
// Dessin a l'encre original (chateau, couloirs, empreintes), genere en SVG.
(function () {
  "use strict";
  var INK = "#4a2c17";
  function r1(n) { return Math.round(n * 10) / 10; }
  function rng(seed) { return function () { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }; }

  // Couverture : chateau a l'encre (assets/chateau.webp, dessin fourni par le staff), devise manuscrite, tache, pas.
  function cover() {
    var s = '<svg viewBox="0 0 340 442" preserveAspectRatio="xMidYMid meet" aria-hidden="true">';
    s += '<text x="170" y="34" class="mm-hand mm-c">Je jure solennellement</text><text x="170" y="56" class="mm-hand mm-hand-s mm-c">que mes intentions sont mauvaises...</text>';
    s += '<image href="assets/chateau.webp" x="4" y="64" width="332" height="294" class="mm-castle"/>';
    var B = rng(3), blot = "";
    for (var q = 0; q < 9; q++) blot += '<circle cx="' + r1(60 + B() * 50) + '" cy="' + r1(388 + B() * 22) + '" r="' + r1(3 + B() * 8) + '"/>';
    for (var q2 = 0; q2 < 8; q2++) blot += '<circle cx="' + r1(40 + B() * 100) + '" cy="' + r1(376 + B() * 44) + '" r="' + r1(.8 + B() * 2) + '"/>';
    s += '<defs><filter id="mmBlot" x="-20%" y="-20%" width="140%" height="140%"><feTurbulence type="fractalNoise" baseFrequency=".09" numOctaves="3" seed="4"/>' +
      '<feDisplacementMap in="SourceGraphic" scale="9"/><feGaussianBlur stdDeviation=".5"/></filter></defs>';
    s += '<g fill="#7a2c14" opacity=".55" filter="url(#mmBlot)" style="mix-blend-mode:multiply">' + blot + "</g>";
    s += '<path d="M120 372 H220" class="mm-thin"/><text x="170" y="388" class="mm-caps">LES ARCHIVES</text><text x="170" y="402" class="mm-hand mm-c" style="font-size:12px">de Lexico Magique</text>';
    s += '<text x="300" y="424" class="mm-hand mm-hand-s mm-hint" text-anchor="end">Touche le parchemin</text>';
    s += steps(178, 436, 4, 90);
    return s + "</svg>";
  }
  // empreintes de pas qui avancent (vers le haut)
  function steps(x, y, n, rot) {
    var s = '<g transform="rotate(' + rot + " " + x + " " + y + ')">';
    for (var i = 0; i < n; i++) {
      var px = x + (i % 2 ? 6 : 0), py = y - i * 13;
      s += '<g class="mm-step" style="animation-delay:' + r1(i * 0.45) + 's"><ellipse cx="' + px + '" cy="' + py + '" rx="2.3" ry="4" fill="' + INK + '"/><ellipse cx="' + px + '" cy="' + (py + 6) + '" rx="1.7" ry="1.9" fill="' + INK + '"/></g>';
    }
    return s + "</g>";
  }
  // interieur des volets : plan a l'encre (murs a double trait, tours rondes, couloirs courbes, escaliers)
  function dl(d, w) { // mur a double trait : trait d'encre epais, evide par un trait parchemin
    w = w || 6;
    return '<path d="' + d + '" fill="none" stroke="#4a2c17" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<path d="' + d + '" fill="none" stroke="#dcc08a" stroke-width="' + (w - 2.2) + '" stroke-linecap="round" stroke-linejoin="round"/>';
  }
  function lab(x, y, t, size, rot, caps) {
    return '<text x="' + x + '" y="' + y + '" class="mm-lab' + (caps ? " mm-labc" : "") + '"' + (size ? ' style="font-size:' + size + 'px"' : "") +
      (rot ? ' transform="rotate(' + rot + " " + x + " " + y + ')"' : "") + ">" + t + "</text>";
  }
  function flourish(x, y, w) {
    return '<path d="M' + (x - w) + " " + y + " q" + (w / 4) + " -4 " + (w / 2) + " 0 t" + (w / 2) + " 0 M" + x + " " + y + " q" + (w / 4) + " 4 " + (w / 2) + " 0 t" + (w / 2) + ' 0" class="mm-thin"/>' +
      '<circle cx="' + x + '" cy="' + y + '" r="1.3" fill="#4a2c17"/>';
  }
  function spiral(cx, cy, r) {
    var d = "", n = 60;
    for (var i = 0; i <= n; i++) { var a = i / n * Math.PI * 5, rr = r * i / n; d += (i ? " L" : "M") + r1(cx + Math.cos(a) * rr) + " " + r1(cy + Math.sin(a) * rr); }
    return '<path d="' + d + '" class="mm-thin"/>';
  }
  function stairs(x, y, w, h, n, rot) {
    var s = '<g transform="rotate(' + (rot || 0) + " " + (x + w / 2) + " " + (y + h / 2) + ')">' + dl("M" + x + " " + y + " V" + (y + h) + " M" + (x + w) + " " + y + " V" + (y + h), 4);
    for (var i = 1; i < n; i++) s += '<path d="M' + x + " " + r1(y + h * i / n) + " H" + (x + w) + '" class="mm-thin"/>';
    return s + "</g>";
  }
  function poly(cx, cy, r, k, rot) {
    var p = [];
    for (var i = 0; i < k; i++) { var a = (rot || 0) + i * Math.PI * 2 / k; p.push(r1(cx + Math.cos(a) * r) + " " + r1(cy + Math.sin(a) * r)); }
    return "M" + p.join(" L") + " Z";
  }
  function compass(x, y, r) {
    return '<g class="mm-thin"><circle cx="' + x + '" cy="' + y + '" r="' + r + '"/><circle cx="' + x + '" cy="' + y + '" r="' + (r * .72) + '" stroke-dasharray="1 2"/>' +
      '<path d="M' + x + " " + (y - r - 4) + " L" + (x + 3) + " " + y + " L" + x + " " + (y + r + 4) + " L" + (x - 3) + " " + y + ' Z" fill="#4a2c17"/>' +
      '<path d="M' + (x - r - 4) + " " + y + " L" + x + " " + (y + 3) + " L" + (x + r + 4) + " " + y + " L" + x + " " + (y - 3) + ' Z"/></g>' +
      '<text x="' + x + '" y="' + (y - r - 6) + '" class="mm-lab" style="font-size:7px">N</text>';
  }
  function inside(side) {
    var s = '<svg viewBox="0 0 170 442" preserveAspectRatio="xMidYMid meet" aria-hidden="true">', R = rng(side === "l" ? 11 : 23);
    if (side === "l") {
      s += lab(85, 22, "AILE OUEST", 8, 0, true) + flourish(85, 29, 26);
      // tour d'astronomie
      s += dl("M" + poly(42, 78, 27, 40).slice(1)) + '<circle cx="42" cy="78" r="21" class="mm-thin" stroke-dasharray="1.5 2.5"/>' + spiral(42, 78, 15) + lab(112, 56, "Tour d'astronomie", 8.5);
      // couloir courbe vers la grande salle
      s += dl("M69 78 C100 78 128 74 132 104 C135 124 120 140 112 152");
      s += dl("M42 105 C40 140 30 150 30 180 V236");
      // grande salle octogonale, tables
      s += dl(poly(102, 196, 40, 8, Math.PI / 8));
      for (var i = 0; i < 4; i++) s += '<path d="M' + (84 + i * 12) + " 172 V220" + '" class="mm-thin"/>';
      s += '<path d="M80 168 H124" class="mm-thin" stroke-width="1.4"/>' + lab(102, 250, "Grande Salle", 9.5);
      s += dl("M62 196 H30");
      // escalier mouvant
      s += stairs(116, 262, 18, 62, 11, -14) + lab(148, 296, "escalier mouvant", 7, -76);
      // cour du cloitre
      s += dl("M14 262 Q14 256 20 256 H92 Q98 256 98 262 V326 Q98 332 92 332 H20 Q14 332 14 326 Z");
      for (var c = 0; c < 6; c++) s += '<circle cx="' + (24 + c * 13) + '" cy="266" r="1.4" fill="#4a2c17"/><circle cx="' + (24 + c * 13) + '" cy="322" r="1.4" fill="#4a2c17"/>';
      s += '<path d="M30 300 q8 -16 16 0 t16 0 t16 0" class="mm-thin"/>' + lab(56, 288, "Cour du cloître", 8);
      // serres
      s += dl("M20 404 V380 Q34 362 48 380 V404 M56 404 V380 Q70 362 84 380 V404 M92 404 V380 Q106 362 120 380 V404");
      for (var g = 0; g < 3; g++) s += '<path d="M' + (27 + g * 36) + " 400 l14 -16 M" + (27 + g * 36) + " 386 l14 14" + '" class="mm-hatch"/>';
      s += lab(70, 420, "Serres", 9) + dl("M56 332 V362");
      s += compass(150, 412, 10);
      s += steps(27, 232, 6, 0) + lab(44, 152, "Un professeur", 6.5, -90);
    } else {
      s += lab(85, 22, "AILE EST", 8, 0, true) + flourish(85, 29, 24);
      // voliere
      s += dl("M" + poly(124, 74, 24, 40).slice(1)) + '<path d="M104 62 L124 44 L144 62" class="mm-thin"/>';
      for (var o = 0; o < 5; o++) s += '<path d="M' + (112 + o * 6) + " 86 q2 -3 4 0" + '" class="mm-thin"/>';
      s += lab(124, 112, "Volière", 9);
      s += dl("M100 74 C70 74 52 84 50 110 V138");
      // bibliotheque a abside, rayonnages
      s += dl("M20 140 H80 A30 30 0 0 1 80 200 H20 Z");
      for (var b = 0; b < 5; b++) s += '<path d="M' + (28 + b * 11) + " 150 V190" + '" class="mm-hatch" stroke-width=".9"/>';
      s += lab(58, 214, "Bibliothèque", 9.5) + lab(58, 223, "réserve", 6.5);
      s += dl("M110 170 C140 170 150 196 140 226 C134 240 120 244 112 250");
      // salle des archives (rotonde)
      s += dl("M" + poly(86, 282, 34, 48).slice(1));
      for (var k = 0; k < 12; k++) { var a = k * Math.PI / 6; s += '<path d="M' + r1(86 + Math.cos(a) * 12) + " " + r1(282 + Math.sin(a) * 12) + " L" + r1(86 + Math.cos(a) * 28) + " " + r1(282 + Math.sin(a) * 28) + '" class="mm-thin"/>'; }
      s += '<circle cx="86" cy="282" r="6" class="mm-thin"/>' + lab(86, 330, "Salle des archives", 9);
      // passage secret
      s += '<path d="M120 300 C150 320 150 350 130 370" class="mm-thin" stroke-dasharray="2 3"/>' + lab(156, 346, "passage secret", 6.5, -80);
      // escalier vers les cachots
      s += stairs(28, 318, 16, 44, 8, 0) + lab(16, 346, "vers les cachots", 6.5, -90);
      // cachots : galerie irreguliere
      s += dl("M22 376 C40 366 62 382 82 372 C104 362 122 380 132 392 C138 404 118 418 96 410 C74 402 54 420 34 412 C18 406 14 386 22 376 Z");
      s += lab(76, 396, "Cachots", 9.5);
      // lac
      for (var w = 0; w < 4; w++) s += '<path d="M112 ' + (424 + w * 0) + " q5 -3 10 0 t10 0 t10 0 t10 0" + '" class="mm-hatch" transform="translate(' + (w % 2 ? -8 : 0) + " " + (w * -5) + ')"/>';
      s += lab(146, 438, "Lac", 7);
      s += steps(120, 232, 6, -150) + '<path d="M100 214 h30" class="mm-thin"/>' + lab(115, 211, "Un professeur", 6.5);
    }
    for (var q = 0; q < 10; q++) s += '<path d="M' + r1(R() * 160 + 5) + " " + r1(R() * 430 + 6) + ' l3 -1" class="mm-hatch"/>';
    return s + "</svg>";
  }

  // html : contenu du portail (formulaire) a placer au centre. Retourne le HTML de la carte.
  function html(content) {
    var open = !!window.__fpCarteOpen; // deja deplie dans cette page (re-affichage apres une erreur) ; sinon animation a chaque visite
    var c = cover();
    return '<div class="mm-zone"><div class="mm' + (open ? " open instant" : "") + '" id="mm">' +
      '<div class="mm-center"><div class="mm-in">' + content + "</div></div>" +
      '<button type="button" class="mm-door mm-l" aria-label="Déplier le parchemin"><span class="mm-f"><span class="mm-art">' + c + '</span></span><span class="mm-b">' + inside("l") + "</span></button>" +
      '<button type="button" class="mm-door mm-r" aria-label="Déplier le parchemin" tabindex="-1"><span class="mm-f"><span class="mm-art">' + c + '</span></span><span class="mm-b">' + inside("r") + "</span></button>" +
      "</div></div>";
  }
  function bind(root, onOpen) {
    var mm = root.querySelector("#mm"); if (!mm) return;
    // taille : le parchemin deplie (2u de large) occupe toute la zone principale disponible
    function fit() {
      if (!mm.isConnected) { window.removeEventListener("resize", fit); return; }
      if (window.innerWidth <= 760) { mm.style.removeProperty("--u"); return; }
      var zone = mm.parentNode, w = zone.getBoundingClientRect().width;
      var u = Math.max(300, Math.min(w / 2 - 6, (window.innerHeight - 30) / 0.95));
      mm.style.setProperty("--u", u.toFixed(1) + "px");
    }
    fit(); window.addEventListener("resize", fit);
    function openIt() {
      if (mm.classList.contains("open")) return;
      mm.querySelectorAll(".mm-b path").forEach(function (p) { p.setAttribute("pathLength", "1"); });
      mm.classList.add("open");
      window.__fpCarteOpen = true;
      setTimeout(function () { if (onOpen) onOpen(); }, mm.classList.contains("instant") ? 0 : 1700);
    }
    mm.querySelectorAll(".mm-door").forEach(function (d) { d.addEventListener("click", openIt); });
    if (mm.classList.contains("open") && onOpen) onOpen();
  }
  window.FPCarte = { html: html, bind: bind };
})();
