/* ========================================
   MLTC - Bielles : animation du bas de caisse (roues et
   bielles) de certains engins, partagée par les pages Livrées
   (livrees-subpages.js), la page Trafic (rames.js) et le
   bandeau animé (train-anim.js).

   Chaque animation est une planche de mltc/assets/bielles/ :
   une image par colonne, deux rangées (rangée 0 : engin tourné
   vers la droite, rangée 1 : tourné vers la gauche). Dans
   l'ordre de la planche, les roues tournent comme pour un engin
   qui roule vers la gauche ; vers la droite, on la lit à
   l'envers. L'image de l'engin est masquée sous la planche
   (ses `h` dernières lignes), qui la remplace.

   Sur une page qui roule, l'image affichée dépend de la
   distance parcourue : une révolution complète par tour de
   roue (diamètre `wheel` en mètres, 10 px par mètre comme sur
   la page Trafic). À l'arrêt, les roues s'arrêtent.
   ======================================== */

(function () {
    'use strict';

    /* ---- Animations ----
       match : nom de fichier de l'engin ; right : images tournées
       vers la droite (les autres sont tournées vers la gauche).
       La première animation dont le motif correspond l'emporte :
       les variantes propres à un service passent avant la planche
       commune. */
    const CLASS08 = {
        right: /_R\.png$|Class08cl\.png$/,
        w: 89, h: 13, frames: 12,
        frameMs: 70,            // cadence de la page Livrées
        wheel: 1.37             // diamètre des roues (m)
    };
    const LIST = [
        Object.assign({ match: /^A-MLCCClass08/, sheet: 'mltc/assets/bielles/class08MLCC.png' }, CLASS08),
        Object.assign({ match: /^MSER1958-A-Class08/, sheet: 'mltc/assets/bielles/class08MSER1958.png' }, CLASS08),
        Object.assign({ match: /^MSER\d{4}-A-Class08/, sheet: 'mltc/assets/bielles/class08MSER.png' }, CLASS08),
        Object.assign({ match: /Class08/, sheet: 'mltc/assets/bielles/class08.png' }, CLASS08)
    ];
    const PIXELS_PER_METER = 10;

    /* Racine du site, déduite de l'adresse de ce script. */
    const me = document.currentScript && document.currentScript.src;
    const ROOT = me ? me.replace(/js\/bielles\.js(?:\?.*)?$/, '') : '';

    /* Animation d'une image d'engin : { def, row, sheet } ou null. */
    function find(src) {
        if (!src) return null;
        const name = String(src).split('/').pop();
        for (const def of LIST) {
            if (def.match.test(name)) return { def, row: def.right.test(name) ? 0 : 1, sheet: def.sheet };
        }
        return null;
    }

    /* Pixels parcourus par image de la planche. */
    function step(def) {
        return Math.PI * def.wheel * PIXELS_PER_METER / def.frames;
    }

    /* Image de la planche après `odo` pixels parcourus vers la gauche
       (négatif : vers la droite). */
    function frameAt(def, odo) {
        const n = Math.floor(odo / step(def));
        return ((n % def.frames) + def.frames) % def.frames;
    }

    /* ---- Pages HTML : calque posé sur une <img> ---- */
    let styled = false;
    function injectStyle() {
        if (styled) return;
        styled = true;
        const css = LIST.map((def, i) =>
            `@keyframes mltc-bielle-${i}{to{background-position-x:-${def.w * def.frames}px}}`).join('') +
            '.mltc-bielle{position:absolute;pointer-events:none;image-rendering:pixelated;background-repeat:no-repeat;}' +
            '.mltc-bielle.is-playing{animation-iteration-count:infinite;}' +
            '@media (prefers-reduced-motion: reduce){.mltc-bielle.is-playing{animation:none;}}';
        const s = document.createElement('style');
        s.textContent = css;
        document.head.appendChild(s);
    }

    /* Calque de bielle pour `img`, placé dans le même parent (positionné).
       mirrored : l'image est retournée en CSS (scaleX(-1)), donc tournée
       dans l'autre sens. play : animation en boucle à la cadence de la
       planche ; sinon l'image se choisit avec setFrame(). Renvoie
       { el, update(), setFrame(n), remove() }, ou null si l'engin n'a
       pas d'animation. */
    function overlay(img, opts) {
        const o = opts || {};
        const el = document.createElement('div');
        el.className = 'mltc-bielle';
        injectStyle();
        let cur = null;

        function update() {
            const hit = find(img.getAttribute('src'));
            if (!hit) {
                el.hidden = true;
                img.style.clipPath = '';
                cur = null;
                return;
            }
            const def = hit.def;
            const mirrored = typeof o.mirrored === 'function' ? o.mirrored() : !!o.mirrored;
            const row = mirrored ? 1 - hit.row : hit.row;
            cur = { def, row };
            el.hidden = false;
            el.style.width = def.w + 'px';
            el.style.height = def.h + 'px';
            el.style.backgroundImage = `url("${ROOT}${def.sheet}")`;
            el.style.backgroundPositionY = -def.h * row + 'px';
            if (o.play) {
                const i = LIST.indexOf(def);
                el.classList.add('is-playing');
                el.style.animationName = 'mltc-bielle-' + i;
                el.style.animationDuration = def.frameMs * def.frames + 'ms';
                el.style.animationTimingFunction = `steps(${def.frames})`;
            }
            /* Le bas de l'image est remplacé par la planche. */
            img.style.clipPath = `inset(0 0 ${def.h}px 0)`;
            place();
        }

        /* Le calque suit l'image : même bord gauche, même bas. */
        function place() {
            if (!cur || !img.offsetParent) return;
            el.style.left = img.offsetLeft + 'px';
            el.style.top = img.offsetTop + img.offsetHeight - cur.def.h + 'px';
        }

        function setFrame(n) {
            if (cur) el.style.backgroundPositionX = -cur.def.w * n + 'px';
        }

        img.insertAdjacentElement('afterend', el);
        /* Bouton R ou variante : nouvelle image, nouvelle planche. */
        img.addEventListener('load', update);
        if (img.complete) update();
        return {
            el,
            update,
            place,
            setFrame,
            get def() { return cur && cur.def; },
            remove() { el.remove(); img.style.clipPath = ''; }
        };
    }

    window.MltcBielles = { ROOT, list: LIST, find, step, frameAt, overlay };
})();
