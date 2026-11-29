/* =========================================================================
   catalog.js : Catalogue du matériel (mltc/data/materiel.js), tiré des
   pages Livrées. Pour chaque image d'un engin (principale, _R, variantes) :
   [nom, rubrique, sous-rubrique, page]. La carte Circulations en déduit le
   champ « Matériel » (Compo.materiel, js/compositions.js).

   Fichier généré : il est réécrit à la connexion de l'admin Compositions et
   après chaque enregistrement dans l'admin Livrées.
   ========================================================================= */
(function () {
    'use strict';

    const PATH = 'mltc/data/materiel.js';
    const PAGES = 'mltc/livrees_pages';

    const ENTITIES = {
        amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', deg: '°', frac12: '½',
        agrave: 'à', acirc: 'â', auml: 'ä', ccedil: 'ç', eacute: 'é', egrave: 'è', ecirc: 'ê', euml: 'ë',
        icirc: 'î', iuml: 'ï', ocirc: 'ô', ouml: 'ö', ugrave: 'ù', ucirc: 'û', uuml: 'ü',
        Eacute: 'É', Uuml: 'Ü'
    };

    function text(html) {
        return String(html).replace(/<[^>]+>/g, '')
            .replace(/&(#x[0-9a-f]+|#\d+|\w+);/gi, (m, e) => {
                if (e.charAt(0) !== '#') return ENTITIES[e] || m;
                const hex = e.charAt(1).toLowerCase() === 'x';
                return String.fromCodePoint(parseInt(e.slice(hex ? 2 : 1), hex ? 16 : 10));
            })
            .replace(/\s+/g, ' ').trim();
    }

    /* Ajoute à `out` les images des engins d'une page. Une image présente sur
       plusieurs pages garde la première rencontrée. */
    function scanPage(page, html, out) {
        const src = html.replace(/<!--[\s\S]*?-->/g, '');
        const re = /<div class="lv-(catbar|country-sep)[^"]*"[^>]*>([\s\S]*?)<\/div>|<article\b[\s\S]*?<\/article>/g;
        let section = '', sub = '', m;
        while ((m = re.exec(src))) {
            if (m[1] === 'catbar') { section = text(m[2]); sub = ''; continue; }
            if (m[1]) { sub = text(m[2]); continue; }
            const name = /class="lv-name[^"]*"[^>]*>([\s\S]*?)<\/div>/.exec(m[0]);
            if (!name) continue;
            (m[0].match(/livrees_img\/[^"|;,<>]+?\.png/gi) || []).forEach(path => {
                const ref = text(path.slice('livrees_img/'.length));
                if (!out[ref]) out[ref] = [text(name[1]), section, sub, page];
            });
        }
        return out;
    }

    /* pages : [{ name: 'xpress.html', text }] */
    function collect(pages) {
        const out = {};
        pages.slice().sort((a, b) => a.name < b.name ? -1 : 1)
            .forEach(p => scanPage(p.name.replace(/\.html$/i, ''), p.text, out));
        return out;
    }

    function build(data) {
        const lines = Object.keys(data).sort().map(k => '  ' + JSON.stringify(k) + ': ' + JSON.stringify(data[k]));
        return ['/* MLTC - Matériel : nom et rubrique de chaque image des pages Livrées.',
            '   Fichier généré par l\'admin (_admin/js/catalog.js) : ne pas le modifier à',
            '   la main, corriger la page Livrées concernée. */',
            'window.MLTC_MATERIEL = {', lines.join(',\n'), '};', ''].join('\n').replace(/\n/g, '\r\n');
    }

    /* Relit les pages et réécrit le catalogue s'il a changé. Renvoie
       { data, written }, et pose window.MLTC_MATERIEL. */
    async function refresh() {
        const Fs = window.LvFs;
        const names = await Fs.listDir(PAGES, '.html');
        const pages = await Promise.all(names.map(async n => ({ name: n, text: await Fs.readText(PAGES + '/' + n) })));
        const data = collect(pages);
        window.MLTC_MATERIEL = data;
        const out = build(data);
        const old = await Fs.exists(PATH) ? await Fs.readText(PATH) : null;
        /* Fins de ligne ignorées : git peut les convertir. */
        const same = old !== null && old.replace(/\r/g, '') === out.replace(/\r/g, '');
        if (!same) await Fs.writeText(PATH, out, { create: true, force: true });
        return { data: data, written: !same };
    }

    window.LvCatalog = { PATH: PATH, collect: collect, build: build, refresh: refresh };
})();
