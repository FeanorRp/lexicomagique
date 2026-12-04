// Feanor Prp - parchemin plie de l'ecran de connexion : clic -> les deux volets se deplient et revelent le portail.
// Dessin a l'encre original (chateau, couloirs, empreintes), genere en SVG.
(function () {
  "use strict";
  var INK = "#4a2c17";
  function r1(n) { return Math.round(n * 10) / 10; }
  function rng(seed) { return function () { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }; }

  // Tour : corps (x centre, pied y, largeur, hauteur), toit conique, fenetres.
  function tower(x, y, w, h, roof, flag) {
    var l = x - w / 2, t = y - h, s = "";
    s += '<path d="M' + l + " " + y + " V" + t + " H" + (l + w) + " V" + y + '" class="mm-wall"/>';
    s += '<path d="M' + (l - 2) + " " + t + " L" + x + " " + (t - roof) + " L" + (l + w + 2) + " " + t + ' Z" class="mm-roof"/>';
    for (var k = 1; k < 4; k++) s += '<path d="M' + r1(l - 2 + k * (w + 4) / 4) + " " + t + " L" + x + " " + (t - roof) + '" class="mm-hatch"/>';
    for (var j = 0; j < Math.floor(h / 16); j++) s += '<path d="M' + r1(x - 1.6) + " " + r1(t + 8 + j * 16) + " v5 a1.6 1.6 0 0 1 3.2 0 v-5" + '" class="mm-win" transform="rotate(180 ' + x + " " + r1(t + 10.5 + j * 16) + ')"/>';
    if (flag) s += '<path d="M' + x + " " + (t - roof) + " v-12 l9 3 -9 3" + '" class="mm-thin"/>';
    return s;
  }
  function cover() {
    var s = '<svg viewBox="0 0 340 442" preserveAspectRatio="none" aria-hidden="true">';
    // remparts en losange (perspective), crenelages
    s += '<path d="M90 300 L170 340 L250 300 L250 250 L170 290 L90 250 Z" class="mm-wall"/>';
    for (var i = 0; i < 8; i++) {
      var x1 = 90 + i * 10, y1 = 250 + i * 5; s += '<path d="M' + x1 + " " + y1 + " v-5 h5 v2.5" + '" class="mm-thin"/>';
      var x2 = 170 + i * 10, y2 = 290 - i * 5; s += '<path d="M' + x2 + " " + y2 + " v-5 h5 v-2.5" + '" class="mm-thin"/>';
    }
    for (var k = 0; k < 7; k++) s += '<path d="M' + (98 + k * 11) + " " + (268 + k * 5.5) + ' v14" class="mm-hatch"/>';
    s += tower(90, 300, 16, 62, 22) + tower(250, 300, 16, 62, 22) + tower(170, 340, 20, 70, 26);
    s += tower(118, 250, 18, 92, 30, true) + tower(146, 232, 16, 120, 34) + tower(196, 232, 20, 132, 40, true) + tower(226, 250, 16, 96, 30);
    s += tower(170, 214, 24, 104, 42, true);
    // arbre noueux a droite
    s += '<path d="M268 262 C266 236 270 220 262 200 M266 228 C276 214 288 210 296 196 M264 214 C252 204 246 192 244 178 M262 200 C266 186 278 178 282 164" class="mm-thin"/>';
    var R = rng(7);
    for (var t = 0; t < 46; t++) { var a = R() * 6.28, d = 8 + R() * 30; s += '<path d="M' + r1(270 + Math.cos(a) * d) + " " + r1(186 + Math.sin(a) * d * 0.8) + " l" + r1(R() * 4 - 2) + " " + r1(-2 - R() * 3) + '" class="mm-hatch"/>'; }
    // plaque centrale
    s += '<path d="M170 196 L214 238 L170 280 L126 238 Z" fill="#3b1612" stroke="' + INK + '" stroke-width="1.4"/>';
    s += '<path d="M170 203 L207 238 L170 273 L133 238 Z" fill="none" stroke="#c9a45c" stroke-width=".7"/>';
    s += '<text x="170" y="232" class="mm-pl mm-pl-s">Les</text><text x="170" y="247" class="mm-pl">ARCHIVES</text><text x="170" y="259" class="mm-pl mm-pl-s">de Feanor Prp</text>';
    // banderole
    s += '<path d="M84 150 q14 -8 28 0 q14 8 28 0 l-4 10 4 10 q-14 8 -28 0 q-14 -8 -28 0 l4 -10 z" class="mm-wall"/><text x="112" y="163" class="mm-ban">FEANOR</text>';
    // ecriture manuscrite
    var L = ["Je jure", "solennellement", "que mes", "intentions", "sont", "mauvaises..."];
    L.forEach(function (w, n) { s += '<text x="' + (16 + (n % 2) * 6) + '" y="' + (52 + n * 30) + '" class="mm-hand">' + w + "</text>"; });
    s += '<text x="232" y="380" class="mm-hand mm-hand-s">Touche le</text><text x="244" y="402" class="mm-hand mm-hand-s">parchemin</text>';
    var B = rng(3), blot = "";
    for (var q = 0; q < 9; q++) { var bx = 120 + B() * 60, by = 372 + B() * 26, br = 3 + B() * 9; blot += '<circle cx="' + r1(bx) + '" cy="' + r1(by) + '" r="' + r1(br) + '"/>'; }
    for (var q2 = 0; q2 < 8; q2++) blot += '<circle cx="' + r1(100 + B() * 110) + '" cy="' + r1(360 + B() * 50) + '" r="' + r1(.8 + B() * 2) + '"/>';
    s += '<defs><filter id="mmBlot" x="-20%" y="-20%" width="140%" height="140%"><feTurbulence type="fractalNoise" baseFrequency=".09" numOctaves="3" seed="4"/>' +
      '<feDisplacementMap in="SourceGraphic" scale="9"/><feGaussianBlur stdDeviation=".5"/></filter></defs>';
    s += '<g fill="#7a2c14" opacity=".6" filter="url(#mmBlot)" style="mix-blend-mode:multiply">' + blot + "</g>";
    s += '<text x="236" y="40" class="mm-caps">LES ARCHIVES</text>';
    s += steps(150, 420, 8, 0);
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
  // interieur des volets : plan de couloirs et de salles
  function inside(side) {
    var s = '<svg viewBox="0 0 170 442" preserveAspectRatio="none" aria-hidden="true">', R = rng(side === "l" ? 11 : 23);
    var rooms = side === "l" ? [[18, 40, 90, 60, "Grande Salle"], [100, 130, 56, 80, "Bibliothèque"], [20, 230, 70, 54, "Serres"], [60, 330, 90, 60, "Tour d'astronomie"]]
                             : [[14, 40, 70, 70, "Volière"], [96, 120, 60, 60, "Infirmerie"], [16, 210, 90, 64, "Salle des archives"], [70, 330, 84, 60, "Cachots"]];
    rooms.forEach(function (r) {
      s += '<rect x="' + r[0] + '" y="' + r[1] + '" width="' + r[2] + '" height="' + r[3] + '" class="mm-wall"/>';
      s += '<rect x="' + (r[0] + 3) + '" y="' + (r[1] + 3) + '" width="' + (r[2] - 6) + '" height="' + (r[3] - 6) + '" class="mm-thin"/>';
      s += '<text x="' + (r[0] + r[2] / 2) + '" y="' + (r[1] + r[3] / 2 + 3) + '" class="mm-lab">' + r[4] + "</text>";
    });
    // couloirs (doubles traits) entre les salles
    for (var i = 0; i < rooms.length - 1; i++) {
      var a = rooms[i], b = rooms[i + 1], ax = a[0] + a[2] / 2, ay = a[1] + a[3], bx = b[0] + b[2] / 2, by = b[1];
      ["-5", "5"].forEach(function (o) { s += '<path d="M' + (ax + +o) + " " + ay + " V" + r1((ay + by) / 2 + +o) + " H" + (bx + +o) + " V" + by + '" class="mm-thin"/>'; });
    }
    s += '<path d="M0 ' + (side === "l" ? 300 : 180) + ' H170" class="mm-hatch" stroke-dasharray="2 4"/>';
    for (var k = 0; k < 14; k++) s += '<path d="M' + r1(R() * 160 + 5) + " " + r1(R() * 430 + 6) + ' l3 -1" class="mm-hatch"/>';
    s += steps(side === "l" ? 40 : 130, side === "l" ? 210 : 320, 6, side === "l" ? 70 : -60);
    s += '<text x="' + (side === "l" ? 128 : 44) + '" y="' + (side === "l" ? 196 : 308) + '" class="mm-lab mm-who">Un professeur</text>';
    return s + "</svg>";
  }

  // html : contenu du portail (formulaire) a placer au centre. Retourne le HTML de la carte.
  function html(content) {
    var open = false; try { open = sessionStorage.getItem("fp-carte") === "1"; } catch (e) {}
    var c = cover();
    return '<div class="mm-zone"><div class="mm' + (open ? " open instant" : "") + '" id="mm">' +
      '<div class="mm-center"><div class="mm-in">' + content + "</div></div>" +
      '<button type="button" class="mm-door mm-l" aria-label="Déplier le parchemin"><span class="mm-f"><span class="mm-art">' + c + '</span></span><span class="mm-b">' + inside("l") + "</span></button>" +
      '<button type="button" class="mm-door mm-r" aria-label="Déplier le parchemin" tabindex="-1"><span class="mm-f"><span class="mm-art">' + c + '</span></span><span class="mm-b">' + inside("r") + "</span></button>" +
      "</div></div>";
  }
  function bind(root, onOpen) {
    var mm = root.querySelector("#mm"); if (!mm) return;
    function openIt() {
      if (mm.classList.contains("open")) return;
      mm.classList.add("open");
      try { sessionStorage.setItem("fp-carte", "1"); } catch (e) {}
      setTimeout(function () { if (onOpen) onOpen(); }, mm.classList.contains("instant") ? 0 : 1300);
    }
    mm.querySelectorAll(".mm-door").forEach(function (d) { d.addEventListener("click", openIt); });
    if (mm.classList.contains("open") && onOpen) onOpen();
  }
  window.FPCarte = { html: html, bind: bind };
})();
