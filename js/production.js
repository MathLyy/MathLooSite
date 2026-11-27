// ========================================
// Production : sommaire actif, catalogue de la gamme et carte des implantations
// ========================================
//
// La gamme et le patrimoine viennent de mltc/data/production-engins.js.
//
// La carte reprend le fond de js/coverage-map-data.js (Natural Earth, versé
// dans le dépôt) et la projection Mercator de js/coverage-map.js : aucun
// appel réseau, fonctionne en file://.
(function () {
    'use strict';

    /* ---- Sommaire : lien de la section visible ---- */
    function initBar() {
        const links = Array.from(document.querySelectorAll('.pr-bar-links a'));
        if (!links.length || !('IntersectionObserver' in window)) return;

        const byId = new Map();
        links.forEach(a => {
            const section = document.querySelector(a.getAttribute('href'));
            if (section) byId.set(section.id, a);
        });

        const visible = new Set();
        const observer = new IntersectionObserver(entries => {
            entries.forEach(e => {
                if (e.isIntersecting) visible.add(e.target.id);
                else visible.delete(e.target.id);
            });
            // La première section visible dans l'ordre de la page l'emporte
            let current = null;
            for (const id of byId.keys()) {
                if (visible.has(id)) { current = id; break; }
            }
            links.forEach(a => a.classList.remove('is-active'));
            if (current) byId.get(current).classList.add('is-active');
        }, { rootMargin: '-180px 0px -55% 0px' });

        byId.forEach((a, id) => observer.observe(document.getElementById(id)));
    }

    /* ---- Carte ---- */
    const NS = 'http://www.w3.org/2000/svg';
    const W = 640, H = 520, PAD = 8;

    // Cadrage fixe sur l'Europe de l'Ouest et centrale
    const BOUNDS = { minLon: -7, maxLon: 23, minLat: 38.5, maxLat: 54.5 };

    // Siège : La Seyne-sur-Mer. Site d'assemblage : Pardubice (Tchéquie).
    const HQ    = { lon: 5.88, lat: 43.10 };
    const SITE  = { lon: 15.78, lat: 50.04 };
    const HOMES = ['250', '203'];

    function mercY(lat) {
        const r = lat * Math.PI / 180;
        return Math.log(Math.tan(Math.PI / 4 + r / 2));
    }

    function fitProjection(b) {
        const toR = Math.PI / 180;
        const myMin = mercY(b.minLat), myMax = mercY(b.maxLat);
        const geoW = (b.maxLon - b.minLon) * toR, geoH = myMax - myMin;
        const uw = W - 2 * PAD, uh = H - 2 * PAD;
        const s = Math.max(uw / geoW, uh / geoH);
        const ox = PAD + (uw - geoW * s) / 2, oy = PAD + (uh - geoH * s) / 2;
        return (lon, lat) => [
            (lon - b.minLon) * toR * s + ox,
            (myMax - mercY(lat)) * s + oy
        ];
    }

    function pathD(g, proj) {
        const rings = g.type === 'MultiPolygon' ? g.coordinates.flatMap(p => p) : g.coordinates;
        return rings.map(ring => ring.map((c, i) => {
            const [x, y] = proj(c[0], c[1]);
            return (i ? 'L' : 'M') + x.toFixed(1) + ',' + y.toFixed(1);
        }).join('') + 'Z').join('');
    }

    function el(name, attrs, parent) {
        const node = document.createElementNS(NS, name);
        Object.keys(attrs).forEach(k => node.setAttribute(k, attrs[k]));
        if (parent) parent.appendChild(node);
        return node;
    }

    function label(parent, x, y, text, sub, anchor) {
        const t = el('text', { class: 'pr-map-label', x: x, y: y, 'text-anchor': anchor || 'start' }, parent);
        t.textContent = text;
        if (sub) {
            const s = el('text', { class: 'pr-map-label pr-map-label--sub', x: x, y: y + 16, 'text-anchor': anchor || 'start' }, parent);
            s.textContent = sub;
        }
    }

    function initMap() {
        const svg = document.querySelector('.pr-map-svg');
        const geo = window.COV_GEO;
        if (!svg) return;
        if (!geo || !geo.membres) {
            svg.closest('.pr-map').hidden = true;
            return;
        }

        const proj = fitProjection(BOUNDS);
        svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);

        const land = el('g', { 'aria-hidden': 'true' }, svg);
        (geo.contexte || []).forEach(g => el('path', { class: 'pr-map-land', d: pathD(g, proj) }, land));
        Object.keys(geo.membres).forEach(id => {
            el('path', {
                class: 'pr-map-land' + (HOMES.includes(id) ? ' pr-map-land--home' : ''),
                d: pathD(geo.membres[id], proj)
            }, land);
        });

        const marks = el('g', { 'aria-hidden': 'true' }, svg);
        const [hx, hy] = proj(HQ.lon, HQ.lat);
        const [sx, sy] = proj(SITE.lon, SITE.lat);

        // Liaison courbe entre les deux sites
        const cx = (hx + sx) / 2 - 40, cy = Math.min(hy, sy) - 20;
        el('path', { class: 'pr-map-link', d: `M${hx},${hy} Q${cx},${cy} ${sx},${sy}` }, marks);

        el('rect', { class: 'pr-map-node', x: sx - 6, y: sy - 6, width: 12, height: 12, transform: `rotate(45 ${sx} ${sy})` }, marks);
        el('rect', { class: 'pr-map-node', x: hx - 7, y: hy - 7, width: 14, height: 14 }, marks);

        label(marks, hx + 14, hy + 24, 'La Seyne-sur-Mer', 'Siège · usine principale');
        label(marks, sx + 14, sy - 18, 'Pardubice', "Site d'assemblage");
    }

    /* ---- Gamme : catalogue des engins ---- */
    function txt(tag, cls, text) {
        const node = document.createElement(tag);
        if (cls) node.className = cls;
        if (text != null) node.textContent = text;
        return node;
    }

    // Sprites à taille réelle, tous à la même échelle : jamais redimensionnés.
    function setSprite(img, v, nom) {
        img.alt = nom + ', ' + v.label;
        img.src = v.src;
    }

    function buildVisual(e) {
        const box = txt('div', 'pr-engine-visual');
        const track = txt('div', 'pr-engine-track');
        box.appendChild(track);

        if (!e.visuels || !e.visuels.length) {
            track.classList.add('pr-engine-track--empty');
            track.appendChild(txt('span', 'pr-engine-pending', 'Visuel en préparation'));
            return box;
        }

        const img = document.createElement('img');
        img.loading = 'lazy';
        img.decoding = 'async';
        setSprite(img, e.visuels[0], e.nom);
        track.appendChild(img);

        // Hauteur de la bande : celle de la plus haute version
        Promise.all(e.visuels.map(v => new Promise(res => {
            const probe = new Image();
            probe.onload = () => res(probe.naturalHeight);
            probe.onerror = () => res(0);
            probe.src = v.src;
        }))).then(hs => track.style.setProperty('--sprite-h', Math.max.apply(null, hs) + 'px'));

        if (e.visuels.length > 1) {
            const pick = txt('div', 'pr-variants');
            pick.setAttribute('role', 'group');
            pick.setAttribute('aria-label', 'Versions de ' + e.nom);
            e.visuels.forEach((v, i) => {
                const b = txt('button', null, v.label);
                b.type = 'button';
                b.setAttribute('aria-pressed', i === 0 ? 'true' : 'false');
                b.addEventListener('click', () => {
                    pick.querySelectorAll('button').forEach(o => o.setAttribute('aria-pressed', 'false'));
                    b.setAttribute('aria-pressed', 'true');
                    setSprite(img, v, e.nom);
                });
                pick.appendChild(b);
            });
            box.appendChild(pick);
        }
        return box;
    }

    function buildEngine(e) {
        const card = txt('article', 'pr-engine');

        const head = txt('header', 'pr-engine-head');
        head.appendChild(txt('p', 'pr-engine-kind', e.type + ' · ' + e.annee));
        head.appendChild(txt('h4', 'pr-engine-name', e.nom));
        card.appendChild(head);

        card.appendChild(buildVisual(e));

        const body = txt('div', 'pr-engine-body');
        if (e.description) body.appendChild(txt('p', 'pr-engine-desc', e.description));
        if (e.versions && e.versions.length) {
            const ul = txt('ul', 'pr-engine-versions');
            e.versions.forEach(v => ul.appendChild(txt('li', null, v)));
            body.appendChild(ul);
        }

        const specs = [
            ['Architecture', e.archi],
            [e.configurable ? 'Traction, au choix' : 'Traction', e.traction],
            ['Alimentation', e.alimentation],
            ['Vitesse max.', e.vmax],
            ['Composition', e.compositions]
        ].filter(r => r[1]);
        const dl = txt('dl', 'pr-engine-specs');
        specs.forEach(([k, v]) => {
            const row = txt('div');
            row.appendChild(txt('dt', null, k));
            row.appendChild(txt('dd', null, v));
            dl.appendChild(row);
        });
        body.appendChild(dl);
        card.appendChild(body);
        return card;
    }

    // Gamme actuelle : une entrée par famille, dans l'ordre des métiers
    function renderCurrent(host, g) {
        const nav = txt('nav', 'pr-families');
        nav.setAttribute('aria-label', 'Familles de la gamme');
        host.appendChild(nav);

        g.familles.forEach(f => {
            const engins = g.actuel.filter(e => e.famille === f.id);
            if (!engins.length) return;

            const a = txt('a', null);
            a.href = '#gamme-' + f.id;
            a.appendChild(txt('span', 'pr-families-name', f.nom));
            a.appendChild(txt('span', 'pr-families-count', engins.length + (engins.length > 1 ? ' modèles' : ' modèle')));
            nav.appendChild(a);

            const block = txt('section', 'pr-family');
            block.id = 'gamme-' + f.id;
            block.appendChild(txt('h3', 'pr-family-title', f.nom));
            const grid = txt('div', 'pr-engines');
            engins.forEach(e => grid.appendChild(buildEngine(e)));
            block.appendChild(grid);
            host.appendChild(block);
        });
    }

    // Patrimoine : une section repliable par époque, fermée par défaut
    function renderHeritage(host, g) {
        g.patrimoine.forEach(era => {
            const details = txt('details', 'pr-heritage');
            details.id = 'patrimoine-' + era.id;

            const summary = txt('summary', 'pr-heritage-summary');
            const title = txt('span', 'pr-heritage-title');
            title.appendChild(txt('span', 'pr-heritage-name', era.nom));
            title.appendChild(txt('span', 'pr-heritage-period', era.periode));
            summary.appendChild(title);
            summary.appendChild(txt('span', 'pr-heritage-count', era.engins.length + ' engins'));
            details.appendChild(summary);

            const grid = txt('div', 'pr-engines pr-engines--heritage');
            era.engins.forEach(e => grid.appendChild(buildEngine(e)));
            details.appendChild(grid);
            host.appendChild(details);
        });

        // Un lien vers une époque repliée l'ouvre
        const openFromHash = () => {
            const target = location.hash && document.getElementById(location.hash.slice(1));
            if (target && target.matches('details.pr-heritage')) target.open = true;
        };
        window.addEventListener('hashchange', openFromHash);
        openFromHash();
    }

    function initCatalogue() {
        const g = window.PRODUCTION_GAMME;
        if (!g) return;

        const current = document.querySelector('[data-catalogue]');
        if (current) { current.innerHTML = ''; renderCurrent(current, g); }

        const heritage = document.querySelector('[data-heritage]');
        if (heritage) { heritage.innerHTML = ''; renderHeritage(heritage, g); }
    }

    document.addEventListener('DOMContentLoaded', () => {
        initBar();
        initCatalogue();
        initMap();
    });
})();
