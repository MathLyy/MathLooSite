/* Gamme Production, d'après la feuille « Engins PRODUCTION ».
   Livré en .js et non en .json pour rester chargeable en file://.

   - familles     : ordre et titres des familles de la gamme actuelle ;
   - actuel       : engins commercialisés depuis 2000, rangés par famille ;
   - patrimoine   : matériel des ACP et de Provence Production, par époque.

   Champs d'un engin : nom, famille, type, archi (caractéristiques), annee,
   traction, configurable (traction au choix de l'exploitant), alimentation,
   vmax, compositions, description, versions (liste facultative), visuels
   (liste facultative de { label, src }, chemins relatifs à mltc/). Un champ
   vide n'est pas affiché. */

(function () {

const IMG = 'livrees_pages/livrees_img/';

window.PRODUCTION_GAMME = {

    familles: [
        { id: 'regional', nom: 'Régional et grandes lignes' },
        { id: 'urbain', nom: 'Mobilité urbaine' },
        { id: 'loco', nom: 'Locomotives et fret' }
    ],

    /* ==== Gamme actuelle ==== */
    actuel: [
        /* ---- Régional et grandes lignes ---- */
        {
            nom: 'Valado',
            famille: 'regional',
            type: 'Automotrice à batteries légère',
            archi: 'À essieux',
            annee: 2019,
            traction: 'Batteries',
            vmax: '100 km/h',
            compositions: '2 à 3 caisses, apte UM jusqu\'à 3, y compris avec la Valado L',
            description: 'Automotrice à accumulateurs légère pour les lignes régionales non électrifiées et faiblement fréquentées. Architecture simple à deux ou trois caisses reposant sur des essieux indépendants.',
            visuels: [
                { label: '2 caisses', src: IMG + 'production/Valado/Valado_2C.png' },
                { label: '3 caisses', src: IMG + 'production/Valado/Valado.png' }
            ]
        },
        {
            nom: 'Valado M',
            famille: 'regional',
            type: 'Automotrice à batteries métrique',
            archi: 'À essieux',
            annee: 2019,
            traction: 'Batteries',
            vmax: '100 km/h',
            compositions: '2 à 3 caisses, apte UM jusqu\'à 3',
            description: 'Version métrique de la gamme Valado : caisse légèrement plus étroite, cabines plus courtes.',
            visuels: [
                { label: '2 caisses', src: IMG + 'production/Valado/ValadoM_2C.png' },
                { label: '3 caisses', src: IMG + 'production/Valado/ValadoM.png' }
            ]
        },
        {
            nom: 'Valado L',
            famille: 'regional',
            type: 'Automotrice à batteries lourde',
            archi: 'À bogies',
            annee: 2019,
            traction: 'Batteries / électrique',
            configurable: true,
            alimentation: 'Selon les besoins',
            vmax: '140 km/h',
            compositions: '3 à 5 caisses, apte UM jusqu\'à 3, y compris avec la Valado',
            description: 'Version renforcée de la gamme Valado, pour les services régionaux plus exigeants. Ses bogies permettent des caisses plus longues et une meilleure stabilité à vitesse élevée. Un pantographe recharge les batteries en ligne sous caténaire.',
            visuels: [
                { label: '3 caisses', src: IMG + 'production/Valado/ValadoL.png' },
                { label: '4 caisses', src: IMG + 'production/Valado/ValadoL_4C.png' },
                { label: '5 caisses', src: IMG + 'production/Valado/ValadoL_5C.png' }
            ]
        },
        {
            nom: 'Vilo',
            famille: 'regional',
            type: 'Automotrice régionale',
            archi: 'Caisses flottantes',
            annee: 2020,
            traction: 'Électrique',
            alimentation: 'Selon les besoins',
            vmax: '160 km/h',
            compositions: '5 à 11 caisses, apte UM2',
            description: 'Automotrice régionale à grande capacité, à caisses flottantes.'
        },
        {
            nom: 'Mistreo',
            famille: 'regional',
            type: 'Automotrice de ligne',
            archi: 'Bogies Jacobs',
            annee: 2024,
            traction: 'Électrique, batteries pour une autonomie limitée',
            alimentation: 'Selon les besoins',
            vmax: '200 à 230 km/h',
            compositions: '11 caisses, apte UM2',
            description: 'Automotrice électrique grandes lignes, née d\'un partenariat avec Alstom, sur une architecture issue de l\'AGV575. Elle intègre les accumulateurs développés par Production, qui lui donnent une autonomie limitée en cas de perte de l\'alimentation caténaire. Conçue pour l\'exploitation multisystème.'
        },

        /* ---- Mobilité urbaine ---- */
        {
            nom: 'Carrio',
            famille: 'urbain',
            type: 'Tramway',
            archi: 'Caisses flottantes',
            annee: 2015,
            traction: 'Batteries / électrique',
            configurable: true,
            alimentation: '750 V CC',
            vmax: '60 km/h',
            compositions: '3 à 7 caisses, apte UM2, et UM3 pour les versions à 3 caisses',
            description: 'Tramway modulaire à caisses flottantes, alimenté par caténaire ou par batteries. L\'alimentation par le sol (APS) peut également être intégrée.',
            visuels: [
                { label: '3 caisses, autonome', src: IMG + 'production/Carrio/Carrio_A_3C.png' },
                { label: '5 caisses, autonome', src: IMG + 'production/Carrio/Carrio_A.750v_5C.png' },
                { label: '5 caisses, caténaire', src: IMG + 'production/Carrio/Carrio_750v_5C.png' },
                { label: '7 caisses, caténaire', src: IMG + 'production/Carrio/Carrio_750v_7C.png' }
            ]
        },
        {
            nom: 'Carrio TT',
            famille: 'urbain',
            type: 'Tram-train',
            archi: 'Caisses flottantes',
            annee: 2016,
            traction: 'Batteries / électrique',
            configurable: true,
            alimentation: 'Selon les besoins',
            vmax: '100 km/h',
            compositions: '3 à 5 caisses, apte UM2 et UM3',
            description: 'Version tram-train de la gamme Carrio, pour une exploitation mixte sur les réseaux urbains et les lignes ferroviaires régionales.'
        },
        {
            nom: 'Vilo U',
            famille: 'urbain',
            type: 'Automotrice urbaine',
            archi: 'Caisses flottantes',
            annee: 2020,
            traction: 'Électrique',
            alimentation: 'Selon les besoins',
            vmax: '160 km/h',
            compositions: '5 à 11 caisses, apte UM2',
            description: 'Version urbaine de la gamme Vilo.'
        },

        /* ---- Locomotives et fret ---- */
        {
            nom: 'Valento',
            famille: 'loco',
            type: 'Locomotive polyvalente',
            archi: 'Configuration BB',
            annee: 2021,
            traction: 'Thermique / batteries / hydrogène / électrique',
            configurable: true,
            alimentation: 'Selon les besoins',
            vmax: '160 à 200 km/h',
            description: 'Locomotive polyvalente. Selon la motorisation choisie, elle atteint jusqu\'à 200 km/h, et se configure selon les besoins de chaque exploitant. Elle roule notamment pour la DB.'
        },
        {
            nom: 'Roca',
            famille: 'loco',
            type: 'Locomotive de fret',
            archi: 'Monocabine, configuration BB',
            annee: 2025,
            traction: 'Thermique / batteries / hydrogène / électrique',
            configurable: true,
            alimentation: 'Selon les besoins',
            vmax: '120 à 140 km/h',
            description: 'Locomotive de fret monocabine, conçue pour la traction de trains de marchandises lourds et configurable selon les besoins de chaque exploitant. Elle roule notamment pour la DB.'
        },
        {
            nom: 'Roca L',
            famille: 'loco',
            type: 'Locomotive de fret lourde',
            archi: 'Monocabine, configuration BB',
            annee: 2025,
            traction: 'Thermique / batteries / hydrogène / électrique',
            configurable: true,
            alimentation: 'Selon les besoins',
            vmax: '120 à 140 km/h',
            description: 'Version lourde de la gamme Roca, pour les trains très lourds et les lignes au profil difficile.'
        },
        {
            nom: 'Calado',
            famille: 'loco',
            type: 'Locotracteur',
            archi: 'Monocabine, 3 essieux',
            annee: 2013,
            traction: 'Thermique / batteries / hydrogène',
            configurable: true,
            vmax: '80 à 100 km/h',
            description: 'Locotracteur de manœuvre pour les triages, les ports et les installations industrielles, à l\'architecture monocabine compacte. Il peut aussi assurer ponctuellement des mouvements en ligne.'
        },
        {
            nom: 'Calado M',
            famille: 'loco',
            type: 'Locotracteur métrique',
            archi: 'Monocabine, 3 essieux',
            annee: 2013,
            traction: 'Thermique / batteries / hydrogène',
            configurable: true,
            vmax: '80 km/h',
            description: 'Version métrique de la gamme Calado, pour les réseaux secondaires ou industriels à cet écartement.'
        }
    ],

    /* ==== Patrimoine : ACP et Provence Production ==== */
    patrimoine: [
        {
            id: 'acp',
            nom: 'Ateliers de Construction de Provence',
            periode: '1890–1975',
            engins: [
                {
                    nom: 'Fourgon automoteur Camargue',
                    type: 'Fourgon automoteur',
                    archi: 'Configuration BB',
                    annee: 1930,
                    traction: 'Électrique',
                    alimentation: '6 600 V AC',
                    vmax: '50 km/h',
                    description: 'Fourgon automoteur métrique construit en 4 exemplaires pour les Chemins de fer de Camargue.'
                },
                {
                    nom: 'Autorail Diesel Inox (ADI)',
                    type: 'Autorail régional',
                    archi: 'Faces avec intercirculations',
                    annee: 1954,
                    traction: 'Thermique',
                    vmax: '130 km/h',
                    compositions: '1 à 4 caisses, apte UM jusqu\'à 4 (sauf ADI-3)',
                    description: 'Autorail Diesel Inox, première grande série des ACP, commandé par la SNCF puis par la CCFM. Il se décline en plusieurs versions :',
                    versions: [
                        'ADI-1 : version de base',
                        'ADI-2 : équipée d\'un fourgon',
                        'ADI-3A : unité à cabine unique',
                        'ADI-3B : unité à cabine unique avec fourgon',
                        'ADI-3C : élément intermédiaire sans cabine, dit « aveugle »',
                        'ADI-4 : pur fourgon, sans espace voyageurs'
                    ],
                    visuels: [
                        { label: 'ADI-1', src: IMG + 'production/ACP/ADI-1.png' },
                        { label: 'ADI-2', src: IMG + 'production/ACP/ADI-2.png' },
                        { label: 'ADI-3A', src: IMG + 'production/ACP/ADI-3A.png' },
                        { label: 'ADI-3B', src: IMG + 'production/ACP/ADI-3B.png' },
                        { label: 'ADI-3C', src: IMG + 'production/ACP/ADI-3C.png' },
                        { label: 'ADI-4', src: IMG + 'production/ACP/ADI-4.png' }
                    ]
                },
                {
                    nom: 'Potencia',
                    type: 'Locomotive polyvalente',
                    archi: 'Configuration CC',
                    annee: 1968,
                    traction: 'Thermique',
                    vmax: '160 km/h',
                    description: 'Locomotive diesel de ligne de 3 800 chevaux, la première véritable locomotive de ligne conçue par les Ateliers de Construction de Provence. Pensée pour concurrencer la CC 72000, elle n\'est construite qu\'à six exemplaires : deux pour la SNCF, quatre pour la CCFM. Également disponible en version à cabine unique à une seule extrémité de la caisse, destinée à la traction de trains de voyageurs réversibles.',
                    visuels: [
                        { label: 'Deux cabines', src: IMG + 'production/ACP/Potencia.png' },
                        { label: 'Cabine unique', src: IMG + 'production/ACP/Potencia_U.png' }
                    ]
                }
            ]
        },
        {
            id: 'pp',
            nom: 'Provence Production',
            periode: '1976–1999',
            engins: [
                {
                    nom: 'ADI 77',
                    type: 'Autorail régional',
                    archi: 'Faces avec intercirculations, remorques',
                    annee: 1977,
                    traction: 'Thermique',
                    vmax: '140 km/h',
                    compositions: '1 à 4 caisses, apte UM jusqu\'à 4',
                    description: 'Évolution de l\'ADI de 1954 : structure redessinée et motorisation diesel plus performante. Avec ces versions arrivent les Remorques d\'Automoteur Inox (RAMI), simples et pilotes. Dix exemplaires sont exportés en Italie.',
                    versions: [
                        'ADI 77-1 : version de base',
                        'ADI 77-2 : unité à cabine unique, pour composition avec remorques, de 2 à 4 éléments'
                    ]
                },
                {
                    nom: 'Automotrice Électrique Inox (AEI)',
                    type: 'Automotrice régionale',
                    archi: 'Faces avec intercirculations, remorques',
                    annee: 1977,
                    traction: 'Électrique',
                    alimentation: '1 500 V CC ou 25 000 V AC',
                    vmax: '140 km/h',
                    compositions: '1 à 4 caisses, apte UM jusqu\'à 4',
                    description: 'Version électrique de l\'ADI 77, avec les mêmes déclinaisons.'
                },
                {
                    nom: 'Potencia 2',
                    type: 'Locomotive polyvalente',
                    archi: 'Configuration CC',
                    annee: 1980,
                    traction: 'Thermique',
                    vmax: '160 km/h',
                    description: 'Évolution de la Potencia de 1968 : structure redessinée, motorisation plus puissante et plus économique, qui atteint 4 200 chevaux. Pas de version à cabine unique. La CCFM en achète dix-sept.'
                },
                {
                    nom: 'Locotracteur LT280',
                    type: 'Locotracteur',
                    archi: 'Monocabine, 2 essieux',
                    annee: 1978,
                    traction: 'Thermique',
                    vmax: '50 km/h',
                    description: 'Surnommé « Propro », en référence à Provence Production : un petit locotracteur de 280 chevaux destiné aux industriels, qui en achètent plus de 80.'
                }
            ]
        }
    ]
};

})();
