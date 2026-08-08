/* ------------------------------------------------------------------
   app.js — renders the link rows from data.js, wires the headshot
   dialog, and reports outbound clicks to GA4.
   No dependencies. No build step.
   ------------------------------------------------------------------ */
(function () {
  'use strict';

  /* --- utm ---------------------------------------------------------
     Append utm_source only for hosts Andy owns. Everything else is
     left byte-for-byte alone, including trailing slashes. */
  function withUtm(url, optOut) {
    if (optOut === false) return url;
    var u;
    try {
      u = new URL(url);
    } catch (e) {
      return url;
    }
    var host = u.hostname.toLowerCase();
    var owned = OWNED_HOSTS.some(function (h) {
      return host === h || host.endsWith('.' + h);
    });
    if (!owned || u.searchParams.has('utm_source')) return url;
    u.searchParams.set('utm_source', UTM_SOURCE);
    return u.toString();
  }

  /* --- render ------------------------------------------------------ */
  function svgIcon(name) {
    var svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', name === 'arrow' ? 'row__arrow' : 'row__icon');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('focusable', 'false');
    var use = document.createElementNS('http://www.w3.org/2000/svg', 'use');
    use.setAttribute('href', '#i-' + name);
    svg.appendChild(use);
    return svg;
  }

  function buildRow(link, index) {
    var href = withUtm(link.url, link.utm);

    var a = document.createElement('a');
    a.className = 'row';
    a.href = href;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    a.setAttribute('aria-label', link.label + ' (opens in a new tab)');

    var num = document.createElement('span');
    num.className = 'row__num';
    num.setAttribute('aria-hidden', 'true');
    num.textContent = String(index).padStart(2, '0');

    var main = document.createElement('span');
    main.className = 'row__main';

    var label = document.createElement('span');
    label.className = 'row__label';
    if (link.icon) label.appendChild(svgIcon(link.icon));
    label.appendChild(document.createTextNode(link.label));
    main.appendChild(label);

    if (link.note) {
      var note = document.createElement('span');
      note.className = 'row__note';
      note.textContent = link.note;
      main.appendChild(note);
    }

    // tag + arrow travel together so they stay on the label's line
    // even when the row has a `note` underneath it
    var end = document.createElement('span');
    end.className = 'row__end';

    var tag = document.createElement('span');
    tag.className = 'row__tag';
    tag.setAttribute('aria-hidden', 'true');
    tag.textContent = link.tag || '';

    end.append(tag, svgIcon('arrow'));

    a.append(num, main, end);
    return a;
  }

  function render() {
    var mount = document.getElementById('links');
    if (!mount) return;

    var frag = document.createDocumentFragment();
    var n = 0;

    SECTIONS.forEach(function (section) {
      var links = section.links.filter(function (l) {
        return l.enabled !== false;
      });
      if (!links.length) return;

      var sec = document.createElement('section');
      sec.className = 'section';
      sec.setAttribute('aria-labelledby', 'sec-' + section.id);

      var h2 = document.createElement('h2');
      h2.className = 'section__head';
      h2.id = 'sec-' + section.id;
      var labelEl = document.createElement('span');
      labelEl.className = 'section__label';
      labelEl.textContent = section.label;
      h2.appendChild(labelEl);
      sec.appendChild(h2);

      links.forEach(function (link) {
        sec.appendChild(buildRow(link, ++n));
      });

      frag.appendChild(sec);
    });

    mount.textContent = '';
    mount.appendChild(frag);
  }

  /* --- analytics ---------------------------------------------------
     One delegated listener. Rows all open in a new tab, so navigation
     never races the beacon — no event_callback redirect needed. */
  function trackOutbound() {
    var mount = document.getElementById('links');
    if (!mount) return;
    mount.addEventListener('click', function (e) {
      var a = e.target.closest('a.row');
      if (!a || typeof window.gtag !== 'function') return;
      var label = a.querySelector('.row__label');
      window.gtag('event', 'outbound_click', {
        link_url: a.href,
        link_text: label ? label.textContent.trim() : a.href,
      });
    });
  }

  /* --- headshot dialog --------------------------------------------- */
  function wireDialog() {
    var dialog = document.getElementById('photo-dialog');
    var open = document.getElementById('avatar-button');
    if (!dialog || !open) return;

    if (typeof dialog.showModal !== 'function') return; // leave the link inert

    open.addEventListener('click', function (e) {
      e.preventDefault();
      dialog.showModal();
    });

    dialog.addEventListener('click', function (e) {
      if (e.target === dialog) dialog.close(); // backdrop click
      if (e.target.closest('[data-close]')) dialog.close();
    });
  }

  /* --- go ----------------------------------------------------------- */
  function init() {
    render();
    trackOutbound();
    wireDialog();
    document.body.classList.add('is-ready');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
