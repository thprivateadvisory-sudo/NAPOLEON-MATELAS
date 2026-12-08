/* ==========================================================
   NAPOLÉON — scripts du site
   Prix, modèles et tailles : modifiez MODELS et SIZES ci-dessous.
   ========================================================== */
(function () {
  'use strict';
  document.documentElement.classList.add('js');

  /* ---------- DONNÉES ---------- */
  var MODELS = [
    {
      id: 'consul', name: 'Le Consul', feel: 'Ferme', height: 26, img: 'assets/img/modele-consul.jpg',
      desc: 'Ressorts ensachés, latex naturel, laine mérinos. La porte d’entrée de la maison, déjà au-dessus du reste.',
      specs: ['26 cm', '5 couches', 'Coutil damassé'],
      layers: [['Coutil damassé', '2 cm'], ['Laine mérinos', '3 cm'], ['Latex naturel', '5 cm'], ['Ressorts ensachés', '14 cm'], ['Face de retournement', '2 cm']],
      p: [690, 790, 990, 1190]
    },
    {
      id: 'austerlitz', name: 'L’Austerlitz', feel: 'Équilibré', height: 30, img: 'assets/img/modele-austerlitz.jpg',
      tag: 'Le plus choisi',
      desc: 'Ajoute une couche de crin de cheval et un coutil capitonné à la main. Le juste milieu, et notre modèle le plus choisi.',
      specs: ['30 cm', '6 couches', 'Crin de cheval'],
      layers: [['Coutil capitonné main', '2,5 cm'], ['Laine mérinos', '3 cm'], ['Crin de cheval', '4 cm'], ['Latex naturel', '4,5 cm'], ['Ressorts ensachés', '14 cm'], ['Face de retournement', '2 cm']],
      p: [1090, 1290, 1590, 1890]
    },
    {
      id: 'empereur', name: 'L’Empereur', feel: 'Enveloppant', height: 34, img: 'assets/img/chambre-nuit.jpg',
      tag: 'Pièce numérotée',
      desc: 'Double crin, soie et laine, ressorts sept zones. Notre pièce maîtresse, numérotée et accompagnée de son certificat.',
      specs: ['34 cm', '7 couches', 'Double crin'],
      layers: [['Coutil soie et laine', '2,5 cm'], ['Laine mérinos', '3 cm'], ['Crin de cheval', '4 cm'], ['Latex naturel', '4,5 cm'], ['Second lit de crin', '3,5 cm'], ['Ressorts 7 zones', '14 cm'], ['Face de retournement', '2,5 cm']],
      p: [1990, 2490, 2990, 3490]
    }
  ];

  var SIZES = [
    { label: '90 × 190', note: 'Une personne' },
    { label: '140 × 190', note: 'Deux personnes' },
    { label: '160 × 200', note: 'Grand lit' },
    { label: '180 × 200', note: 'Très grand lit' },
    { label: 'Sur mesure', note: 'Sur devis', custom: true }
  ];

  /* ---------- OUTILS ---------- */
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  function fmt(n) { return n.toLocaleString('fr-FR') + ' €'; }

  /* ==========================================================
     CARTES DES MATELAS
     ========================================================== */
  var range = $('[data-range]');
  range.innerHTML = MODELS.map(function (m, i) {
    return '<article class="card" data-reveal>' +
      '<div class="card__img"><img src="' + m.img + '" alt="' + m.name + ' dans une chambre" loading="lazy">' +
      (m.tag ? '<span class="card__tag">' + m.tag + '</span>' : '') + '</div>' +
      '<div class="card__body"><p class="card__feel">' + m.feel + '</p><h3>' + m.name + '</h3>' +
      '<p class="card__desc">' + m.desc + '</p>' +
      '<ul class="card__specs">' + m.specs.map(function (s) { return '<li>' + s + '</li>'; }).join('') + '</ul>' +
      '<div class="card__foot"><p class="card__price">À partir de<strong>' + fmt(m.p[0]) + '</strong></p>' +
      '<a class="card__go" href="#composer" data-pick="' + i + '">Choisir ma taille</a></div></div></article>';
  }).join('');

  /* ==========================================================
     CONFIGURATEUR
     ========================================================== */
  var cfg = { m: 1, s: 2 };
  var img = $('[data-cfg-img]');

  function renderConfig(swap) {
    var m = MODELS[cfg.m], size = SIZES[cfg.s];
    $('[data-cfg-models]').innerHTML = MODELS.map(function (x, i) {
      return '<button type="button" class="opt" role="radio" aria-checked="' + (i === cfg.m) + '" data-i="' + i + '">' +
        '<span><span class="opt__name">' + x.name + '</span><span class="opt__meta">' + x.feel + ' · ' + x.height + '&nbsp;cm</span></span>' +
        '<span class="opt__price">' + (size.custom ? 'Sur devis' : fmt(x.p[cfg.s])) + '</span></button>';
    }).join('');
    $('[data-cfg-sizes]').innerHTML = SIZES.map(function (x, i) {
      return '<button type="button" class="opt" role="radio" aria-checked="' + (i === cfg.s) + '" data-i="' + i + '">' +
        '<strong>' + x.label + '</strong><small>' + x.note + '</small></button>';
    }).join('');
    $$('[data-cfg-models] .opt').forEach(function (b) { b.onclick = function () { cfg.m = +b.dataset.i; renderConfig(true); }; });
    $$('[data-cfg-sizes] .opt').forEach(function (b) { b.onclick = function () { cfg.s = +b.dataset.i; renderConfig(false); }; });

    if (swap && img.getAttribute('src') !== m.img) {
      img.classList.add('is-swap');
      setTimeout(function () { img.src = m.img; img.classList.remove('is-swap'); }, 250);
    } else img.src = m.img;
    img.alt = m.name;
    $('[data-cfg-name]').textContent = m.name;
    $('[data-cfg-layers]').innerHTML = m.layers.map(function (l) { return '<li>' + l[0] + '<span>' + l[1] + '</span></li>'; }).join('');

    $('[data-cfg-label]').innerHTML = m.name + ' · ' + (size.custom ? 'sur mesure' : size.label + '&nbsp;cm');
    var btn = $('[data-add]');
    if (size.custom) {
      $('[data-cfg-price]').textContent = 'Sur devis';
      $('[data-cfg-sub]').textContent = 'Un conseiller établit votre devis sous 24 h.';
      btn.textContent = 'Demander un devis';
    } else {
      var price = m.p[cfg.s];
      $('[data-cfg-price]').textContent = fmt(price);
      $('[data-cfg-sub]').textContent = 'ou 10 × ' + fmt(Math.round(price / 10)) + ' sans frais';
      btn.textContent = 'Ajouter au panier';
    }
  }
  renderConfig(false);

  $$('[data-pick]').forEach(function (a) {
    a.addEventListener('click', function () { cfg.m = +a.dataset.pick; renderConfig(true); });
  });

  /* ==========================================================
     PANIER
     ========================================================== */
  var KEY = 'napoleon-panier';
  var cart = [];
  try { cart = JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { cart = []; }
  cart = cart.filter(function (it) { return MODELS[it.m] && SIZES[it.s] && !SIZES[it.s].custom && it.q > 0; });

  var cartEl = $('[data-cart]'), veil = $('[data-veil]'), toastEl = $('[data-toast]'), toastT, lastFocus;
  function save() { try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch (e) {} }
  function total() { return cart.reduce(function (t, it) { return t + MODELS[it.m].p[it.s] * it.q; }, 0); }

  function renderCart() {
    $('[data-cart-count]').textContent = cart.reduce(function (t, it) { return t + it.q; }, 0);
    var body = $('[data-cart-body]');
    $('[data-cart-foot]').hidden = !cart.length;
    if (!cart.length) {
      body.innerHTML = '<div class="cart__empty"><p>Votre panier est vide.</p><a href="#matelas" data-close-cart>Voir les matelas</a></div>';
    } else {
      body.innerHTML = cart.map(function (it, i) {
        var m = MODELS[it.m];
        return '<div class="line"><img src="' + m.img + '" alt="">' +
          '<div><div class="line__name">' + m.name + '</div><div class="line__meta">' + SIZES[it.s].label + '&nbsp;cm · ' + m.feel + '</div>' +
          '<div class="line__qty"><button type="button" data-q="-1" data-i="' + i + '" aria-label="Retirer un">−</button><span>' + it.q +
          '</span><button type="button" data-q="1" data-i="' + i + '" aria-label="Ajouter un">+</button></div></div>' +
          '<div class="line__right"><div class="line__price">' + fmt(m.p[it.s] * it.q) + '</div>' +
          '<button type="button" class="line__rm" data-rm="' + i + '">Retirer</button></div></div>';
      }).join('');
      $('[data-cart-total]').textContent = fmt(total());
      $('[data-cart-sub]').textContent = 'ou 10 × ' + fmt(Math.round(total() / 10)) + ' sans frais';
    }
    $$('[data-q]', body).forEach(function (b) {
      b.onclick = function () {
        var i = +b.dataset.i; cart[i].q += +b.dataset.q;
        if (cart[i].q < 1) cart.splice(i, 1);
        save(); renderCart();
      };
    });
    $$('[data-rm]', body).forEach(function (b) { b.onclick = function () { cart.splice(+b.dataset.rm, 1); save(); renderCart(); }; });
    $$('[data-close-cart]', body).forEach(function (b) { b.addEventListener('click', closeCart); });
  }

  function openCart() {
    lastFocus = document.activeElement;
    toastEl.classList.remove('is-on');
    veil.hidden = false;
    requestAnimationFrame(function () { veil.classList.add('is-on'); cartEl.classList.add('is-open'); });
    cartEl.setAttribute('aria-hidden', 'false');
    document.body.classList.add('cart-open');
    setTimeout(function () { $('.cart__close').focus(); }, 60);
  }
  function closeCart() {
    veil.classList.remove('is-on'); cartEl.classList.remove('is-open');
    cartEl.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('cart-open');
    setTimeout(function () { veil.hidden = true; }, 400);
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }
  $$('[data-open-cart]').forEach(function (b) { b.addEventListener('click', openCart); });
  $$('[data-close-cart]').forEach(function (b) { b.addEventListener('click', closeCart); });
  veil.addEventListener('click', closeCart);

  function toast(html) {
    toastEl.innerHTML = html;
    toastEl.classList.add('is-on');
    var b = $('button', toastEl);
    if (b) b.onclick = openCart;
    clearTimeout(toastT);
    toastT = setTimeout(function () { toastEl.classList.remove('is-on'); }, 4000);
  }

  $('[data-add]').addEventListener('click', function () {
    var m = MODELS[cfg.m], size = SIZES[cfg.s];
    if (size.custom) {
      prefill('Devis sur mesure pour ' + m.name + '. Dimensions souhaitées : ');
      goToForm();
      return;
    }
    var found = cart.filter(function (it) { return it.m === cfg.m && it.s === cfg.s; })[0];
    if (found) found.q++; else cart.push({ m: cfg.m, s: cfg.s, q: 1 });
    save(); renderCart();
    var bag = $('.bag'); bag.classList.add('is-bump'); setTimeout(function () { bag.classList.remove('is-bump'); }, 900);
    toast('<span>' + m.name + ', ' + size.label + ' ajouté au panier</span><button type="button">Voir</button>');
  });

  $('[data-checkout]').addEventListener('click', function () {
    prefill('Je souhaite commander :\n' + cart.map(function (it) {
      return '– ' + MODELS[it.m].name + ', ' + SIZES[it.s].label + ' cm × ' + it.q;
    }).join('\n') + '\nTotal : ' + fmt(total()));
    closeCart();
    goToForm();
  });

  function prefill(t) { $('[data-message]').value = t; }
  function goToForm() {
    $('#conseiller').scrollIntoView({ behavior: 'smooth' });
    setTimeout(function () { $('input[name="nom"]').focus({ preventScroll: true }); }, 700);
  }
  renderCart();

  /* ==========================================================
     FORMULAIRES
     ========================================================== */
  var form = $('[data-form]');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var bad = [];
    $$('.field', form).forEach(function (f) { f.classList.remove('is-error'); });
    ['nom', 'tel', 'ville'].forEach(function (n) { if (!form.elements[n].value.trim()) bad.push(form.elements[n]); });
    var tel = form.elements.tel.value.replace(/[\s.\-()]/g, '');
    if (tel && !/^\+?\d{9,15}$/.test(tel)) bad.push(form.elements.tel);
    var mail = form.elements.email.value.trim();
    if (mail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mail)) bad.push(form.elements.email);
    if (bad.length) {
      bad.forEach(function (i) { i.closest('.field').classList.add('is-error'); });
      $('[data-form-err]').textContent = 'Merci de vérifier les champs en rouge.';
      bad[0].focus();
      return;
    }
    $('[data-form-err]').textContent = '';
    // À BRANCHER : envoi réel de la demande (CRM, e-mail, API) avec new FormData(form)
    var first = form.elements.nom.value.trim().split(/\s+/)[0];
    $('[data-done-name]').textContent = first ? ', ' + first : '';
    $('[data-form-inner]').hidden = true;
    $('[data-form-done]').hidden = false;
  });

  var news = $('[data-news]');
  news.addEventListener('submit', function (e) {
    e.preventDefault();
    var i = $('input', news);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(i.value.trim())) { i.focus(); return; }
    news.hidden = true; $('[data-news-ok]').hidden = false;
  });

  /* ==========================================================
     EN-TÊTE, MENU, APPARITIONS
     ========================================================== */
  var head = $('[data-head]');
  function onScroll() { head.classList.toggle('is-scrolled', window.scrollY > 40); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  var burger = $('[data-burger]'), menu = $('[data-menu]');
  function toggleMenu(on) {
    if (typeof on !== 'boolean') on = !document.body.classList.contains('menu-open');
    document.body.classList.toggle('menu-open', on);
    burger.setAttribute('aria-expanded', on);
    burger.setAttribute('aria-label', on ? 'Fermer le menu' : 'Ouvrir le menu');
    menu.setAttribute('aria-hidden', !on);
  }
  burger.addEventListener('click', toggleMenu);
  $$('a', menu).forEach(function (a) { a.addEventListener('click', function () { toggleMenu(false); }); });

  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (cartEl.classList.contains('is-open')) closeCart();
    if (document.body.classList.contains('menu-open')) toggleMenu(false);
  });

  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
    }, { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });
    $$('[data-reveal]').forEach(function (el) { io.observe(el); });
  } else {
    $$('[data-reveal]').forEach(function (el) { el.classList.add('is-in'); });
  }
})();
