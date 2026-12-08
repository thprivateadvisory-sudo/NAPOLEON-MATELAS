/* ==========================================================
   NAPOLÉON — scripts du site
   Les prix et les modèles se modifient dans MODELS / SIZES.
   ========================================================== */
(function () {
  'use strict';
  document.documentElement.classList.add('js');

  /* ---------- DONNÉES ---------- */

  // Couches, de haut en bas. h = épaisseur (cm) par modèle ; absent = 0.
  var LAYERS = [
    { key: 'coutil',   n: 'I',   type: 'quilt',  short: 'Coutil',
      name: 'Coutil damassé soie et laine',
      text: 'Tissé jacquard, capitonné à la main. Frais l’été, doux l’hiver.',
      h: { consul: 2, austerlitz: 2.5, empereur: 2.5 } },
    { key: 'laine',    n: 'II',  type: 'wool',   short: 'Laine',
      name: 'Laine mérinos',
      text: 'Régule la température et évacue l’humidité toute la nuit.',
      h: { consul: 3, austerlitz: 3, empereur: 3 } },
    { key: 'crin',     n: 'III', type: 'hair',   short: 'Crin',
      name: 'Crin de cheval',
      text: 'La matière des lits royaux. Ressort naturel, aération permanente.',
      h: { consul: 0, austerlitz: 4, empereur: 4 } },
    { key: 'latex',    n: 'IV',  type: 'latex',  short: 'Latex',
      name: 'Latex 100 % naturel',
      text: 'Un accueil enveloppant, sans la sensation d’enfoncement de la mousse.',
      h: { consul: 5, austerlitz: 4.5, empereur: 4.5 } },
    { key: 'crin2',    n: 'V',   type: 'hair',   short: 'Second crin',
      name: 'Second lit de crin',
      text: 'Propre à L’Empereur : une double épaisseur de crin pour une tenue qui ne fléchit pas.',
      h: { consul: 0, austerlitz: 0, empereur: 3.5 } },
    { key: 'ressorts', n: 'VI',  type: 'spring', short: 'Ressorts',
      name: 'Ressorts ensachés, 7 zones',
      text: 'Chaque ressort travaille seul : épaules, reins, jambes, chacun son soutien.',
      h: { consul: 14, austerlitz: 14, empereur: 14 } },
    { key: 'dessous',  n: 'VII', type: 'quilt',  short: 'Face d’hiver',
      name: 'Face de retournement',
      text: 'Finie comme le dessus, laine et coutil : le matelas se retourne au fil des saisons.',
      h: { consul: 2, austerlitz: 2, empereur: 2.5 } }
  ];

  var MODELS = [
    { id: 'consul', name: 'Le Consul', short: 'Consul', feel: 'Ferme', height: 26, count: 'Cinq couches',
      desc: 'Ressorts ensachés, latex naturel, laine mérinos. La porte d’entrée de la maison, déjà au-dessus du reste.',
      p: [690, 790, 990, 1190] },
    { id: 'austerlitz', name: 'L’Austerlitz', short: 'Austerlitz', feel: 'Équilibré', height: 30, count: 'Six couches',
      badge: 'Le plus choisi',
      desc: 'Ajoute une couche de crin de cheval et un coutil capitonné main. Le plus choisi.',
      p: [1090, 1290, 1590, 1890] },
    { id: 'empereur', name: 'L’Empereur', short: 'Empereur', feel: 'Enveloppant', height: 34, count: 'Sept couches',
      badge: 'Numéroté',
      desc: 'Double crin, soie et laine, ressorts 7 zones. Notre pièce maîtresse, numérotée.',
      p: [1990, 2490, 2990, 3490] }
  ];

  var SIZES = [
    { label: '90 × 190',  w: 90,  l: 190, note: 'Une personne' },
    { label: '140 × 190', w: 140, l: 190, note: 'Deux personnes' },
    { label: '160 × 200', w: 160, l: 200, note: 'Queen' },
    { label: '180 × 200', w: 180, l: 200, note: 'King' },
    { label: 'Sur mesure', custom: true, note: 'Sur devis' }
  ];

  /* ---------- OUTILS ---------- */
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  function fmt(n) { return n.toLocaleString('fr-FR') + ' €'; }
  function layersOf(id) {
    return LAYERS.filter(function (l) { return l.h[id] > 0; })
      .map(function (l) { return { key: l.key, n: l.n, type: l.type, short: l.short, h: l.h[id] }; });
  }
  var uidN = 0;

  /* ==========================================================
     COUPE ISOMÉTRIQUE DU MATELAS
     ========================================================== */
  var C = 0.8660254;
  function iso(x, y, z) { return [(x - y) * C, (x + y) * 0.5 - z]; }
  function pts(a) { return a.map(function (p) { return p[0].toFixed(1) + ',' + p[1].toFixed(1); }).join(' '); }

  var THEMES = {
    dark:  { top: '#1C2641', front: '#141D33', right: '#0E1628', line: '#D6C29A', pat: 'rgba(214,194,154,.5)',
             hl: 'rgba(214,194,154,.2)', tag: '#9AA0AE', tagN: '#D6C29A', shadow: 'rgba(0,0,0,.55)' },
    light: { top: '#FFFDF8', front: '#EFE7D7', right: '#E2D8C3', line: '#0F1626', pat: 'rgba(15,22,38,.42)',
             hl: 'rgba(168,135,76,.3)', tag: '#5D6375', tagN: '#A8874C', shadow: 'rgba(15,22,38,.16)' }
  };

  var TILES = {
    quilt: {
      top:  [30, 30, '<path d="M0 15L15 0L30 15L15 30Z" fill="none" stroke="$c" stroke-width=".7"/><circle cx="15" cy="15" r="1.5" fill="$c"/><circle cx="0" cy="0" r="1.5" fill="$c"/><circle cx="30" cy="0" r="1.5" fill="$c"/><circle cx="0" cy="30" r="1.5" fill="$c"/><circle cx="30" cy="30" r="1.5" fill="$c"/>'],
      side: [10, 5, '<path d="M2 2.5H7" stroke="$c" stroke-width=".8"/>']
    },
    wool: {
      top:  [14, 7, '<path d="M0 3.5C3.5 .5 3.5 .5 7 3.5S10.5 6.5 14 3.5" fill="none" stroke="$c" stroke-width=".7"/>'],
      side: [14, 6, '<path d="M0 3C3.5 .5 3.5 .5 7 3S10.5 5.5 14 3" fill="none" stroke="$c" stroke-width=".7"/>']
    },
    hair: {
      top:  [18, 12, '<path d="M1 9C4 2 6 11 9 4S14 8 17 2M3 12C6 7 9 11 12 6" fill="none" stroke="$c" stroke-width=".6"/>'],
      side: [16, 9, '<path d="M1 7C3 1 6 9 8 3S12 7 15 1M4 9C6 5 8 8 11 4" fill="none" stroke="$c" stroke-width=".6"/>']
    },
    latex: {
      top:  [10, 10, '<circle cx="5" cy="5" r="1.8" fill="none" stroke="$c" stroke-width=".7"/>'],
      side: [9, 7, '<circle cx="4.5" cy="3.5" r="1.4" fill="none" stroke="$c" stroke-width=".7"/>']
    },
    spring: {
      top:  [18, 18, '<circle cx="9" cy="9" r="6.5" fill="none" stroke="$c" stroke-width=".7"/><circle cx="9" cy="9" r="3" fill="none" stroke="$c" stroke-width=".6"/>'],
      side: [12, 8, '<path d="M3 0L9 2L3 4L9 6L3 8" fill="none" stroke="$c" stroke-width=".7"/>']
    }
  };
  var MATRIX = {
    top: 'matrix(0.866 0.5 -0.866 0.5 0 0)',
    front: 'matrix(0.866 0.5 0 1 0 0)',
    right: 'matrix(-0.866 0.5 0 1 0 0)'
  };

  /**
   * opts : layers, theme, gap (écart vue éclatée), zs (px / cm), tags (bool), L, W
   */
  function stackSVG(opts) {
    var th = THEMES[opts.theme || 'light'];
    var L = opts.L || 300, W = opts.W || 240, zs = opts.zs || 4.4, gap = opts.gap || 0;
    var ls = opts.layers, n = ls.length, uid = 'st' + (++uidN);

    // positions verticales, du bas vers le haut
    var z = 0, pos = [];
    for (var i = n - 1; i >= 0; i--) {
      var zb = z, zt = z + ls[i].h * zs;
      pos[i] = { zb: zb, zt: zt };
      z = zt + gap;
    }
    var zTop = pos[0].zt;

    // motifs
    var defs = '<filter id="' + uid + '-blur" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="12"/></filter>';
    var used = {};
    ls.forEach(function (l) { used[l.type] = 1; });
    Object.keys(used).forEach(function (t) {
      ['top', 'front', 'right'].forEach(function (f) {
        var tile = TILES[t][f === 'top' ? 'top' : 'side'];
        defs += '<pattern id="' + uid + '-' + t + '-' + f + '" patternUnits="userSpaceOnUse" width="' + tile[0] +
          '" height="' + tile[1] + '" patternTransform="' + MATRIX[f] + '">' + tile[2].replace(/\$c/g, th.pat) + '</pattern>';
      });
    });

    // ombre portée
    var sh = [iso(0, 0, 0), iso(L, 0, 0), iso(L, W, 0), iso(0, W, 0)].map(function (p) { return [p[0], p[1] + 16]; });
    var body = '<polygon points="' + pts(sh) + '" fill="' + th.shadow + '" filter="url(#' + uid + '-blur)"/>';

    var layersOut = '', tagsOut = '';
    var tagX = L * C + 34;
    for (var k = n - 1; k >= 0; k--) {
      var l = ls[k], p = pos[k];
      var faces = {
        top:   [iso(0, 0, p.zt), iso(L, 0, p.zt), iso(L, W, p.zt), iso(0, W, p.zt)],
        front: [iso(0, W, p.zt), iso(L, W, p.zt), iso(L, W, p.zb), iso(0, W, p.zb)],
        right: [iso(L, 0, p.zt), iso(L, W, p.zt), iso(L, W, p.zb), iso(L, 0, p.zb)]
      };
      var g = '';
      ['front', 'right', 'top'].forEach(function (f) {
        var P = pts(faces[f]);
        g += '<polygon points="' + P + '" fill="' + th[f] + '"/>';
        g += '<polygon points="' + P + '" fill="url(#' + uid + '-' + l.type + '-' + f + ')"/>';
        g += '<polygon class="hl" points="' + P + '" fill="' + th.hl + '"/>';
        g += '<polygon points="' + P + '" fill="none" stroke="' + th.line + '" stroke-width="1" stroke-linejoin="round" vector-effect="non-scaling-stroke"/>';
      });
      var dz = gap * (n - 1 - k);
      layersOut += '<g class="layer" data-key="' + l.key + '" style="--dz:' + dz + 'px">' + g + '</g>';

      if (opts.tags) {
        var zm = (p.zt + p.zb) / 2;
        var a = iso(L, W * 0.14, zm);
        tagsOut += '<g class="tag" data-key="' + l.key + '">' +
          '<path d="M' + a[0].toFixed(1) + ' ' + a[1].toFixed(1) + 'H' + tagX.toFixed(1) + '" stroke="' + th.tag + '" stroke-width=".8" stroke-dasharray="2 3" vector-effect="non-scaling-stroke"/>' +
          '<circle cx="' + a[0].toFixed(1) + '" cy="' + a[1].toFixed(1) + '" r="2" fill="' + th.tagN + '"/>' +
          '<text x="' + (tagX + 8).toFixed(1) + '" y="' + (a[1] + 4).toFixed(1) + '" font-family="Bodoni Moda, Georgia, serif" font-size="13" fill="' + th.tagN + '">' + l.n +
          '<tspan dx="8" font-family="Jost, sans-serif" font-size="9.5" letter-spacing="2" fill="' + th.tag + '">' + l.short.toUpperCase() + '</tspan></text></g>';
      }
    }

    var pad = 18;
    var minX = -W * C - pad, maxX = L * C + (opts.tags ? 150 : 0) + pad;
    var minY = -zTop - pad, maxY = (L + W) * 0.5 + 40;
    return '<svg viewBox="' + [minX, minY, maxX - minX, maxY - minY].map(function (v) { return v.toFixed(1); }).join(' ') +
      '" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true"><defs>' + defs + '</defs>' + body + layersOut + tagsOut + '</svg>';
  }

  // cache d'illustrations compactes par modèle
  var thumbs = {};
  function thumb(id) {
    if (!thumbs[id]) thumbs[id] = stackSVG({ layers: layersOf(id), theme: 'light', zs: 4.4 });
    return thumbs[id];
  }

  /* ==========================================================
     HÉRO
     ========================================================== */
  var heroStack = $('[data-stack="hero"]');
  if (heroStack) {
    heroStack.innerHTML = stackSVG({ layers: layersOf('empereur'), theme: 'dark', gap: 24, tags: true });
  }
  window.addEventListener('load', function () {
    document.body.classList.add('is-loaded');
    setTimeout(function () { if (heroStack) heroStack.classList.remove('is-compact'); }, 450);
  });
  // au cas où « load » tarde (polices)
  setTimeout(function () {
    document.body.classList.add('is-loaded');
    if (heroStack) heroStack.classList.remove('is-compact');
  }, 2200);

  /* ==========================================================
     COLLECTION
     ========================================================== */
  var modelsWrap = $('[data-models]');
  if (modelsWrap) {
    modelsWrap.innerHTML = MODELS.map(function (m, i) {
      return '<article class="model" data-reveal>' +
        (m.badge ? '<span class="model__badge">' + m.badge + '</span>' : '') +
        '<div class="model__top"><span class="model__num">' + ['I', 'II', 'III'][i] + '</span><span>' + m.feel + ' · ' + m.height + '&nbsp;cm</span></div>' +
        '<div class="model__art">' + thumb(m.id) + '</div>' +
        '<h3 class="model__name">' + m.name + '</h3>' +
        '<p class="model__desc">' + m.desc + '</p>' +
        '<div class="model__foot"><p class="model__price" style="margin:0">' + m.count + ', dès<strong>' + fmt(m.p[0]) + '</strong></p>' +
        '<a class="model__go" href="#configurer" data-pick="' + i + '">Composer</a></div>' +
        '</article>';
    }).join('');
  }
  $$('[data-from]').forEach(function (el) {
    var m = MODELS.filter(function (x) { return x.id === el.getAttribute('data-from'); })[0];
    if (m) el.textContent = fmt(m.p[0]);
  });
  $$('[data-p160]').forEach(function (el) { el.textContent = fmt(MODELS[+el.getAttribute('data-p160')].p[2]); });

  /* ==========================================================
     ANATOMIE
     ========================================================== */
  var anat = { model: 2, active: null, pinned: null };
  var anatStack = $('[data-stack="anatomy"]');
  var anatSeg = $('[data-anat-models]');
  var anatList = $('[data-layers]');

  function renderAnatomy(animate) {
    if (!anatStack) return;
    var id = MODELS[anat.model].id;
    anatStack.innerHTML = stackSVG({ layers: layersOf(id), theme: 'light', gap: 22, tags: true });
    if (animate) {
      anatStack.classList.add('is-compact');
      requestAnimationFrame(function () { requestAnimationFrame(function () { anatStack.classList.remove('is-compact'); }); });
    }
    $$('.layer', anatStack).forEach(function (g) {
      g.addEventListener('mouseenter', function () { focusLayer(g.getAttribute('data-key')); });
      g.addEventListener('click', function () { pinLayer(g.getAttribute('data-key')); });
    });
    anatSeg.innerHTML = MODELS.map(function (m, i) {
      return '<button type="button" role="radio" aria-checked="' + (i === anat.model) + '" data-i="' + i + '">' + m.short + '</button>';
    }).join('');
    $$('button', anatSeg).forEach(function (b) {
      b.addEventListener('click', function () { anat.model = +b.getAttribute('data-i'); renderAnatomy(true); });
    });
    anatList.innerHTML = LAYERS.map(function (l) {
      var h = l.h[id];
      var ins = MODELS.map(function (m) { return '<span class="' + (l.h[m.id] ? 'on' : '') + '">' + m.short + '</span>'; }).join('');
      return '<li class="layer-item' + (h ? '' : ' is-absent') + '" data-key="' + l.key + '">' +
        '<button type="button" aria-expanded="false"><span class="layer-item__n">' + l.n + '</span>' +
        '<span class="layer-item__name">' + l.name + '</span>' +
        '<span class="layer-item__h">' + (h ? String(h).replace('.', ',') + '&nbsp;cm' : '—') + '</span></button>' +
        '<div class="layer-item__more"><div><p>' + l.text + '</p><div class="layer-item__in">' + ins + '</div></div></div></li>';
    }).join('');
    $$('.layer-item', anatList).forEach(function (li) {
      var key = li.getAttribute('data-key');
      li.addEventListener('mouseenter', function () { focusLayer(key); });
      $('button', li).addEventListener('click', function () { pinLayer(key); });
    });
    if (anat.pinned && !LAYERS.filter(function (l) { return l.key === anat.pinned; })[0].h[id]) anat.pinned = null;
    focusLayer(anat.pinned);
  }
  function focusLayer(key) {
    anat.active = key;
    anatStack.classList.toggle('is-focus', !!key);
    $$('.layer, .tag', anatStack).forEach(function (g) { g.classList.toggle('is-active', g.getAttribute('data-key') === key); });
    $$('.layer-item', anatList).forEach(function (li) {
      var on = li.getAttribute('data-key') === key;
      li.classList.toggle('is-active', on);
      $('button', li).setAttribute('aria-expanded', on);
    });
  }
  function pinLayer(key) {
    anat.pinned = anat.pinned === key ? null : key;
    focusLayer(anat.pinned);
  }
  if (anatStack) {
    renderAnatomy(false);
    anatStack.addEventListener('mouseleave', function () { focusLayer(anat.pinned); });
    anatList.addEventListener('mouseleave', function () { focusLayer(anat.pinned); });
    // la coupe s'ouvre quand elle entre à l'écran
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (es, ob) {
        es.forEach(function (e) { if (e.isIntersecting) { anatStack.classList.remove('is-compact'); ob.disconnect(); } });
      }, { threshold: 0.35 }).observe(anatStack);
    } else anatStack.classList.remove('is-compact');
  }

  /* ==========================================================
     CONFIGURATEUR
     ========================================================== */
  var cfg = { m: 2, s: 2 };
  var choiceWrap = $('[data-choice-models]'), sizeWrap = $('[data-choice-sizes]');
  var planWrap = $('[data-plan]'), cfgStack = $('[data-stack="config"]');

  function planSVG(size) {
    var VBW = 420, VBH = 300, k = 1.2;
    var custom = !!size.custom;
    var Lc = custom ? 200 : size.l, Wc = custom ? 160 : size.w;
    var bw = Lc * k, bh = Wc * k;
    var x = (VBW - bw) / 2 - 10, y = (VBH - bh) / 2 - 12;
    var ink = '#0F1626', brass = '#A8874C', mist = '#9AA0AE';
    var dash = custom ? ' stroke-dasharray="5 5"' : '';
    var s = '<svg viewBox="0 0 ' + VBW + ' ' + VBH + '" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Plan du matelas, ' + size.label + '">';
    s += '<defs><pattern id="tuft" patternUnits="userSpaceOnUse" width="24" height="24"><circle cx="12" cy="12" r="1.2" fill="' + brass + '" fill-opacity=".55"/></pattern></defs>';
    s += '<rect class="bed" x="' + x + '" y="' + y + '" width="' + bw + '" height="' + bh + '" fill="#FFFDF8" stroke="' + ink + '"' + dash + '/>';
    s += '<rect x="' + (x + 6) + '" y="' + (y + 6) + '" width="' + (bw - 12) + '" height="' + (bh - 12) + '" fill="url(#tuft)" stroke="' + brass + '" stroke-opacity=".5" stroke-width=".7"' + dash + '/>';
    // oreillers (tête à gauche)
    var pillows = custom ? 0 : (Wc >= 140 ? 2 : 1);
    var ph = (bh - 24 - (pillows - 1) * 8) / Math.max(pillows, 1);
    for (var i = 0; i < pillows; i++) {
      s += '<rect x="' + (x + 14) + '" y="' + (y + 12 + i * (ph + 8)) + '" width="34" height="' + ph + '" rx="8" fill="#F4EFE5" stroke="' + ink + '" stroke-width=".8"/>';
    }
    // cotes
    var yb = y + bh + 26, xr = x + bw + 26;
    s += '<g stroke="' + mist + '" stroke-width=".8">' +
      '<path d="M' + x + ' ' + (y + bh + 8) + 'V' + (yb + 6) + 'M' + (x + bw) + ' ' + (y + bh + 8) + 'V' + (yb + 6) + '"/>' +
      '<path d="M' + x + ' ' + yb + 'H' + (x + bw) + '"/>' +
      '<path d="M' + (x + bw + 8) + ' ' + y + 'H' + (xr + 6) + 'M' + (x + bw + 8) + ' ' + (y + bh) + 'H' + (xr + 6) + '"/>' +
      '<path d="M' + xr + ' ' + y + 'V' + (y + bh) + '"/>' +
      '<path d="M' + (x - 3) + ' ' + (yb + 3) + 'L' + (x + 3) + ' ' + (yb - 3) + 'M' + (x + bw - 3) + ' ' + (yb + 3) + 'L' + (x + bw + 3) + ' ' + (yb - 3) + '"/>' +
      '<path d="M' + (xr - 3) + ' ' + (y + 3) + 'L' + (xr + 3) + ' ' + (y - 3) + 'M' + (xr - 3) + ' ' + (y + bh + 3) + 'L' + (xr + 3) + ' ' + (y + bh - 3) + '"/></g>';
    var tl = custom ? 'longueur libre' : Lc + ' cm', tw = custom ? 'largeur libre' : Wc + ' cm';
    s += '<text x="' + (x + bw / 2) + '" y="' + (yb + 18) + '" text-anchor="middle" font-family="Jost, sans-serif" font-size="11" letter-spacing="2" fill="' + ink + '">' + tl.toUpperCase() + '</text>';
    s += '<text transform="translate(' + (xr + 18) + ' ' + (y + bh / 2) + ') rotate(90)" text-anchor="middle" font-family="Jost, sans-serif" font-size="11" letter-spacing="2" fill="' + ink + '">' + tw.toUpperCase() + '</text>';
    s += '</svg>';
    return s;
  }

  function renderConfig() {
    if (!choiceWrap) return;
    var m = MODELS[cfg.m], size = SIZES[cfg.s];
    choiceWrap.innerHTML = MODELS.map(function (x, i) {
      return '<button type="button" class="choice" role="radio" aria-checked="' + (i === cfg.m) + '" data-i="' + i + '">' +
        '<span class="choice__dot"></span><span><span class="choice__name">' + x.name + '</span>' +
        '<span class="choice__meta">' + x.feel + ' · ' + x.height + '&nbsp;cm · ' + x.count + '</span></span>' +
        '<span class="choice__from">' + (size.custom ? 'Sur devis' : fmt(x.p[cfg.s])) + '</span></button>';
    }).join('');
    sizeWrap.innerHTML = SIZES.map(function (x, i) {
      return '<button type="button" class="size" role="radio" aria-checked="' + (i === cfg.s) + '" data-i="' + i + '">' +
        x.label + '<small>' + x.note + '</small></button>';
    }).join('');
    $$('.choice', choiceWrap).forEach(function (b) { b.onclick = function () { cfg.m = +b.getAttribute('data-i'); renderConfig(); }; });
    $$('.size', sizeWrap).forEach(function (b) { b.onclick = function () { cfg.s = +b.getAttribute('data-i'); renderConfig(); }; });

    planWrap.innerHTML = planSVG(size);
    cfgStack.innerHTML = thumb(m.id);

    $('[data-sum-label]').innerHTML = m.name + '<br>' + (size.custom ? 'Dimensions sur mesure' : size.label + '&nbsp;cm');
    var addBtn = $('[data-add] span');
    if (size.custom) {
      $('[data-sum-price]').textContent = 'Sur devis';
      $('[data-sum-sub]').textContent = 'Un conseiller établit votre devis sous 24 h';
      addBtn.textContent = 'Demander un devis';
    } else {
      var price = m.p[cfg.s];
      $('[data-sum-price]').textContent = fmt(price);
      $('[data-sum-sub]').textContent = 'ou 10 × ' + fmt(Math.round(price / 10)) + ' sans frais';
      addBtn.textContent = 'Ajouter au panier';
    }
  }
  renderConfig();

  $$('[data-pick]').forEach(function (a) {
    a.addEventListener('click', function () { cfg.m = +a.getAttribute('data-pick'); renderConfig(); });
  });

  /* ==========================================================
     PANIER
     ========================================================== */
  var KEY = 'napoleon-panier';
  var cart = [];
  try { cart = JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { cart = []; }
  cart = cart.filter(function (it) { return MODELS[it.m] && SIZES[it.s] && !SIZES[it.s].custom; });

  var cartEl = $('[data-cart]'), veil = $('[data-veil]');
  function save() { try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch (e) {} }
  function total() { return cart.reduce(function (t, it) { return t + MODELS[it.m].p[it.s] * it.q; }, 0); }
  function count() { return cart.reduce(function (t, it) { return t + it.q; }, 0); }

  function renderCart() {
    $('[data-cart-count]').textContent = count();
    var body = $('[data-cart-body]'), foot = $('[data-cart-foot]');
    if (!cart.length) {
      body.innerHTML = '<div class="cart__empty"><p>Votre panier est vide.</p><a class="link-arrow" href="#collection" data-close-cart>Découvrir la collection</a></div>';
      foot.hidden = true;
    } else {
      foot.hidden = false;
      body.innerHTML = cart.map(function (it, i) {
        var m = MODELS[it.m];
        return '<div class="cart-line"><div class="cart-line__art">' + thumb(m.id) + '</div>' +
          '<div><div class="cart-line__name">' + m.name + '</div><div class="cart-line__meta">' + SIZES[it.s].label + '&nbsp;cm · ' + m.feel + '</div>' +
          '<div class="cart-line__qty"><button type="button" data-q="-1" data-i="' + i + '" aria-label="Retirer un">−</button><span>' + it.q +
          '</span><button type="button" data-q="1" data-i="' + i + '" aria-label="Ajouter un">+</button></div></div>' +
          '<div class="cart-line__right"><div class="cart-line__price">' + fmt(m.p[it.s] * it.q) + '</div>' +
          '<button type="button" class="cart-line__rm" data-rm="' + i + '">Retirer</button></div></div>';
      }).join('');
      $('[data-cart-total]').textContent = fmt(total());
      $('[data-cart-sub]').textContent = 'ou 10 × ' + fmt(Math.round(total() / 10)) + ' sans frais · livraison offerte';
    }
    $$('[data-q]', body).forEach(function (b) {
      b.onclick = function () {
        var it = cart[+b.getAttribute('data-i')];
        it.q += +b.getAttribute('data-q');
        if (it.q < 1) cart.splice(+b.getAttribute('data-i'), 1);
        save(); renderCart();
      };
    });
    $$('[data-rm]', body).forEach(function (b) {
      b.onclick = function () { cart.splice(+b.getAttribute('data-rm'), 1); save(); renderCart(); };
    });
    $$('[data-close-cart]', body).forEach(function (b) { b.addEventListener('click', closeCart); });
  }

  var lastFocus = null;
  function openCart() {
    lastFocus = document.activeElement;
    if (toastEl) toastEl.classList.remove('is-on');
    veil.hidden = false;
    requestAnimationFrame(function () { veil.classList.add('is-on'); cartEl.classList.add('is-open'); });
    cartEl.setAttribute('aria-hidden', 'false');
    document.body.classList.add('cart-open');
    setTimeout(function () { $('.cart__close').focus(); }, 50);
  }
  function closeCart() {
    veil.classList.remove('is-on'); cartEl.classList.remove('is-open');
    cartEl.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('cart-open');
    setTimeout(function () { veil.hidden = true; }, 500);
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  $$('[data-open-cart]').forEach(function (b) { b.addEventListener('click', openCart); });
  $$('[data-close-cart]').forEach(function (b) { b.addEventListener('click', closeCart); });
  veil.addEventListener('click', closeCart);
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { if (cartEl.classList.contains('is-open')) closeCart(); if (document.body.classList.contains('menu-open')) toggleMenu(false); }
  });

  var toastEl = $('[data-toast]'), toastT;
  function toast(html) {
    toastEl.innerHTML = html;
    toastEl.classList.add('is-on');
    var b = $('button', toastEl);
    if (b) b.onclick = function () { toastEl.classList.remove('is-on'); openCart(); };
    clearTimeout(toastT);
    toastT = setTimeout(function () { toastEl.classList.remove('is-on'); }, 4200);
  }

  $('[data-add]').addEventListener('click', function () {
    var size = SIZES[cfg.s], m = MODELS[cfg.m];
    if (size.custom) {
      prefill('Devis sur mesure : ' + m.name + '. Dimensions souhaitées : ');
      goTo('#conseiller');
      return;
    }
    var found = cart.filter(function (it) { return it.m === cfg.m && it.s === cfg.s; })[0];
    if (found) found.q++; else cart.push({ m: cfg.m, s: cfg.s, q: 1 });
    save(); renderCart();
    var bag = $('.bag'); bag.classList.add('is-bump'); setTimeout(function () { bag.classList.remove('is-bump'); }, 900);
    toast('<span>' + m.name + ' · ' + size.label + ' ajouté</span><button type="button">Voir le panier</button>');
  });

  $('[data-checkout]').addEventListener('click', function () {
    var lines = cart.map(function (it) { return '— ' + MODELS[it.m].name + ', ' + SIZES[it.s].label + ' cm × ' + it.q; });
    prefill('Je souhaite valider ma commande :\n' + lines.join('\n') + '\nTotal : ' + fmt(total()));
    closeCart();
    goTo('#conseiller');
  });

  function prefill(txt) { var t = $('[data-message]'); if (t) t.value = txt; }
  function goTo(sel) {
    var el = $(sel); if (!el) return;
    el.scrollIntoView({ behavior: 'smooth' });
    setTimeout(function () { var f = $('input[name="nom"]'); if (f) f.focus({ preventScroll: true }); }, 700);
  }
  renderCart();

  /* ==========================================================
     FORMULAIRES
     ========================================================== */
  var form = $('[data-form]');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var err = $('[data-form-err]'), bad = [];
      $$('.field', form).forEach(function (f) { f.classList.remove('is-error'); });
      ['nom', 'tel', 'ville'].forEach(function (n) {
        var i = form.elements[n];
        if (!i.value.trim()) bad.push(i);
      });
      var tel = form.elements.tel.value.replace(/[\s.\-()]/g, '');
      if (tel && !/^\+?\d{9,15}$/.test(tel)) bad.push(form.elements.tel);
      var mail = form.elements.email.value.trim();
      if (mail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mail)) bad.push(form.elements.email);
      if (bad.length) {
        bad.forEach(function (i) { i.closest('.field').classList.add('is-error'); });
        err.textContent = 'Merci de vérifier les champs indiqués.';
        bad[0].focus();
        return;
      }
      err.textContent = '';
      // Brancher ici l'envoi réel (CRM, API, e-mail). Données : new FormData(form)
      var first = form.elements.nom.value.trim().split(/\s+/)[0];
      $('[data-done-name]').textContent = first ? ', ' + first : '';
      $('[data-form-inner]').hidden = true;
      $('[data-form-done]').hidden = false;
    });
  }

  var news = $('[data-news]');
  if (news) {
    news.addEventListener('submit', function (e) {
      e.preventDefault();
      var i = $('input', news);
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(i.value.trim())) { i.focus(); return; }
      news.hidden = true; $('[data-news-ok]').hidden = false;
    });
  }

  /* ==========================================================
     EN-TÊTE, MENU, APPARITIONS
     ========================================================== */
  var head = $('[data-head]');
  function onScroll() { head.classList.toggle('is-solid', window.scrollY > 24); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  var burger = $('[data-burger]'), menu = $('[data-menu]');
  function toggleMenu(force) {
    var on = typeof force === 'boolean' ? force : !document.body.classList.contains('menu-open');
    document.body.classList.toggle('menu-open', on);
    burger.setAttribute('aria-expanded', on);
    burger.setAttribute('aria-label', on ? 'Fermer le menu' : 'Ouvrir le menu');
    menu.setAttribute('aria-hidden', !on);
  }
  burger.addEventListener('click', function () { toggleMenu(); });
  $$('a', menu).forEach(function (a) { a.addEventListener('click', function () { toggleMenu(false); }); });

  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
    $$('[data-reveal]').forEach(function (el) { io.observe(el); });
  } else {
    $$('[data-reveal]').forEach(function (el) { el.classList.add('is-in'); });
  }
})();
