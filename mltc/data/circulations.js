/* MLTC - Circulations : fichier unique de la carte (mltc/circulations.html),
   de la page Trafic (mltc/trafic.html) et des bandeaux animés.

   Livré en .js et non en .json pour fonctionner aussi quand une page est
   ouverte par double-clic (file://), où le navigateur bloque la lecture
   des fichiers .json. Garder la première ligne de code et le point-virgule
   final tels quels ; entre les deux, c'est du JSON strict : guillemets
   droits, aucune virgule après le dernier élément d'une liste.
   Mode d'emploi : clé "_aide" juste en dessous. */
window.MLTC_CIRCULATIONS = {
  "_aide": [
    "Fichier unique de la carte Circulations (mltc/circulations.html) et de la page Trafic (mltc/trafic.html). Les clés qui commencent par _ sont ignorées.",
    "Images : chemins relatifs à mltc/livrees_pages/livrees_img/, dossier compris (ex. \"nocrail/A-NRBR186.png\").",
    "Nombre : \"2*X.png\" ajoute 2 fois X ; \"2-4*X.png\" en ajoute 2, 3 ou 4 au hasard.",
    "Choix : \"A.png|B.png\" prend A ou B au hasard.",
    "Sens : \"G.png>D.png\" prend G quand le train roule vers la gauche, D vers la droite (la carte montre le sens gauche).",
    "Mélange : \"SHUFFLE{A.png, B.png}\" mélange le lot ; avec un nombre, c'est le nombre total tiré du lot. Combinable : \"2-3*SHUFFLE{A.png>A_R.png|B.png, C.png}\".",
    "Attelage entre deux rames : {\"coupler\": \"TGVcouple.png\"} (image de mltc/assets/, options overlap et bottom en pixels). L'attelage n'apparaît que si un véhicule le suit : avec \"0-1*X.png\" derrière lui, il disparaît quand X est tiré à 0 (idem pour une suite rame, attelage, \"0-1*\" rame, attelage, \"0-1*\" rame).",
    "Train d'arrière-plan : background.direction vaut L, R, any (défaut) ou opposite (sens contraire du train principal, même quand celui-ci est tiré au hasard). background.name est un intitulé facultatif, affiché assombri à côté de celui du train principal, avec background.service pour lui donner un autre service que celui du principal (la voie reste alors tant que le fond circule). background.delay décale son apparition : un nombre de secondes (négatif : avant le train principal) ou \"random\" pour un tirage entre -3 et 3 s à chaque passage.",
    "Carte : name, route (liste des gares), detail (matériel) et countries sont facultatifs. Sans countries, le train ne circule que sur la page Trafic.",
    "Pays reconnus : France, Royaume-Uni, Belgique, Pays-Bas, Luxembourg, Allemagne, Danemark, Espagne, Italie, Autriche, République tchèque, Suisse.",
    "Animation : direction (L, R ou any, défaut any), speed (km/h), track (image de mltc/assets/voies/, défaut voie_bois.png), decor, reverse_composition, reverse_departure, start_stationary, starting_speed, y_offset, background, foreground, snow.",
    "Chasse-neige : snow {track, spray, x, y}. La voie enneigée (track, image de mltc/assets/voies/, plus haute que la voie et calée sur son bas) couvre la voie devant la tête du train et disparaît à son passage. La gerbe (spray, images de mltc/assets/gerbes/ dessinées pour un train qui roule vers la droite, retournées vers la gauche, tirées au hasard) est centrée 25 px en arrière de la tête du train, son bas sur le bas de la voie, puis décalée de x pixels vers l'avant et de y vers le haut ; elle s'estompe en accélérant et en freinant, et disparaît à l'arrêt. Un troisième rail passe derrière la voie.",
    "Décor : decor est une image de mltc/assets/decors/ répétée le long de la voie. Une caténaire passe derrière la voie, atténuée ; un troisième rail est posé sur la voie (réglage \"on_track\" dans la clé decors ci-dessous). false pour aucun décor ; sans decor, un simple fil passe au-dessus des engins de 58 px. Se règle aussi par service dans defaults.",
    "Gare : station {at, length, platform, building, building_x}. Le quai (platform, image de mltc/assets/quais/, défaut quai.png) est répété length fois et posé sur la voie ; le bâtiment (building, image de mltc/assets/gares/) est centré sur le quai, décalé de building_x pixels. at : \"50%\" place le centre du quai, un nombre son bord gauche. Quai et bâtiment sont atténués, au fond, derrière les trains d'arrière-plan.",
    "decors : réglages des images de décor. \"on_track\": true pour un décor posé sur la voie (troisième rail) plutôt que derrière elle (caténaire).",
    "Arrêt : stop {at (pixels ou \"40%\"), duration, loco_change, detach_count, detach_position, attach, attach_position, attach_self_detach_count}.",
    "variants : autres versions du même train. La page Trafic tire au sort entre la base et ses variantes. Chaque clé d'une variante remplace celle de la base, null la supprime. Sur la carte, une variante n'apparaît que si elle a ses propres countries : on découpe ainsi un trajet en tronçons (ex. Class 92 jusqu'à Lille, puis BR 186). Si son arrêt change la rame (loco_change, detach_count, attach), la carte montre la rame d'après l'arrêt.",
    "historiques : services d'avant 2001 (CCFM, WME, MSER). Leurs trains ne s'affichent qu'avec le filtre Historique, sur la carte comme sur la page Trafic. Sur la carte, la période historique ne couvre que France, Royaume-Uni, Benelux, Allemagne, Danemark, Suisse et Italie, et se découpe en quatre époques : epoques (ex. [\"1958-1973\", \"1973-1984\"]) dit lesquelles ; sans epoques, le train apparaît dans les quatre.",
    "defaults : réglages par service, appliqués quand un train ne les précise pas."
  ],
  "historiques": ["CCFM", "WME", "MSER"],
  "decors": {"3R.png": {"on_track": true}},
  "defaults": {
    "HSX": {"speed": 320, "track": "voie_beton.png"},
    "Xpress": {"speed": 170},
    "Nocrail": {"speed": 160},
    "TransRegio": {"speed": 100},
    "Vivarail": {"speed": 300},
    "Frail": {"speed": 140},
    "Urbahn": {"speed": 130},
    "Intracity": {"speed": 100},
    "SanGo!": {"speed": 140},
    "CFP": {"speed": 120},
    "MLCC": {"speed": 100},
    "MLUP": {"speed": 130},
    "MLTC Infrastructures": {"speed": 100}
  },
  "services": {
    "HSX": [
      {
        "route": ["Paris", "Reims", "Metz", "Luxembourg"],
        "detail": "TGV M",
        "countries": ["France", "Luxembourg"],
        "composition": ["hsx/B-HSXTGVM.png"],
        "speed": 320,
        "track": "voie_beton.png"
      },
      {
        "route": ["Lille", "Paris", "Tours", "Poitiers", "Bordeaux"],
        "detail": "UM TGV",
        "countries": ["France"],
        "composition": [
          "SHUFFLE{hsx/B-HSXTGVDuplex.png, hsx/B-HSXTGVRD.png}",
          {"coupler": "TGVcouple.png"},
          "SHUFFLE{hsx/B-HSXTGVDuplex.png, hsx/B-HSXTGVR.png, hsx/B-HSXTGVPOS.png, hsx/B-HSXTGVRD.png}"
        ],
        "reverse_composition": true
      },
      {
        "route": ["Madrid", "Córdoba", "Sevilla"],
        "detail": "S-112",
        "countries": ["Espagne"],
        "composition": ["hsx/B-HSXS112.png"]
      },
      {
        "route": ["Amsterdam", "Rotterdam", "Antwerp", "Bruxelles"],
        "detail": "ICE 3 Neo",
        "countries": ["Belgique", "Pays-Bas"],
        "composition": ["hsx/B-HSXICE3Neo.png"]
      },
      {
        "route": [
          "Hamburg",
          "Lüneburg",
          "Hanover",
          "Göttingen",
          "Kassel",
          "Fulda",
          "Würzburg",
          "Nuremberg",
          "Ingolstadt",
          "Munich"
        ],
        "detail": "ICE Duplex",
        "countries": ["Allemagne"],
        "composition": [
          "hsx/B-HSXET.png",
          {"coupler": "ICE2couple.png", "bottom": 5, "overlap": 4},
          "hsx/B-HSXET.png"
        ],
        "speed": 270
      },
      {
        "route": ["Aachen", "Köln", "Frankfurt", "Mannheim", "Karlsruhe", "Baden-Baden", "Freiburg", "Basel"],
        "detail": "ICE 1",
        "countries": ["Allemagne"],
        "composition": ["hsx/B-HSXICE1.png"],
        "speed": 280
      },
      {
        "route": ["Lyon", "Dijon", "Besançon", "Belfort", "Mulhouse", "Colmar", "Strasbourg"],
        "detail": "TGV Réseau",
        "countries": ["France"],
        "composition": ["hsx/B-HSXTGVR.png"],
        "speed": 320,
        "track": "voie_beton.png"
      },
      {
        "route": [
          "Nancy",
          "Strasbourg",
          "Colmar",
          "Mulhouse",
          "Belfort",
          "Besançon",
          "Dijon",
          "Beaune",
          "Mâcon",
          "Lyon",
          "Avignon",
          "Aix-en-Provence",
          "Marseille",
          "Toulon",
          "Les Arcs",
          "Saint-Raphaël",
          "Cannes",
          "Antibes",
          "Nice"
        ],
        "detail": "UM TGV",
        "countries": ["France"],
        "composition": [
          "hsx/B-HSXTGVR.png",
          {"coupler": "TGVcouple.png"},
          "SHUFFLE{hsx/B-HSXTGVR.png, hsx/B-HSXTGVPOS.png}"
        ],
        "speed": 320,
        "track": "voie_beton.png"
      },
      {
        "name": "Grand Sud",
        "route": [
          "Ventimiglia",
          "Menton",
          "Monaco",
          "Nice",
          "Antibes",
          "Cannes",
          "Saint-Raphaël",
          "Toulon",
          "Marseille",
          "Avignon",
          "Nîmes",
          "Montpellier",
          "Béziers",
          "Narbonne",
          "Carcassonne",
          "Toulouse",
          "Montauban",
          "Agen",
          "Bordeaux"
        ],
        "detail": "UM TGV",
        "countries": ["France"],
        "composition": [
          "SHUFFLE{hsx/B-HSXTGVRD.png, hsx/B-HSXTGVDuplex.png}",
          {"coupler": "TGVcouple.png"},
          "SHUFFLE{hsx/B-HSXTGVDuplex.png, hsx/B-HSXTGVPOS.png, hsx/B-HSXTGVR.png}"
        ],
        "speed": 160,
        "track": "voie_bois.png",
        "decor": "cat.png",
        "background": {
          "name": "Frites Industrie",
          "service": "MLCC",
          "composition": [
            "mlcc/A-MLCCBB26000.png",
            "10-15*SHUFFLE{mlcc/D-MLCC_PI87_1.png, mlcc/D-MLCC_PI87.png, mlcc/D-MLCCI87.png, mlcc/D-MLCC_PI87FI.png, mlcc/D-MLCCI87FI.png, mlcc/D-MLCC_PI87FI_1.png}"
          ],
          "direction": "opposite",
          "speed": 100,
          "chance": 50,
          "delay": "random"
        }
      },
      {
        "route": [
          "Lyon",
          "Valence",
          "Nîmes",
          "Montpellier",
          "Béziers",
          "Narbonne",
          "Perpignan",
          "Figueres",
          "Girona",
          "Barcelona"
        ],
        "detail": "ICE 3 Neo",
        "countries": ["France", "Espagne"],
        "composition": [
          "hsx/B-HSXICE3Neo.png",
          {"coupler": "ICE3Ncouple.png", "overlap": 5},
          "0-1*hsx/B-HSXICE3Neo.png"
        ]
      },
      {
        "route": ["Madrid", "Cuenca", "Valencia"],
        "detail": "S-112",
        "countries": ["Espagne"],
        "composition": ["hsx/B-HSXS112.png"]
      },
      {
        "route": ["Wien", "Sankt Pölten", "Linz", "Regensburg", "Nürnberg"],
        "detail": "ICE Duplex",
        "countries": ["Allemagne", "Autriche"],
        "composition": ["hsx/B-HSXET.png"],
        "speed": 230
      },
      {
        "route": ["Praha", "Ústí nad Labem", "Dresden", "Berlin"],
        "detail": "ICE 3 Neo",
        "countries": ["Allemagne", "République tchèque"],
        "composition": ["hsx/B-HSXICE3Neo.png"],
        "speed": 200
      },
      {
        "route": [
          "Bordeaux",
          "Angoulême",
          "Poitiers",
          "Saint-Pierre-des-Corps",
          "Le Mans",
          "Laval",
          "Rennes",
          "Saint-Brieuc",
          "Brest"
        ],
        "detail": "TGV M",
        "countries": ["France"],
        "composition": ["hsx/B-HSXTGVM.png"],
        "speed": 320,
        "variants": [{"speed": 160, "track": "voie_bois.png", "decor": "cat.png"}]
      }
    ],
    "Xpress": [
      {
        "name": "Xpress s'Elsass 220",
        "route": ["Basel", "Mulhouse", "Colmar", "Strasbourg"],
        "detail": "Class 91 Alsace + Mk4 Alsace \"Intercity 225\"",
        "countries": ["Suisse", "France"],
        "composition": [
          "xpress/A-XClass91als.png>xpress/A-XClass91als_R.png",
          "2*xpress/C-XMk4FOals.png",
          "xpress/C-XMk4RFMals.png",
          "5*xpress/C-XMk4TSOals.png",
          "xpress/C-XMk4DVTals_R.png>xpress/C-XMk4DVTals.png"
        ],
        "speed": 220,
        "decor": "cat.png",
        "reverse_composition": true,
        "background": {
          "composition": [
            "xpress/A-XClass91als.png>xpress/A-XClass91als_R.png",
            "2*xpress/C-XMk4FOals.png",
            "xpress/C-XMk4RFMals.png",
            "5*xpress/C-XMk4TSOals.png",
            "xpress/C-XMk4DVTals_R.png>xpress/C-XMk4DVTals.png"
          ],
          "direction": "opposite",
          "speed": 220,
          "delay": "random"
        }
      },
      {
        "route": ["Avignon", "Arles", "Marseille"],
        "detail": "Z 2000",
        "countries": ["France"],
        "composition": ["1-2*xpress/B-XZ2000.png"],
        "speed": 200,
        "track": "voie_beton.png"
      },
      {
        "route": ["Amsterdam", "Zwolle"],
        "detail": "Z 2000",
        "countries": ["Pays-Bas"],
        "composition": ["1-2*xpress/B-XZ2000.png"],
        "speed": 160,
        "track": "voie_beton.png"
      },
      {
        "route": ["Bordeaux", "Limoges", "Clermont-Ferrand", "Saint-Étienne", "Lyon"],
        "detail": "TGV Turboméca Duplex",
        "countries": ["France"],
        "composition": [
          "xpress/A-XMotriceTGVTM.png>xpress/A-XMotriceTGVTM_R.png",
          "xpress/C-XTronçonTGVDC.png",
          "xpress/A-XMotriceTGVTM_R.png>xpress/A-XMotriceTGVTM.png"
        ],
        "speed": 160
      },
      {
        "route": ["Angers", "Nantes", "Saint-Nazaire", "Pornichet", "Le Croisic"],
        "detail": "IR4",
        "countries": ["France"],
        "composition": ["2*xpress/B-XIR4.png"],
        "speed": 180,
        "track": "voie_beton.png",
        "decor": "cat.png"
      },
      {
        "route": ["Nantes", "Pontchâteau", "Redon", "Vannes", "Auray", "Lorient", "Quimper"],
        "detail": "IR4",
        "countries": ["France"],
        "composition": ["2-3*xpress/B-XIR4.png"],
        "speed": 180,
        "track": "voie_beton.png",
        "decor": "cat.png"
      },
      {
        "composition": ["1-2*xpress/B-XBR403(I).png"],
        "speed": 200
      },
      {
        "composition": [
          "xpress/A-XRh1044.5.png",
          "3*xpress/C-XNG88A10.png",
          "xpress/C-XNG88B5r.png",
          "5*xpress/C-XNG88B11.png",
          "xpress/C-XNG88B7Dx_R.png>xpress/C-XNG88B7Dx.png"
        ],
        "speed": 180,
        "reverse_composition": true
      },
      {
        "composition": [
          "xpress/A-XE464.png>xpress/A-XE464_R.png",
          "2*xpress/C-XNG88A10.png",
          "xpress/C-XNG88B5r.png",
          "4*xpress/C-XNG88B11.png",
          "xpress/C-XNG88B7Dx_R.png>xpress/C-XNG88B7Dx.png"
        ],
        "speed": 160,
        "reverse_composition": true
      },
      {
        "route": ["Paris", "Châlons-en-Champagne", "Nancy", "Strasbourg"],
        "detail": "BB 26000 + VE2N",
        "countries": ["France"],
        "composition": [
          "xpress/A-XBB26000.png",
          "2*xpress/C-XVE2NA13.png",
          "xpress/C-XVE2NB8rtux.png",
          "4*xpress/C-XVE2NB15.png",
          "xpress/C-XVE2NB12Dux_R.png>xpress/C-XVE2NB12Dux.png"
        ],
        "speed": 160,
        "decor": "cat.png",
        "reverse_composition": true
      },
      {
        "route": ["Newcastle", "Carlisle", "Dumfries", "Kilmarnock", "Glasgow"],
        "detail": "Class 68 + Mk4",
        "countries": ["Royaume-Uni"],
        "composition": [
          "xpress/A-XClass68.png",
          "2*xpress/C-XMk4FO.png",
          "xpress/C-XMk4RFM.png",
          "4*xpress/C-XMk4TSO.png",
          "xpress/C-XMk4DVT_R.png>xpress/C-XMk4DVT.png"
        ],
        "speed": 120,
        "variants": [
          {
            "composition": [
              "xpress/A-XClass89.png",
              "2*xpress/C-XMk4FO.png",
              "xpress/C-XMk4RFM.png",
              "4*xpress/C-XMk4TSO.png",
              "xpress/C-XMk4DVT_R.png>xpress/C-XMk4DVT.png"
            ],
            "stop": {"at": 400, "duration": 3, "loco_change": "xpress/A-XClass68.png"}
          }
        ]
      },
      {
        "route": [
          "Strasbourg",
          "Colmar",
          "Mulhouse",
          "Basel",
          "Zürich",
          "Zug",
          "Arth-Goldau",
          "Bellinzona",
          "Lugano",
          "Chiasso",
          "Como",
          "Milano"
        ],
        "detail": "Vectron + IC2000",
        "countries": ["France", "Suisse", "Italie"],
        "composition": [
          "xpress/A-XVectronMS_U.png>xpress/A-XVectronMS_U_R.png",
          "xpress/C-XIC2000AD.png>xpress/C-XIC2000AD_R.png",
          "2*xpress/C-XIC2000A.png",
          "xpress/C-XIC2000WRB.png",
          "5*xpress/C-XIC2000B.png",
          "xpress/C-XIC2000Bt_R.png>xpress/C-XIC2000Bt.png"
        ],
        "speed": 200,
        "decor": "cat.png",
        "reverse_composition": true,
        "background": {
          "service": "Urbahn",
          "composition": [
            "2*SHUFFLE{urbahn/B-UBRe450NDW.png>urbahn/B-UBRe450NDW_R.png, urbahn/B-UBRe450NDW_R.png>urbahn/B-UBRe450NDW.png}"
          ],
          "direction": "opposite",
          "speed": 140,
          "chance": 50,
          "delay": "random"
        }
      },
      {
        "route": [
          "London",
          "Peterborough",
          "Grantham",
          "Doncaster",
          "York",
          "Darlington",
          "Durham",
          "Newcastle",
          "Edinburgh"
        ],
        "detail": "Class 91 + Mk4 \"Intercity 225\"",
        "countries": ["Royaume-Uni"],
        "composition": [
          "xpress/A-XClass91.png>xpress/A-XClass91_R.png",
          "2*xpress/C-XMk4FO.png",
          "xpress/C-XMk4RFM.png",
          "5*xpress/C-XMk4TSO.png",
          "xpress/C-XMk4DVT_R.png>xpress/C-XMk4DVT.png"
        ],
        "speed": 225,
        "track": "voie_beton.png",
        "reverse_composition": true,
        "background": {
          "name": "HLP",
          "service": "MLCC",
          "composition": ["mlcc/A-MLCCClass67_s.png", "mlcc/A-MLCCClass67.png"],
          "direction": "opposite",
          "speed": 100,
          "chance": 50,
          "delay": "random"
        }
      },
      {
        "route": ["Bruxelles", "Aalst", "Gent", "Aalter", "Brugge", "Oostende"],
        "detail": "E401 + Voitures allemandes + USI II",
        "countries": ["Belgique"],
        "composition": [
          "xpress/A-XE401.png>xpress/A-XE401_R.png",
          "xpress/C-XApmz123.png",
          "xpress/C-XAvmz109.png",
          "xpress/C-XUSI2A5B5.png",
          "xpress/C-XUSI2B5r.png",
          "3*xpress/C-XUSI2B10.png",
          "xpress/C-XBpmbdzf_R.png>xpress/C-XBpmbdzf.png"
        ],
        "speed": 160,
        "reverse_composition": true
      },
      {
        "route": ["Terneuzen", "Gent"],
        "detail": "UM IC3",
        "countries": ["Belgique", "Pays-Bas"],
        "composition": ["2*xpress/B-XIC3.png"],
        "speed": 160
      },
      {
        "route": ["Maastricht", "Liège", "Namur", "Charleroi", "La Louvière", "Mons", "Tournai", "Lille"],
        "detail": "BB 36000 + Corail VU",
        "countries": ["Belgique", "Pays-Bas", "France"],
        "composition": [
          "xpress/A-XBB36000.png",
          "3*xpress/C-XNG88A10.png",
          "xpress/C-XViaggioAR.png",
          "5*xpress/C-XVE2NB15.png"
        ],
        "speed": 160
      },
      {
        "composition": [
          "xpress/A-XRe464.png",
          "2*xpress/C-XECApm.png",
          "xpress/C-XViaggioAR.png",
          "4-5*xpress/C-XECBpm.png",
          "xpress/C-XVUIVBt_R.png>xpress/C-XVUIVBt.png",
          "xpress/A-XRE460.png",
          "xpress/C-XIC2000AD.png>xpress/C-XIC2000AD_R.png",
          "xpress/C-XIC2000A.png",
          "xpress/C-XIC2000BR.png",
          "3-4*xpress/C-XIC2000B.png",
          "xpress/C-XIC2000Bt_R.png>xpress/C-XIC2000Bt.png"
        ]
      },
      {
        "route": [
          "Valencia",
          "Castelló de la Plana",
          "Vinaròs",
          "Tarragona",
          "Vilafranca del Penedès",
          "Barcelona"
        ],
        "detail": "S-252 + Talgo VI",
        "countries": ["Espagne"],
        "composition": ["xpress/A-XS252.png", "xpress/C-XTalgoVI.png"],
        "speed": 200,
        "track": "voie_beton.png"
      },
      {
        "detail": "Rh 4010",
        "countries": ["Autriche"],
        "composition": ["xpress/B-X4010.png"],
        "speed": 150
      },
      {
        "name": "El Vasco / Le Basque / Euskara",
        "route": [
          "Bordeaux",
          "Dax",
          "Bayonne",
          "Biarritz",
          "Hendaye",
          "Irun",
          "Errenteria",
          "Donostia-San Sebastián",
          "Tolosa",
          "Beasain",
          "Zumarraga",
          "Pamplona-Iruña"
        ],
        "detail": "BB 8500 + Talgo VI",
        "countries": ["France"],
        "composition": ["xpress/A-XBB8500.png", "xpress/C-XTalgoVI.png"],
        "speed": 140,
        "variants": [
          {
            "speed": 60,
            "stop": {"at": "50%", "duration": 5, "loco_change": "xpress/A-XS252.png", "detach_count": 1},
            "station": {"at": "50%", "length": 7}
          },
          {
            "detail": "S-252 + Talgo VI",
            "countries": ["Espagne"],
            "composition": ["xpress/A-XS252.png", "xpress/C-XTalgoVI.png"],
            "speed": 110
          }
        ]
      },
      {
        "route": [
          "London",
          "Haddenham & Thame Parkway",
          "Bicester",
          "Banbury",
          "Leamington Spa",
          "Warwick",
          "Warwick Parkway",
          "Dorridge",
          "Solihull",
          "Birmingham"
        ],
        "detail": "Class 68 + Mk5A",
        "countries": ["Royaume-Uni"],
        "composition": ["xpress/A-XClass68.png", "xpress/C-XMk5A_R.png>xpress/C-XMk5A.png"],
        "speed": 160,
        "reverse_composition": true
      },
      {
        "route": ["Strasbourg", "Kehl", "Karlsruhe", "Heidelberg", "Mannheim"],
        "detail": "BR 181.2 / BB 20100 + Voitures Corail",
        "countries": ["France", "Allemagne"],
        "composition": [
          "SHUFFLE{xpress/A-XBR181.2.png, xpress/A-XBB20100_U.png>xpress/A-XBB20100_U_R.png}",
          "2-3*xpress/C-XCorailVTUA10.png",
          "0-1*xpress/C-XCorailVTUB5r.png>xpress/C-XCorailVTUB5r_R.png",
          "0-1*xpress/C-XCorailVTUB7PMR.png",
          "4-5*xpress/C-XCorailVTUB11.png"
        ],
        "speed": 160,
        "starting_speed": 120
      },
      {
        "route": ["Lille", "Tournai", "Enghien", "Bruxelles"],
        "detail": "HLE 13 +",
        "countries": ["France", "Belgique"],
        "composition": [
          "boreale/A-BLHLE13.png",
          "1-2*xpress/C-XAvmz109.png|xpress/C-XAvmz111.png|xpress/C-XCorailVUA9.png|xpress/C-XCorailVUA10.png",
          "SHUFFLE{xpress/C-XCorailVUA3B4r.png, xpress/C-XCorailVUA4B6.png}",
          "4-5*SHUFFLE{xpress/C-XVUIVB.png, xpress/C-XCorailVTUB11.png, xpress/C-XBpmz292.png, xpress/C-XBpmz295.png, xpress/C-XCorailVUB11.png}"
        ],
        "speed": 160,
        "track": "voie_beton.png",
        "background": {
          "service": "TransRegio",
          "composition": ["tr/B-TRETR521.png"],
          "direction": "opposite",
          "speed": 140,
          "chance": 60,
          "delay": "random"
        }
      },
      {
        "route": ["Orléans", "Vierzon"],
        "detail": "Z 2000",
        "countries": ["France"],
        "composition": ["1-2*xpress/B-XZ2000.png"],
        "speed": 200,
        "track": "voie_beton.png"
      },
      {
        "route": ["Nantes", "Angers", "Sablé-sur-Sarthe", "Le Mans"],
        "detail": "Z 24700",
        "countries": ["France"],
        "composition": ["1-3*xpress/B-XTER2NNG.png"],
        "speed": 200,
        "track": "voie_beton.png",
        "background": {
          "service": "HSX",
          "composition": ["hsx/B-HSXTGVM.png"],
          "direction": "opposite",
          "speed": 220,
          "chance": 60,
          "delay": "random"
        }
      },
      {
        "route": ["Paris", "Troyes", "Chaumont", "Vesoul", "Belfort", "Mulhouse"],
        "detail": "ICE TD",
        "countries": ["France"],
        "composition": [
          "xpress/B-XICETD.png",
          {"coupler": "ICETcouple.png", "bottom": 5, "overlap": 7},
          "xpress/B-XICETD.png"
        ],
        "speed": 170,
        "background": {
          "service": "TransRegio",
          "composition": ["1-2*tr/B-TRBR612.png"],
          "direction": "opposite",
          "speed": 160,
          "chance": 60
        }
      },
      {
        "route": ["Bologna", "Verona", "Vicenza", "Padona", "Venezia"],
        "detail": "E414 + Tronçon PSE",
        "countries": ["Italie"],
        "composition": [
          "xpress/A-XE414.png>xpress/A-XE414_R.png",
          "xpress/C-XTronçonTGVPSE.png",
          "xpress/A-XE414_R.png>xpress/A-XE414.png"
        ],
        "speed": 200,
        "background": {
          "name": "High Speed Cargo",
          "service": "MLCC",
          "composition": ["mlcc/B-MLCCTGVPSEF.png"],
          "direction": "opposite",
          "speed": 180,
          "chance": 30,
          "delay": "random"
        }
      },
      {
        "route": ["Arnhem", "Veenendaal", "Utrecht", "Amsterdam"],
        "detail": "BB 9400 + Tronçon PSE court",
        "countries": ["Pays-Bas"],
        "composition": [
          "xpress/A-XBB9400.png>xpress/A-XBB9400_R.png",
          "1-2*xpress/C-XTronçonTGVPSE_Court.png"
        ],
        "speed": 160
      }
    ],
    "Nocrail": [
      {
        "name": "Hambourg - Le Grau du Roi / Montpellier",
        "countries": ["Allemagne", "France"],
        "composition": [
          "nocrail/A-NRBR186.png",
          "2*nocrail/C-NRWLABmz76.94.png",
          "4*nocrail/C-NRVE2NSuperT2.png",
          "nocrail/C-NRWRmz88.png",
          "nocrail/C-NRCorailVUA9c9ux.png",
          "nocrail/C-NRCorailVUB10c10ux.png",
          "nocrail/C-NRCorailVUB7Suh.png",
          "nocrail/C-NRCorailVUA9c9ux.png"
        ],
        "direction": "R",
        "speed": 160,
        "variants": [
          {
            "name": "Hambourg - Le Grau du Roi / Montpellier (dissociation tranche Nimes - Le Grau du Roi)",
            "speed": 120,
            "stop": {"at": 3200, "duration": 3, "loco_change": "nocrail/A-NRD445.png", "detach_count": 10}
          },
          {
            "name": "Hambourg - Le Grau du Roi (tranche Nimes)",
            "composition": [
              "nocrail/A-NRD445.png",
              "nocrail/C-NRCorailVUB7Suh.png",
              "nocrail/C-NRCorailVUA9c9ux.png"
            ],
            "speed": 60
          }
        ]
      },
      {
        "name": "Calais - Perpignan",
        "countries": ["France"],
        "composition": ["nocrail/B-NRTGVPSEN.png"],
        "speed": 300,
        "track": "voie_beton.png"
      },
      {
        "name": "Paris - Briançon",
        "countries": ["France"],
        "composition": [
          "2*nocrail/A-NRD445.png",
          "2*nocrail/D-NRUass.png",
          "3-5*nocrail/C-NRCorailVUA9c9ux.png",
          "SHUFFLE{nocrail/C-NRWRmz88.png, nocrail/C-NRCorailVUB7Suh.png}",
          "4*nocrail/C-NRCorailVUB10c10ux.png"
        ],
        "speed": 100,
        "track": "voie_beton.png"
      },
      {
        "route": ["Strasbourg", "Dijon", "Lyon", "Clermont-Ferrand", "Bordeaux"],
        "detail": "BB 25500 + Class 43 + Mk4/Mk3",
        "countries": ["France"],
        "composition": [
          "nocrail/A-NRBB25500.png",
          "nocrail/A-NRClass43.png>nocrail/A-NRClass43_R.png",
          "4*nocrail/C-NRMk4NS.png",
          "nocrail/C-NRMk3RFM.png",
          "6*nocrail/C-NRMk3SLEP.png",
          "nocrail/A-NRClass43_R.png>nocrail/A-NRClass43.png"
        ],
        "speed": 200
      },
      {
        "name": "Amsterdam - Brest / Arcachon",
        "countries": ["Pays-Bas", "France"],
        "composition": [
          "nocrail/B-NRBmx.png>nocrail/B-NRBmx_R.png",
          "6*SHUFFLE{nocrail/C-NRWLABmz76.94.png, nocrail/C-NRWLABmz76.94_R.png}",
          "nocrail/B-NRBmx_R.png>nocrail/B-NRBmx.png",
          "nocrail/B-NRBmx.png>nocrail/B-NRBmx_R.png",
          "6*SHUFFLE{nocrail/C-NRWLABmz76.94.png, nocrail/C-NRWLABmz76.94_R.png}",
          "nocrail/B-NRBmx_R.png>nocrail/B-NRBmx.png"
        ],
        "speed": 200,
        "variants": [
          {
            "name": "Amsterdam - Brest / Arcachon (dissociation rame Paris - Arcachon)",
            "speed": 120,
            "stop": {"at": "45%", "duration": 5, "detach_count": 8}
          }
        ]
      },
      {
        "name": "Paris - Hendaye (via Toulouse)",
        "countries": ["France"],
        "composition": [
          "nocrail/B-NRmDDM.png>nocrail/B-NRmDDM_R.png",
          "6*nocrail/C-NRVE2NSuperT2.png",
          "nocrail/B-NRmDDM_R.png>nocrail/B-NRmDDM.png"
        ],
        "speed": 140
      },
      {
        "name": "Luxembourg - Hendaye (via Lyon)",
        "countries": ["Luxembourg", "France"],
        "composition": [
          "nocrail/A-NRBB20006.png",
          "2*nocrail/D-NRDDm915.png",
          "4*nocrail/C-NRUICFB8c.png",
          "nocrail/C-NRWRmz88.png",
          "4*nocrail/C-NRUICFVL.png",
          "nocrail/C-NRCorailVUB10c10ux.png"
        ],
        "speed": 100
      },
      {
        "name": "Glasgow - Strasbourg",
        "countries": ["Royaume-Uni", "France"],
        "composition": [
          "nocrail/A-NRClass92.png",
          "nocrail/C-NRMk3RFM.png",
          "4*nocrail/C-NRMk4NS.png",
          "nocrail/C-NRMk4NSvs.png",
          "6*nocrail/C-NRMk4NSvl.png"
        ],
        "speed": 140,
        "variants": [
          {
            "name": "Glasgow - Strasbourg (changement de locomotive)",
            "stop": {"at": "40%", "duration": 3, "loco_change": "nocrail/A-NRBB25500.png", "detach_count": 1}
          }
        ]
      },
      {
        "name": "Amsterdam - Dresden",
        "countries": ["Pays-Bas", "Allemagne"],
        "composition": [
          "SHUFFLE{boreale/A-BLVectronDM.png, boreale/A-BLEuroDual.png}",
          "nocrail/C-NRTalgoVI.png"
        ],
        "speed": 160
      },
      {
        "name": "Paris - Dusseldorf",
        "countries": ["France", "Allemagne"],
        "composition": [
          "nocrail/A-NRBR181.2.png",
          "5*nocrail/C-NRCorailVUA9c9ux.png",
          "nocrail/C-NRWRmz88.png",
          "4*nocrail/C-NRCorailVUB10c10ux.png",
          "nocrail/C-NRCorailVUB7Suh.png"
        ],
        "speed": 160
      },
      {
        "name": "Napoli - Bordeaux",
        "countries": ["Italie", "France"],
        "composition": [
          "nocrail/A-NRE464.png>nocrail/A-NRE464_R.png",
          "4*SHUFFLE{nocrail/C-NRCorailVUA9c9ux.png, nocrail/C-NRUICFVL.png, nocrail/C-NRMk3SLEP.png}",
          "nocrail/C-NRMk3RFM.png",
          "4*SHUFFLE{nocrail/C-NRUICFB8c.png, nocrail/C-NRCorailVUB10c10ux.png, nocrail/C-NRVE2NSuperT2.png}",
          "nocrail/C-NRCorailVUB7Suh.png"
        ],
        "speed": 140,
        "variants": [
          {
            "name": "Napoli - Bordeaux (changement de locomotive)",
            "stop": {"at": "40%", "duration": 3, "loco_change": "nocrail/A-NRBB36000.png", "detach_count": 1}
          }
        ]
      },
      {
        "route": [
          "København",
          "Hamburg",
          "Hannover",
          "Frankfurt",
          "Strasbourg",
          "Dijon",
          "Lyon",
          "Nîmes",
          "Montpellier",
          "Toulouse",
          "Bordeaux"
        ],
        "detail": "BB 36000 + Talgo VI",
        "countries": ["Danemark", "France", "Allemagne"],
        "composition": ["nocrail/A-NRBB36000.png", "nocrail/C-NRTalgoVI.png"],
        "speed": 160,
        "track": "voie_beton.png"
      },
      {
        "name": "Reggio de Calabre - Ljubljana",
        "countries": ["Italie"],
        "composition": [
          "nocrail/A-NRE464.png>nocrail/A-NRE464_R.png",
          "nocrail/C-NRTalgoVI.png",
          "nocrail/A-NRE464_R.png>nocrail/A-NRE464.png"
        ],
        "speed": 160
      },
      {
        "name": "Hendaye - Stuttgart",
        "countries": ["France", "Allemagne"],
        "composition": [
          "nocrail/A-NRBR181.2.png",
          "nocrail/A-NRClass43.png>nocrail/A-NRClass43_R.png",
          "5*nocrail/C-NRMk3SLEP.png",
          "nocrail/C-NRMk3RFM.png",
          "3*nocrail/C-NRMk4NS.png",
          "nocrail/A-NRClass43_R.png"
        ],
        "speed": 160,
        "variants": [
          {
            "composition": [
              "nocrail/A-NRClass43.png>nocrail/A-NRClass43_R.png",
              "5*nocrail/C-NRMk3SLEP.png",
              "nocrail/C-NRMk3RFM.png",
              "3*nocrail/C-NRMk4NS.png",
              "nocrail/A-NRClass43_R.png"
            ]
          }
        ]
      },
      {
        "name": "Nordstern",
        "route": [
          "Edinburgh",
          "York",
          "Doncaster",
          "Peterborough",
          "London",
          "Lille",
          "Bruxelles",
          "Antwerp",
          "Rotterdam",
          "Amsterdam",
          "Bremen",
          "Hamburg"
        ],
        "detail": "Class 92 (→ Lille) / BR 186 (Lille →) + UIC-F + Mk3 + Mk4",
        "countries": ["Royaume-Uni", "France"],
        "composition": [
          "nocrail/A-NRClass92.png",
          "5*nocrail/C-NRUICFVL.png",
          "nocrail/C-NRMk3RFM.png",
          "4*nocrail/C-NRUICFB8c.png",
          "nocrail/C-NRMk4NSvs.png",
          "2*nocrail/C-NRMk4NSvl.png"
        ],
        "speed": 140,
        "variants": [
          {
            "countries": ["Pays-Bas", "Allemagne", "Belgique", "France"],
            "stop": {"at": "40%", "duration": 3, "loco_change": "nocrail/A-NRBR186.png", "detach_count": 1}
          }
        ]
      },
      {
        "route": [
          "Brest",
          "Rennes",
          "Le Mans",
          "Paris",
          "Strasbourg",
          "Karlsruhe",
          "Stuttgart",
          "Nürnberg",
          "Leipzig",
          "Berlin"
        ],
        "detail": "UM TGV PSE Tritension Nocturne",
        "countries": ["France", "Allemagne"],
        "composition": ["nocrail/B-NRTGVPSEN.png", {"coupler": "TGVcouple.png"}, "nocrail/B-NRTGVPSEN.png"],
        "speed": 300,
        "track": "voie_beton.png"
      }
    ],
    "TransRegio": [
      {
        "route": [
          "Strasbourg",
          "Kehl",
          "Offenburg",
          "Lahr",
          "Emmendingen",
          "Freiburg",
          "Bad Krozingen",
          "Müllheim",
          "Weil am Rhein",
          "Basel"
        ],
        "detail": "BB 20200 + DBvq",
        "countries": ["France", "Allemagne", "Suisse"],
        "composition": [
          "tr/A-TRBB20200_V.png",
          "2*tr/C-TRDBvq_R.png>tr/C-TRDBvq.png|tr/C-TRDBvq2s_R.png>tr/C-TRDBvq2s.png"
        ],
        "speed": 100,
        "reverse_composition": true,
        "stop": {"at": 1500, "duration": 3}
      },
      {
        "composition": ["1-3*tr/B-TRValado_2C.png|tr/B-TRValado_3C.png"],
        "speed": 100
      },
      {
        "route": [
          "Manchester",
          "Salford Crescent",
          "Eccles",
          "Patricroft",
          "Urmston",
          "Chassen Road",
          "Flixton",
          "Humphrey Park",
          "Trafford Park",
          "West Kirby"
        ],
        "detail": "Class 377/7",
        "countries": ["Royaume-Uni"],
        "composition": ["2*tr/B-TRClass377.7.png"],
        "speed": 160
      },
      {
        "route": ["Liège", "Flémalle", "Huy", "Andenne", "Namur", "Gembloux", "Fleurus", "Charleroi"],
        "detail": "ETR 521",
        "countries": ["Belgique"],
        "composition": ["2*tr/B-TRETR521.png"],
        "speed": 160
      },
      {
        "composition": ["1-2*tr/B-TRRSp1.png"],
        "speed": 100
      },
      {
        "composition": ["1-4*tr/B-TRZ23000.png"],
        "speed": 100
      },
      {
        "composition": ["1-2*tr/B-TRBR798.png", "0-1*tr/C-TRVB141.png"],
        "speed": 100
      },
      {
        "composition": [
          "tr/A-TRBB73000_U.png>tr/A-TRBB73000_U_R.png",
          "3-5*tr/C-TRDPCnB.png",
          "0-1*tr/C-TRDPCnAB.png",
          "tr/C-TRDPCnpB_R.png>tr/C-TRDPCnpB.png"
        ],
        "speed": 140
      },
      {
        "composition": ["2*tr/B-TRAMR.png"],
        "speed": 140
      },
      {
        "composition": ["1-2*tr/B-TRBR640.png"],
        "speed": 100
      },
      {
        "route": [
          "Cuneo",
          "Borgo San Dalmazzo",
          "Robilante",
          "Vernante",
          "Limone Piemonte",
          "Vievola",
          "Saint-Dalmas-de-Tende",
          "Fontan-Saorge",
          "Breil-sur-Roya",
          "Sospel",
          "L'Escarène",
          "Peille",
          "Nice"
        ],
        "detail": "ER 20 + N-wagen",
        "countries": ["France", "Italie"],
        "composition": [
          "tr/A-TROER20.png",
          "0-2*tr/C-TRNWAB.png",
          "2-4*tr/C-TRNWB.png",
          "tr/C-TRNWBdnrzf_R.png>tr/C-TRNWBdnrzf.png"
        ],
        "speed": 140
      },
      {
        "route": [
          "Bremerhaven",
          "Lunestedt",
          "Stubben",
          "Lübberstedt",
          "Oldenbüttel",
          "Osterholz-Scharmbeck",
          "Ritterhude",
          "Bremen"
        ],
        "detail": "BR 143 + RIO",
        "countries": ["Allemagne"],
        "composition": ["tr/A-TRBR143.png", "tr/C-TRRIO_R.png>tr/C-TRRIO.png"],
        "speed": 80,
        "reverse_composition": true,
        "stop": {"at": 500, "duration": 3}
      },
      {
        "composition": ["tr/B-TRBR670.png"],
        "speed": 100,
        "track": "voie_beton.png"
      },
      {
        "composition": ["1-3*tr/B-TRBR620.png"],
        "speed": 140
      },
      {
        "composition": ["1-3*tr/B-TRClass150.png"],
        "speed": 140
      },
      {
        "route": [
          "Harlech",
          "Tygwyn",
          "Talsarnau",
          "Llandecwyn",
          "Penrhyndeudraeth",
          "Minffordd",
          "Porthmadog",
          "Criccieth",
          "Penychain",
          "Abererch",
          "Pwllheli"
        ],
        "detail": "Class 132",
        "countries": ["Royaume-Uni"],
        "composition": ["1-3*tr/B-TRClass132.png"],
        "speed": 61,
        "stop": {"at": "50%", "duration": 5},
        "station": {"at": "60%", "length": 3},
        "background": {
          "composition": ["tr/B-TRClass150.png"],
          "speed": 80,
          "chance": 50,
          "start_stationary": {"at": "50%"}
        }
      },
      {
        "composition": ["2*tr/B-TRBR515.png"],
        "speed": 72
      },
      {
        "route": ["Edinburgh", "Linlithgow", "Falkirk", "Glasgow"],
        "detail": "Class 377/7",
        "countries": ["Royaume-Uni"],
        "composition": ["tr/B-TRClass377.7.png"]
      },
      {
        "route": ["London", "Woking", "Guildford", "Haslemere", "Petersfield", "Havant", "Portsmouth"],
        "detail": "UM Class 377/3",
        "countries": ["Royaume-Uni"],
        "composition": ["3*tr/B-TRClass377.3.png"]
      },
      {
        "route": [
          "Exeter",
          "Dawlish",
          "Teignmouth",
          "Totnes",
          "Ivybridge",
          "Plymouth",
          "Liskeard",
          "Bodmin",
          "St Austell",
          "Truro",
          "Redruth",
          "Camborne",
          "Penzance"
        ],
        "detail": "Class 57 + Mk2",
        "countries": ["Royaume-Uni"],
        "composition": [
          "tr/A-TRClass57.png",
          "tr/C-TRMk2FO.png",
          "3*tr/C-TRMk2TSO.png",
          "tr/C-TRMk2DBSO_R.png>tr/C-TRMk2DBSO.png"
        ],
        "reverse_composition": true
      },
      {
        "route": [
          "Montpellier",
          "Frontignan",
          "Sète",
          "Agde",
          "Béziers",
          "Narbonne",
          "Port-la-Nouvelle",
          "Leucate La Franqui",
          "Salses",
          "Rivesaltes",
          "Perpignan"
        ],
        "detail": "Z 7100 + remorques (rénovées)",
        "countries": ["France"],
        "composition": [
          "tr/B-TRZ7100PRD.png>tr/B-TRZ7100PRD_R.png",
          "4*tr/C-TRZR27100PRD.png>tr/C-TRZR27100PRD_R.png",
          "tr/B-TRZ7100PRD_R.png>tr/B-TRZ7100PRD.png"
        ],
        "speed": 140
      },
      {
        "name": "Sauvetage X 73500",
        "detail": "BB 63000 + X 73500",
        "composition": ["tr/A-TRBB63000.png", "tr/B-TROX73500.png"],
        "speed": 80
      },
      {
        "name": "Grand-mère Express",
        "route": [
          "Bordeaux",
          "Bruges",
          "Blanquefort",
          "Parempuyre",
          "Ludon",
          "Macau",
          "Margaux",
          "Moulis-Listrac",
          "Pauillac",
          "Lesparre",
          "Soulac-sur-Mer",
          "Le Verdon",
          "Pointe de Grave"
        ],
        "detail": "BB 300 + Voitures diverses",
        "countries": ["France"],
        "composition": [
          "tr/A-TRBB300.png",
          "tr/C-TRBbd499.png",
          "tr/C-TRB29-30.png",
          "tr/C-TRUICYBA.png",
          "tr/C-TRUICB7D.png"
        ],
        "speed": 80,
        "variants": [
          {
            "detail": "BB 300 + USI/UIC",
            "countries": ["France"],
            "composition": [
              "ccfm/CCFM1958-A-BB300.png",
              "2*ccfm/CCFM1958-C-UICB10.png",
              "ccfm/CCFM1958-C-USI61B10t.png",
              "ccfm/CCFM1958-C-UICA9.png"
            ]
          }
        ]
      },
      {
        "route": [
          "Vierzon",
          "Reuilly",
          "Sainte-Lizaigne",
          "Issoudun",
          "Neuvy-Pailloux",
          "Châteauroux",
          "Argenton-Sur-Creuse",
          "Eguzon",
          "Saint-Sébastien",
          "La Souterraine",
          "Saint-Sulpice-Laurière",
          "La Jonchere",
          "Ambazac",
          "Limoges"
        ],
        "detail": "Z 5500 + Remorques",
        "countries": ["France"],
        "composition": [
          "tr/B-TRZ5500.png",
          "2-3*SHUFFLE{tr/C-TRXR6000.png, tr/C-TRXR6100.png}",
          "tr/C-TRXRx6200_R.png>tr/C-TRXRx6200.png"
        ],
        "speed": 140,
        "decor": "cat1500V.png",
        "reverse_composition": true,
        "background": {
          "name": "Limoges - Orléans",
          "service": "Xpress",
          "composition": [
            "xpress/A-XBB7200.png",
            "2*xpress/C-XCorailVTUA10.png",
            "xpress/C-XCorailVTUA5B5.png",
            "2*xpress/C-XCorailVTUB11.png",
            "xpress/C-XCorailVUB11.png",
            "xpress/C-XCorailVTUB11.png"
          ],
          "direction": "opposite",
          "speed": 160,
          "chance": 40,
          "delay": "random"
        }
      },
      {
        "route": [
          "Limoges",
          "Pierre-Buffiere",
          "Uzerche",
          "Allassac",
          "Brive-La-Gaillarde",
          "Souillac",
          "Gourdon",
          "Cahors",
          "Lalbenque",
          "Caussade",
          "Albias",
          "Montauban"
        ],
        "detail": "Mat'54",
        "countries": ["France"],
        "composition": ["2*tr/B-TRMat54.png"],
        "speed": 140,
        "decor": "cat1500V.png",
        "background": {
          "composition": ["2*tr/B-TRMat54.png"],
          "direction": "opposite",
          "speed": 140,
          "chance": 50,
          "delay": "random"
        }
      },
      {
        "name": "Train Jaune (basse saison)",
        "route": [
          "Villefranche - Vernet-les-Bains",
          "Serdinya",
          "Joncet",
          "Olette - Canaveilles les Bains",
          "Nyer",
          "Thuès - Les Bains",
          "Thuès Carença",
          "Fontpédrouse - Saint-Thomas-Les-Bains",
          "Sauto",
          "Planès",
          "Mont-Louis - La Cabanasse",
          "Bolquère - Eyne",
          "Font-Romeu-Odeillo-Via",
          "Estavar",
          "Saillagouse",
          "Err",
          "Sainte-Léocadie",
          "Osséja",
          "Bourg-Madame",
          "Ur Les Escaldes",
          "Enveitg - Bena Fanes",
          "Latour-de-Carol"
        ],
        "detail": "Z 150",
        "countries": ["France"],
        "composition": ["1-2*tr/MB-TRZ150.png"],
        "speed": 40,
        "decor": "3R.png"
      },
      {
        "name": "Train Jaune (basse saison)",
        "route": [
          "Villefranche - Vernet-les-Bains",
          "Serdinya",
          "Joncet",
          "Olette - Canaveilles les Bains",
          "Nyer",
          "Thuès - Les Bains",
          "Thuès Carença",
          "Fontpédrouse - Saint-Thomas-Les-Bains",
          "Sauto",
          "Planès",
          "Mont-Louis - La Cabanasse",
          "Bolquère - Eyne",
          "Font-Romeu-Odeillo-Via",
          "Estavar",
          "Saillagouse",
          "Err",
          "Sainte-Léocadie",
          "Osséja",
          "Bourg-Madame",
          "Ur Les Escaldes",
          "Enveitg - Bena Fanes",
          "Latour-de-Carol"
        ],
        "detail": "Z 150",
        "countries": ["France"],
        "composition": ["tr/MB-TRZ100.png", "0-1*tr/MC-TRZR20000.png", "tr/MB-TRZ100.png"],
        "speed": 40,
        "decor": "3R.png"
      },
      {
        "route": [
          "Zaragoza",
          "Miraflores",
          "Villanueva de Gállego",
          "Tardienta",
          "Huesca",
          "Ayerbe",
          "Riglos",
          "Santa María y La Peña",
          "Anzánigo",
          "Caldearenas-Aquilué",
          "Sabiñánigo",
          "Jaca",
          "Castiello-Pueblo",
          "Villanúa",
          "Canfranc"
        ],
        "detail": "S-594",
        "countries": ["Espagne"],
        "composition": ["1-2*tr/B-TRS594.png"]
      },
      {
        "name": "Train Jaune",
        "route": [
          "Villefranche - Vernet-les-Bains",
          "Serdinya",
          "Joncet",
          "Olette - Canaveilles les Bains",
          "Nyer",
          "Thuès - Les Bains",
          "Thuès Carença",
          "Fontpédrouse - Saint-Thomas-Les-Bains",
          "Sauto",
          "Planès",
          "Mont-Louis - La Cabanasse",
          "Bolquère - Eyne",
          "Font-Romeu-Odeillo-Via",
          "Estavar",
          "Saillagouse",
          "Err",
          "Sainte-Léocadie",
          "Osséja",
          "Bourg-Madame",
          "Ur Les Escaldes",
          "Enveitg - Bena Fanes",
          "Latour-de-Carol"
        ],
        "detail": "Z 100 + Remorques",
        "countries": ["France"],
        "composition": [
          "tr/MB-TRTJZ100_R.png>tr/MB-TRTJZ100.png",
          "1-2*SHUFFLE{tr/MC-TRTJZR20000Nord.png>tr/MC-TRTJZR20000Nord_R.png, tr/MC-TRTJZR20000.png>tr/MC-TRTJZR20000_R.png}",
          "1-2*SHUFFLE{tr/MC-TRTJZR20000Baladeuses.png>tr/MC-TRTJZR20000Baladeuses_R.png, tr/MC-TRTJZR20000Baladeuses_R.png>tr/MC-TRTJZR20000Baladeuses.png}",
          "1-2*SHUFFLE{tr/MC-TRTJZR20000_R.png>tr/MC-TRTJZR20000.png, tr/MC-TRTJZR20000Nord_R.png>tr/MC-TRTJZR20000Nord.png, tr/MC-TRTJZR20000Nord.png>tr/MC-TRTJZR20000Nord_R.png, tr/MC-TRTJZR20000.png>tr/MC-TRTJZR20000_R.png}",
          "1-2*SHUFFLE{tr/MB-TRTJZ100.png>tr/MB-TRTJZ100_R.png, tr/MB-TRTJZ100_R.png>tr/MB-TRTJZ100.png}"
        ],
        "speed": 40,
        "decor": "3R.png",
        "reverse_composition": true
      },
      {
        "detail": "ABDe 4/4 + VU II + Fourgon postal",
        "countries": ["Suisse"],
        "composition": [
          "tr/B-TRABDe44.png",
          "2*tr/C-TRVUIIB.png",
          "mlup/D-MLUPZ350.png>mlup/D-MLUPZ350_R.png"
        ]
      }
    ],
    "Vivarail": [
      {
        "name": "Benelux",
        "route": ["Amsterdam", "Rotterdam", "Antwerp", "Bruxelles", "Liège", "Luxembourg"],
        "detail": "Série 1600 Benelux + Voitures Grand Confort",
        "countries": ["Pays-Bas", "Luxembourg", "Belgique"],
        "composition": [
          "vivarail/A-VNS1600BNL.png",
          "5*vivarail/C-VA2t6u.png",
          "vivarail/C-VA3rtux.png",
          "4*vivarail/C-VA9½tu.png",
          "vivarail/C-VB5Dux_R.png>vivarail/C-VB5Dux.png"
        ],
        "speed": 180,
        "reverse_composition": true
      },
      {
        "route": ["Strasbourg", "Paris", "Lille", "London"],
        "detail": "e300",
        "countries": ["France", "Royaume-Uni"],
        "composition": ["vivarail/B-Ve300.png"],
        "speed": 300,
        "track": "voie_beton.png"
      },
      {
        "route": ["Bruxelles", "Lille", "Paris", "Le Mans", "Rennes"],
        "detail": "TGV PBA",
        "countries": ["France", "Belgique"],
        "composition": ["vivarail/B-VTGVPBA.png"],
        "speed": 320,
        "track": "voie_beton.png",
        "reverse_composition": true
      },
      {
        "route": ["Roma", "Firenze", "Bologna", "Milano", "Zürich", "Basel", "Strasbourg"],
        "detail": "TGV PBKA",
        "countries": ["Italie", "Suisse", "France"],
        "composition": ["vivarail/B-VTGVPBKA.png", {"coupler": "TGVcouple.png"}, "vivarail/B-VTGVPBKA.png"],
        "speed": 160
      }
    ],
    "Frail": [
      {
        "name": "Perpignan",
        "countries": ["France"],
        "composition": ["2-3*frail/B-FRMS61.png"],
        "speed": 100
      },
      {
        "name": "Nîmes",
        "countries": ["France"],
        "composition": ["2*frail/B-FRProtos.png"],
        "speed": 140,
        "stop": {"at": 1800, "duration": 3}
      },
      {
        "name": "Saint-Etienne",
        "countries": ["France"],
        "composition": ["2*frail/B-FRB83500.png"],
        "speed": 160
      },
      {
        "name": "Tours",
        "detail": "BB 25500 + VR2N",
        "countries": ["France"],
        "composition": [
          "frail/C-FRVB2N_Bx.png>frail/C-FRVB2N_Bx_R.png",
          "3-5*frail/C-FRVB2N_B.png",
          "frail/A-FRBB25500.png"
        ],
        "reverse_composition": true
      },
      {
        "name": "Clermont-Ferrand",
        "detail": "BR 245 + DoSto",
        "countries": ["France"],
        "composition": [
          "frail/C-FRDBbzfa761.2.png>frail/C-FRDBbzfa761.2_R.png",
          "2-3*frail/C-FRDBZa751.0.png",
          "frail/A-FRBR245.png"
        ]
      }
    ],
    "Urbahn": [
      {
        "name": "Lausanne",
        "detail": "Re 450",
        "countries": ["Suisse"],
        "composition": ["2*urbahn/B-UBRe450NDW.png|urbahn/B-UBRe450NDW_R.png"],
        "speed": 130
      },
      {
        "name": "Innsbruck",
        "detail": "Rh 4024",
        "countries": ["Autriche"],
        "composition": ["2*urbahn/B-UBatRh4024.png"]
      },
      {
        "name": "Stuttgart",
        "detail": "BR 143 + DoSto",
        "countries": ["Allemagne"],
        "composition": [
          "urbahn/A-UBBR143.png",
          "1-5*urbahn/C-UBDBZa751.0.png",
          "urbahn/C-UBDBbzfa761.2_R.png>urbahn/C-UBDBbzfa761.2.png"
        ]
      }
    ],
    "Intracity": [
      {
        "name": "Limoges",
        "detail": "RegioShuttle 1",
        "countries": ["France"],
        "composition": ["1-2*intracity/B-ICRS1.png"],
        "speed": 80,
        "reverse_departure": true,
        "stop": {"at": 1200, "duration": 5}
      },
      {
        "name": "Poitiers - Futuroscope",
        "detail": "Bem 550",
        "countries": ["France"],
        "composition": ["2*intracity/B-ICBem550.png"],
        "direction": "L",
        "speed": 100,
        "reverse_departure": true,
        "stop": {"at": 260, "duration": 5}
      },
      {
        "name": "Reims",
        "route": ["Reims", "Franchet d'Esperey", "Reims Maison Blanche", "Champagne-Ardenne TGV"],
        "countries": ["France"],
        "composition": ["2*intracity/B-IC250.png"],
        "direction": "L",
        "speed": 100,
        "stop": {"at": "22%", "duration": 5},
        "station": {"at": "20%", "length": 3},
        "background": {
          "composition": ["2*intracity/B-IC250.png"],
          "direction": "R",
          "speed": 60,
          "start_stationary": {"at": "20%", "duration": 3}
        }
      },
      {
        "name": "Avignon",
        "detail": "TTFS",
        "countries": ["France"],
        "composition": ["intracity/B-ICTTFS.png"],
        "speed": 100
      },
      {
        "name": "London",
        "countries": ["Royaume-Uni"],
        "composition": ["2*intracity/B-ICClass482.png"],
        "speed": 80,
        "decor": "3R.png"
      }
    ],
    "SanGo!": [
      {
        "name": "Grandes Lignes",
        "route": ["Nîmes", "Avignon", "Orange", "Montélimar", "Valence"],
        "detail": "BB 9200 + Corail VTU",
        "countries": ["France"],
        "composition": [
          "SHUFFLE{sango/A-SanGoBB9300.png, sango/A-SanGoBB9200.png, sango/A-SanGoBB9200_site.png}",
          "0-1*sango/C-SanGoCorailMC76.png",
          "5-6*SHUFFLE{sango/C-SanGoCorailVTU_site.png, sango/C-SanGoCorailVTU.png, sango/C-SanGoCorailVU_site.png, sango/C-SanGoCorailVU.png}",
          "sango/C-SanGoCorailVTUB10r.png",
          "sango/C-SanGoCorailVUB6Dux_R.png>sango/C-SanGoCorailVUB6Dux.png"
        ],
        "speed": 160,
        "decor": "cat1500V.png",
        "reverse_composition": true,
        "background": {
          "service": "MLUP",
          "composition": [
            "mlup/B-MLUPmP3000.png",
            "0-3*SHUFFLE{mlup/D-MLUPHbbkkss.png, mlup/D-MLUPZ350.png>mlup/D-MLUPZ350_R.png}"
          ],
          "speed": 120,
          "chance": 50,
          "delay": "random"
        }
      },
      {
        "composition": [
          "sango/A-SanGoBB67400.png",
          "0-1*sango/C-SanGoCorailMC76.png",
          "3-4*SHUFFLE{sango/C-SanGoCorailVTU_site.png, sango/C-SanGoCorailVTU.png, sango/C-SanGoCorailVU_site.png, sango/C-SanGoCorailVU.png}",
          "sango/C-SanGoCorailVTUB10r.png"
        ],
        "speed": 140
      },
      {
        "name": "Grandes Lignes",
        "route": ["Clermont-Ferrand", "Ussel", "Brive-la-Gaillarde", "Cahors", "Montauban", "Toulouse"],
        "detail": "CC 72000 + Corail",
        "countries": ["France"],
        "composition": [
          "sango/A-SanGoCC72100.png",
          "sango/C-SanGoCorailMC76.png",
          "sango/C-SanGoCorailVTUB10r.png",
          "5-7*SHUFFLE{sango/C-SanGoCorailVTU_site.png, sango/C-SanGoCorailVTU.png, sango/C-SanGoCorailVU_site.png, sango/C-SanGoCorailVU.png}"
        ],
        "speed": 160
      },
      {
        "name": "Régional",
        "route": [
          "Clermont-Ferrand",
          "Clermont La Pardieu",
          "Issoire",
          "Le Breuil-sur-Couze",
          "Brassac-les-Mines - Sainte-Florine",
          "Arvant",
          "Massiac - Blesle",
          "Neussargues",
          "Murat",
          "Le Lioran",
          "Vic-sur-Cère",
          "Aurillac"
        ],
        "detail": "X 2200 + remorques",
        "countries": ["France"],
        "composition": [
          "sango/B-SanGoX2200.png",
          "1-2*sango/C-SanGoXR6100.png",
          "sango/C-SanGoXRx6200_R.png>sango/C-SanGoXRx6200.png"
        ],
        "speed": 120,
        "reverse_composition": true,
        "starting_speed": 75
      },
      {
        "name": "Régional",
        "route": [
          "Nîmes",
          "Saint-Cézaire",
          "Générac",
          "Beauvoisin",
          "Vauvert",
          "Le Cailar",
          "Aimargues",
          "Saint-Laurent-D'aigouze",
          "Aigues-Mortes",
          "Le Grau-du-Roi"
        ],
        "detail": "X 2200 + Remorques",
        "countries": ["France"],
        "composition": [
          "sango/B-SanGoX2200.png",
          "2*sango/C-SanGoXR6100PRD.png",
          "sango/C-SanGoXRx6200PRD_R.png>sango/C-SanGoXRx6200PRD.png"
        ],
        "speed": 60,
        "reverse_composition": true
      },
      {
        "name": "Régional",
        "route": [
          "Perpignan",
          "Le Soler",
          "Saint-Féliu-d'Avall",
          "Millas",
          "Ille-sur-Têt",
          "Vinça",
          "Marquixanes",
          "Prades - Molitg-les-Bains",
          "Ria",
          "Villefranche - Vernet-les-Bains"
        ],
        "countries": ["France"],
        "composition": ["2-3*sango/B-SanGoZ7300.png"],
        "speed": 100,
        "stop": {"at": "40%", "duration": 5},
        "station": {"at": "50%", "length": 4, "building": "3-BV_PLM_4e.png", "building_x": 300}
      },
      {
        "composition": [
          "SHUFFLE{sango/A-SanGoBB67400.png, sango/A-SanGoBB8500.png}",
          "1-2*SHUFFLE{sango/C-SanGoRRR_R.png>sango/C-SanGoRRR.png, sango/C-SanGoRIO88_R.png>sango/C-SanGoRIO88.png, sango/C-SanGoRIO_R.png>sango/C-SanGoRIO.png}"
        ],
        "speed": 120,
        "reverse_composition": true
      },
      {
        "name": "Régional",
        "route": [
          "Nîmes",
          "Nîmes Pont du Gard",
          "Tarascon",
          "Arles",
          "Saint-Martin-de-Crau",
          "Miramas",
          "Vitrolles",
          "Marseille"
        ],
        "detail": "BB 8500 + N-Wagen",
        "countries": ["France"],
        "composition": [
          "sango/A-SanGoBB8500.png",
          "4-6*sango/C-SanGoNWB.png",
          "sango/C-SanGoNWBdnrzf_R.png>sango/C-SanGoNWBdnrzf.png"
        ],
        "speed": 140,
        "decor": "cat1500V.png",
        "reverse_composition": true,
        "background": {
          "service": "Frail",
          "composition": ["1-2*frail/B-FRZ7300R.png"],
          "direction": "opposite",
          "speed": 80,
          "chance": 60,
          "delay": "random"
        }
      },
      {
        "name": "TGV",
        "route": ["Lyon", "Valence", "Nîmes", "Montpellier", "Béziers", "Narbonne", "Carcassonne", "Toulouse"],
        "detail": "TGV PSE",
        "countries": ["France"],
        "composition": ["sango/B-SanGoTGVPSE.png", {"coupler": "TGVcouple.png"}, "sango/B-SanGoTGVPSE.png"],
        "speed": 160
      },
      {
        "name": "TGV",
        "route": ["Montpellier", "Nîmes", "Valence", "Lyon", "Paris"],
        "detail": "TGV PSE",
        "countries": ["France"],
        "composition": [
          "SHUFFLE{sango/B-SanGoTGVPSE_H.png, sango/B-SanGoTGVPSE.png}",
          {"coupler": "TGVcouple.png"},
          "sango/B-SanGoTGVPSE.png"
        ],
        "speed": 300,
        "track": "voie_beton.png",
        "background": {
          "name": "Paris - Marseille",
          "service": "HSX",
          "composition": ["hsx/B-HSXTGVDuplex.png", {"coupler": "TGVcouple.png"}, "hsx/B-HSXTGVDuplex.png"],
          "direction": "opposite",
          "speed": 320,
          "chance": 50,
          "delay": "random"
        }
      }
    ],
    "CFP": [
      {
        "route": ["Arreau-Cadéac", "Sarrancolin", "Hèches", "La Barthe-Azevac", "Lannemezan"],
        "detail": "Z 7100",
        "countries": ["France"],
        "composition": ["1-2*cfp/B-CFPZ7100.png>cfp/B-CFPZ7100_R.png"],
        "speed": 140
      },
      {
        "route": ["Foix", "Saint-Girons", "Salies-du-Salat", "Boussens"],
        "detail": "Aln 776 + Remorques",
        "countries": ["France"],
        "composition": [
          "cfp/B-CFPALn776.png>cfp/B-CFPALn776_R.png",
          "0-1*cfp/C-CFPXR6100.png",
          "cfp/C-CFPBbd499.png",
          "0-1*cfp/B-CFPALn776.png>cfp/B-CFPALn776_R.png"
        ],
        "speed": 70
      },
      {
        "route": ["Elne", "Le Boulou", "Céret", "Amélie-les-Bains", "Arles-sur-Tech"],
        "detail": "Z 7100 + Remorques",
        "countries": ["France"],
        "composition": [
          "SHUFFLE{cfp/B-CFPZ7100.png, cfp/B-CFPZ7100_R.png}",
          "0-2*cfp/C-CFPXR6100.png",
          "cfp/C-CFPBbd499.png",
          "cfp/B-CFPZ7100_R.png>cfp/B-CFPZ7100.png"
        ],
        "speed": 120
      },
      {
        "name": "Fret de proximité Ariège",
        "detail": "G 1000 + Laais",
        "countries": ["France"],
        "composition": ["cfp/A-CFPG1000.png", "3-6*cfp/D-CFPLaais.png"],
        "speed": 100
      },
      {
        "name": "Acheminement",
        "composition": [
          "cfp/A-CFPG1000.png",
          "1-2*cfp/B-CFPALn776.png>cfp/B-CFPALn776_R.png",
          "1-3*cfp/C-CFPXR6100.png"
        ],
        "speed": 100
      }
    ],
    "MLCC": [
      {
        "name": "Triage",
        "detail": "Rh 1064 + Wagons trémie",
        "countries": ["Autriche"],
        "composition": ["mlcc/A-MLCCRh1064.png", "3-8*SHUFFLE{mlcc/D-MLCCFcs6541.png}"],
        "speed": 80
      },
      {
        "composition": ["mlcc/A-MLCCTmII_2.png", "0-2*mlcc/D-MLCCUerdingen30m3.png"],
        "speed": 30
      },
      {
        "detail": "2CC2 61000 + Trémies",
        "countries": ["Allemagne"],
        "composition": ["mlcc/A-MLCC2CC261000.png", "10-18*mlcc/D-MLCCFalrrs152.png"],
        "speed": 100
      },
      {
        "name": "Coils",
        "detail": "Bâchés",
        "countries": ["Allemagne"],
        "composition": [
          "SHUFFLE{mlcc/A-MLCCBR152.png, mlcc/A-MLCCBR156.png, mlcc/A-MLCCBR186.png, mlcc/A-MLCCBR189.png, mlcc/A-MLCCBR240.png, mlcc/A-MLCCBR285.png, mlcc/A-MLCCCC65500.png, mlcc/A-MLCCRh1110.5.png}",
          "16-24*SHUFFLE{mlcc/D-MLCC_PGS58_Blanc.png, mlcc/D-MLCC_PGS58_Bleu.png, mlcc/D-MLCC_PGS58_BleuMarine.png, mlcc/D-MLCC_PGS58_Cyan.png, mlcc/D-MLCC_PGS58_Fuschia.png, mlcc/D-MLCC_PGS58_Gris.png, mlcc/D-MLCC_PGS58_Jaune.png, mlcc/D-MLCC_PGS58_Marron.png, mlcc/D-MLCC_PGS58_Noir.png, mlcc/D-MLCC_PGS58_Orange.png, mlcc/D-MLCC_PGS58_Pourpre.png, mlcc/D-MLCC_PGS58_Rose.png, mlcc/D-MLCC_PGS58_Rouge.png, mlcc/D-MLCC_PGS58_Vert.png, mlcc/D-MLCC_PGS58_VertForet.png, mlcc/D-MLCC_PGS58_Violet.png, mlcc/D-MLCC_PS58_Blanc.png, mlcc/D-MLCC_PS58_Bleu.png, mlcc/D-MLCC_PS58_BleuMarine.png, mlcc/D-MLCC_PS58_Cyan.png, mlcc/D-MLCC_PS58_Fuschia.png, mlcc/D-MLCCS58_Orange.png, mlcc/D-MLCCS58_Noir.png, mlcc/D-MLCCS58_Marron.png, mlcc/D-MLCCS58_Jaune.png, mlcc/D-MLCCS58_Gris.png, mlcc/D-MLCCS58_Fuschia.png, mlcc/D-MLCCS58_Cyan.png, mlcc/D-MLCCS58_BleuMarine.png, mlcc/D-MLCCS58_Bleu.png, mlcc/D-MLCCS58_Blanc.png, mlcc/D-MLCC_PS58_Violet.png, mlcc/D-MLCC_PS58_VertForet.png, mlcc/D-MLCC_PS58_Vert.png, mlcc/D-MLCC_PS58_Rouge.png, mlcc/D-MLCC_PS58_Rose.png, mlcc/D-MLCC_PS58_Pourpre.png, mlcc/D-MLCC_PS58_Orange.png, mlcc/D-MLCC_PS58_Noir.png, mlcc/D-MLCC_PS58_Marron.png, mlcc/D-MLCC_PS58_Jaune.png, mlcc/D-MLCC_PS58_Gris.png, mlcc/D-MLCCS58_Pourpre.png, mlcc/D-MLCCS58_Rose.png, mlcc/D-MLCCS58_Rouge.png, mlcc/D-MLCCS58_Vert.png, mlcc/D-MLCCS58_VertForet.png, mlcc/D-MLCCS58_Violet.png}"
        ],
        "speed": 100
      },
      {
        "composition": ["mlcc/A-MLCCBR204.png", "10-13*mlcc/D-MLCCZans.png"],
        "speed": 100
      },
      {
        "name": "Remonte rame Xpress",
        "detail": "Ee 922 + Voitures Xpress",
        "countries": ["Allemagne"],
        "composition": [
          "mlcc/A-MLCCEe922.png",
          "xpress/C-XBpmbdzf.png>xpress/C-XBpmbdzf_R.png",
          "4-7*SHUFFLE{xpress/C-XBpmz291.png, xpress/C-XBpmz292.png, xpress/C-XBpmz295.png, xpress/C-XBvmz185.png, xpress/C-XApmz123.png, xpress/C-XApmz123.png, xpress/C-XCorailVTUB11.png}"
        ],
        "speed": 80,
        "background": {"name": "HLP", "composition": ["tr/A-TRBR111.png"], "speed": 100, "delay": "random"}
      },
      {
        "name": "Ferraille",
        "detail": "CC 65500 + Tombereaux",
        "countries": ["France"],
        "composition": [
          "mlcc/A-MLCCCC65500.png",
          "9-16*SHUFFLE{mlcc/D-MLCC_PEaos_2.png, mlcc/D-MLCC_PEaos_1.png, mlcc/D-MLCCEaos.png}"
        ],
        "speed": 80
      },
      {
        "name": "Ciment",
        "detail": "Eem 923 + Wagons silos",
        "countries": ["Allemagne"],
        "composition": ["mlcc/A-MLCCEem923.png", "9*mlcc/D-MLCCUces.png"],
        "speed": 100
      },
      {
        "name": "Ciment",
        "detail": "Wagons silos",
        "countries": ["France"],
        "composition": [
          "SHUFFLE{mlcc/A-MLCCBB75000.png, mlcc/A-MLCCBB67400.png, mlcc/A-MLCCG2000.png}",
          "15-20*SHUFFLE{mlcc/D-MLCCUces.png, mlcc/D-MLCC_PUces.png, mlcc/D-MLCCUcs.png, mlcc/D-MLCC_PUcs.png}"
        ],
        "speed": 100
      },
      {
        "name": "Troncs",
        "countries": ["France"],
        "composition": ["mlcc/A-MLCCClass67_s.png", "10*mlcc/D-MLCCRC4.png"],
        "speed": 100
      },
      {
        "composition": ["mlcc/A-MLCCG400.png", "1-3*mlcc/D-MLCC_PLaais.png"],
        "speed": 100
      },
      {
        "name": "Diffus",
        "countries": ["France"],
        "composition": [
          "SHUFFLE{mlcc/A-MLCCBB8500.png, mlcc/A-MLCCClass58.png, mlcc/A-MLCCNS1200.png, mlcc/A-MLCCBB37000.png, mlcc/A-MLCCBB27000.png, mlcc/A-MLCCBB26000.png, mlcc/A-MLCCBB25500.png, mlcc/A-MLCCBB7200.png}",
          "18-30*SHUFFLE{mlcc/D-MLCC_PFcs6541_1.png, mlcc/D-MLCC_PFcs6541_2.png, mlcc/D-MLCC_PEaos_2.png, mlcc/D-MLCC_PEaos_1.png, mlcc/D-MLCC_PGS58_Blanc.png, mlcc/D-MLCC_PGS58_Bleu.png, mlcc/D-MLCC_PGS58_Orange.png, mlcc/D-MLCC_PGS58_Rouge.png, mlcc/D-MLCC_PGS58_BleuMarine.png, mlcc/D-MLCC_PGS58_Pourpre.png, mlcc/D-MLCC_PS58_VertForet.png, mlcc/D-MLCC_PS58_Orange.png, mlcc/D-MLCC_PS58_Vert.png, mlcc/D-MLCC_PS58_Fuschia.png, mlcc/D-MLCC_PKs70.6.png, mlcc/D-MLCC_PLaais.png, mlcc/D-MLCC_PUcs.png, mlcc/D-MLCC_PShimmns.png, mlcc/D-MLCCFalrrs152.png, mlcc/D-MLCCEaos.png, mlcc/D-MLCCFcs6541.png, mlcc/D-MLCCLaais.png, mlcc/D-MLCCSggrss80'.png}"
        ],
        "speed": 100,
        "background": {
          "name": "Grandes Lignes",
          "service": "SanGo!",
          "composition": [
            "sango/A-SanGoCC72100.png",
            "1-2*sango/C-SanGoCorailVTU_site.png",
            "sango/C-SanGoCorailVTU.png",
            "sango/C-SanGoCorailVTUB10r.png",
            "3-4*sango/C-SanGoCorailVTU.png",
            "0-1*sango/C-SanGoCorailVTU_site.png"
          ],
          "speed": 160,
          "chance": 50,
          "delay": "random"
        }
      },
      {
        "name": "Coils",
        "detail": "Class 60 + Wagons téléscopiques",
        "countries": ["Royaume-Uni"],
        "composition": ["mlcc/A-MLCCClass60.png", "18-28*SHUFFLE{mlcc/D-MLCC_PKIA.png, mlcc/D-MLCCKIA.png}"],
        "speed": 100
      },
      {
        "name": "Ferraille",
        "detail": "Class 77 + Tombereaux",
        "countries": ["Royaume-Uni"],
        "composition": ["mlcc/A-MLCCClass77.png", "20-36*SHUFFLE{mlcc/D-MLCC_PJNA.png, mlcc/D-MLCCJNA.png}"],
        "speed": 100,
        "background": {
          "service": "Xpress",
          "composition": [
            "xpress/A-XClass68.png",
            "2*xpress/C-XMk4FO.png",
            "xpress/C-XMk4RFM.png>xpress/C-XMk4RFM_R.png",
            "4*xpress/C-XMk4TSO.png"
          ],
          "direction": "opposite",
          "speed": 160,
          "delay": "random"
        }
      },
      {
        "detail": "Trémies",
        "countries": ["Royaume-Uni"],
        "composition": [
          "SHUFFLE{mlcc/A-MLCCClass90.png, boreale/A-BLClass57.png, mlcc/A-MLCCClass37.png, mlcc/A-MLCCClass58.png, mlcc/A-MLCCClass60.png, mlcc/A-MLCCClass67.png, mlcc/A-MLCCClass67_s.png}",
          "14-22*SHUFFLE{mlcc/D-MLCCHYA.png, mlcc/D-MLCC_PHYA.png}"
        ],
        "speed": 100
      }
    ],
    "MLUP": [
      {
        "name": "HighSpeedPost",
        "route": ["Hamburg", "Frankfurt"],
        "detail": "TGV Postal tritension",
        "countries": ["Allemagne", "France"],
        "composition": ["mlup/B-MLUPTGVP_DE.png"],
        "speed": 160
      },
      {
        "name": "Auvergne",
        "detail": "X 2200 Postal",
        "countries": ["France"],
        "composition": ["1-2*mlup/B-MLUPX2200P.png"],
        "speed": 130
      },
      {
        "name": "Aquitaine",
        "detail": "mP3000 + Fourgons",
        "countries": ["France"],
        "composition": [
          "mlup/B-MLUPmP3000.png",
          "3-6*SHUFFLE{mlup/D-MLUPHbbkkss.png, mlup/D-MLUPZ350_R.png, mlup/D-MLUPZ350.png>mlup/D-MLUPZ350_R.png}"
        ],
        "speed": 120,
        "decor": "cat1500V.png"
      },
      {
        "name": "Toscana",
        "countries": ["Italie"],
        "composition": ["1-3*mlup/B-MLUPAMP.png"],
        "speed": 120
      },
      {
        "name": "Rhône-Alpes",
        "detail": "BB 25500 + PE26 + PA26",
        "countries": ["France"],
        "composition": ["mlup/A-MLUPBB25500PRD.png", "5-10*SHUFFLE{mlup/C-MLUPPE26.png, mlup/C-MLUPPA26.png}"],
        "speed": 140
      },
      {
        "name": "Bavière",
        "detail": "D.445 + Hbbkkss",
        "countries": ["Allemagne"],
        "composition": ["mlup/A-MLUPD445.png", "4-6*mlup/D-MLUPHbbkkss.png"],
        "speed": 100
      },
      {
        "name": "HighSpeedPost",
        "detail": "TGV Postal tritension",
        "countries": ["Pays-Bas", "Allemagne"],
        "composition": ["mlup/B-MLUPTGVP_NL.png"],
        "speed": 270,
        "track": "voie_beton.png"
      },
      {
        "name": "Edinburgh",
        "detail": "Class 08 + Mk1 BG",
        "countries": ["Royaume-Uni"],
        "composition": ["mlup/A-MLUPClass08.png>mlup/A-MLUPClass08_R.png", "2-5*mlup/C-MLUPMk1BG.png"],
        "speed": 40
      },
      {
        "name": "Midtjylland",
        "detail": "D.445 + PE 26",
        "countries": ["Danemark"],
        "composition": ["mlup/A-MLUPD445.png", "6*mlup/C-MLUPPE26.png"],
        "speed": 120
      }
    ],
    "MLTC Infrastructures": [
      {
        "name": "Contrôle de l'infrastructure",
        "detail": "DU 84",
        "countries": ["France"],
        "composition": ["mltci/B-MLTCIDU84.png>mltci/B-MLTCIDU84_R.png", "0-1*mltci/C-MLTCIMauzinette.png"],
        "speed": 60,
        "station": {"at": "20%", "length": 2, "building": "3-BV_PLM_3e.png", "building_x": -200}
      },
      {
        "name": "Contrôle de l'infrastructure",
        "detail": "HST \"New Measurement Train\"",
        "countries": ["Royaume-Uni"],
        "composition": ["mltci/B-MLTCINMT.png"],
        "speed": 160
      },
      {
        "name": "Train de ballast",
        "detail": "BB 62400 + Fanps",
        "countries": ["Belgique"],
        "composition": ["mltci/A-MLTCIBB62400.png", "8-10*mltci/D-MLTCIFanps.png"],
        "speed": 100
      },
      {
        "name": "Chasse-neige",
        "detail": "CNS +  BB 62400",
        "countries": ["France"],
        "composition": ["mltci/A-MLTCICNS.png", "mltci/A-MLTCIBB62400.png"],
        "direction": "L",
        "speed": 20,
        "track": "voie_deneige.png",
        "snow": {
          "track": "voie_neige2.png",
          "spray": [
            "gerbe_t1.png",
            "gerbe_t2.png",
            "gerbe_t3.png",
            "gerbe_t4.png",
            "gerbe_t5.png",
            "gerbe_t6.png",
            "gerbe_t7.png"
          ]
        }
      },
      {
        "name": "Contrôle de l'infrastructure",
        "detail": "Class 153 Infra",
        "countries": ["Royaume-Uni"],
        "composition": ["mltci/B-MLTCIClass153.png"],
        "speed": 100
      },
      {
        "name": "Contrôle LGV",
        "detail": "Iris 320",
        "countries": ["France"],
        "composition": ["mltci/B-MLTCIIRIS320.png"],
        "speed": 300,
        "track": "voie_beton.png",
        "background": {
          "name": "Paris - Marseille",
          "service": "HSX",
          "composition": ["hsx/B-HSXTGVDuplex.png", {"coupler": "TGVcouple.png"}, "hsx/B-HSXTGVDuplex.png"],
          "direction": "opposite",
          "speed": 320,
          "chance": 20,
          "delay": "random"
        }
      },
      {
        "name": "Contrôle de l'infrastructure",
        "detail": "HLE 25 + Voitures infra",
        "countries": ["Belgique"],
        "composition": [
          "mltci/A-MLTCIHLE25.png",
          "mltci/C-MLTCICorailVSEIES183.png|mltci/C-MLTCICorailVUCRIS196.png|mltci/C-MLTCICorailVUDu.png",
          "0-1*mltci/C-MLTCIVE2N.png",
          "mltci/C-MLTCIDienst7211_R.png>mltci/C-MLTCIDienst7211.png"
        ],
        "speed": 120,
        "reverse_composition": true
      },
      {
        "name": "Contrôle de l'infrastructure",
        "route": ["East Coast Main Line"],
        "detail": "Class 91 + Mk3 + Mk4 DVT",
        "countries": ["Royaume-Uni"],
        "composition": [
          "mltci/A-MLTCIClass91.png>mltci/A-MLTCIClass91_R.png",
          "0-1*mltci/C-MLTCIMk3MEAS1.png",
          "0-1*mltci/C-MLTCIMk3RG.png",
          "mltci/C-MLTCIMk4DVT_R.png>mltci/C-MLTCIMk4DVT.png"
        ],
        "speed": 223,
        "track": "voie_beton.png",
        "reverse_composition": true,
        "background": {
          "name": "HLP",
          "service": "MLCC",
          "composition": ["mlcc/A-MLCCClass37.png"],
          "direction": "opposite",
          "speed": 130,
          "chance": 40,
          "delay": "random"
        }
      },
      {
        "name": "Train de ballast",
        "detail": "E 636 + Fanps",
        "countries": ["Italie"],
        "composition": ["mltci/A-MLTCIE636R.png", "10-18*mltci/D-MLTCIFanps.png"]
      },
      {
        "name": "Contrôle de l'infrastructure",
        "detail": "Class 08 + Mauzinette",
        "countries": ["France"],
        "composition": ["mltci/A-MLTCIClass08.png>mltci/A-MLTCIClass08_R.png", "mltci/C-MLTCIMauzinette.png"],
        "speed": 30
      },
      {
        "name": "Contrôle de l'infrastructure",
        "detail": "Class 08 + Mk1 RMB",
        "countries": ["Royaume-Uni"],
        "composition": ["mltci/A-MLTCIClass08_R.png>mltci/A-MLTCIClass08.png", "1-2*mltci/C-MLTCIMk1_RMB.png"],
        "speed": 40
      },
      {
        "name": "Train de machines",
        "detail": "Class 73 + Locomotives",
        "countries": ["Royaume-Uni"],
        "composition": [
          "mltci/A-MLTCIClass73.png",
          "mltci/A-MLTCIClass43.png>mltci/A-MLTCIClass43_R.png",
          "mltci/A-MLTCIClass43_R.png>mltci/A-MLTCIClass43.png",
          "0-1*mltci/A-MLTCIBB64600.png",
          "0-3*mltci/A-MLTCIClass08_R.png>mltci/A-MLTCIClass08.png|mltci/A-MLTCIClass08.png>mltci/A-MLTCIClass08_R.png"
        ],
        "speed": 60,
        "decor": "3R.png"
      },
      {
        "name": "Contrôle LGV",
        "detail": "BB 22200 + Mélusine",
        "countries": ["France"],
        "composition": ["mltci/A-MLTCIBB22200.png", "mltci/C-MLTCIMelusine.png", "mltci/A-MLTCIBB22200.png"],
        "speed": 200,
        "track": "voie_beton.png"
      },
      {
        "name": "Contrôle de l'infrastructure",
        "detail": "BR 708",
        "countries": ["Danemark"],
        "composition": ["mltci/B-MLTCIBR708.png"],
        "speed": 50,
        "stop": {"at": "60%", "duration": 5},
        "background": {
          "service": "Xpress",
          "composition": ["xpress/B-XIC3.png"],
          "direction": "opposite",
          "speed": 100,
          "chance": 30,
          "delay": "random"
        }
      },
      {
        "name": "Contrôle de l'infrastructure",
        "detail": "E 636 + Mauzin 211",
        "countries": ["République tchèque"],
        "composition": ["mltci/A-MLTCIE636R.png", "mltci/C-MLTCIMauzin211.png"],
        "speed": 79,
        "background": {
          "name": "Ferraille",
          "service": "MLCC",
          "composition": [
            "mlcc/A-MLCCBR189.png",
            "10-12*mlcc/D-MLCC_PEaos_1.png|mlcc/D-MLCC_PEaos_2.png|mlcc/D-MLCC_PFcs6541_1.png|mlcc/D-MLCCFcs6541.png|mlcc/D-MLCCEaos.png"
          ],
          "direction": "opposite",
          "speed": 100,
          "chance": 40,
          "delay": "random"
        }
      },
      {
        "name": "Contrôle de l'infrastructure",
        "detail": "BR 120 + Voitures infra",
        "countries": ["Autriche", "Suisse"],
        "composition": [
          "mltci/A-MLTCIBR120.png",
          "mltci/C-MLTCIVE2N.png",
          "mltci/C-MLTCICorailVSEIES183.png",
          "mltci/C-MLTCIDienst321_RV_R.png>mltci/C-MLTCIDienst321_RV.png"
        ],
        "speed": 160,
        "reverse_composition": true
      },
      {
        "name": "Train de ballast",
        "detail": "BB 79000 + Eamos",
        "countries": ["Luxembourg", "France"],
        "composition": ["mltci/A-MLTCIBB79000.png", "12-18*mltci/D-MLTCI_PEamos.png"],
        "speed": 90
      },
      {
        "name": "Contrôle LGV",
        "detail": "Class 91 + Mk3 + Mk4 DVT",
        "countries": ["Espagne"],
        "composition": [
          "mltci/A-MLTCIClass91.png>mltci/A-MLTCIClass91_R.png",
          "mltci/C-MLTCIMk3Argus.png",
          "mltci/C-MLTCIMk3TR.png",
          "mltci/C-MLTCIMk3RG.png",
          "mltci/C-MLTCIMk3P.png",
          "mltci/C-MLTCIMk3MEAS1.png",
          "mltci/C-MLTCIMk4DVT_R.png>mltci/C-MLTCIMk4DVT.png"
        ],
        "speed": 225,
        "track": "voie_beton.png",
        "reverse_composition": true
      },
      {
        "name": "Train de ballast",
        "detail": "UM BB 75000 + Fanps",
        "countries": ["Allemagne"],
        "composition": ["2*mltci/A-MLTCIBB75000.png", "20-36*mltci/D-MLTCIFanps.png"],
        "speed": 90
      },
      {
        "name": "Train de ballast",
        "route": ["S-Bahn Berlin"],
        "detail": "BR 108 + Eamos + S-Bahn Lok",
        "countries": ["Allemagne"],
        "composition": ["mltci/A-MLTCIBR108.png", "2-5*mltci/D-MLTCIEamos.png", "mltci/A-MLTCISBahnLok.png"],
        "speed": 53,
        "decor": "3R.png",
        "reverse_composition": true
      },
      {
        "name": "Contrôle de l'infrastructure",
        "detail": "HST \"New Measurement Train\"",
        "countries": ["Allemagne"],
        "composition": ["mltci/A-MLTCIRh2143.png", "4*mltci/C-MLTCICorailVUDu.png"],
        "speed": 160
      },
      {
        "name": "Contrôle LGV",
        "detail": "Broom V160",
        "countries": ["France"],
        "composition": ["mltci/B-MLTCIBroomV160.png"],
        "speed": 160,
        "track": "voie_beton.png",
        "background": {
          "composition": ["2*mltci/A-MLTCIBB79000.png", "12*mltci/D-MLTCIFanps.png"],
          "speed": 80,
          "start_stationary": {"at": "10%"}
        }
      },
      {
        "name": "Contrôle LGV",
        "detail": "BR 120 + Voitures infra",
        "countries": ["Allemagne", "Autriche"],
        "composition": [
          "mltci/A-MLTCIBR120.png",
          "mltci/C-MLTCIDienst320.png",
          "mltci/C-MLTCIDienst296.png",
          "mltci/C-MLTCIDienst321_RV_R.png>mltci/C-MLTCIDienst321_RV.png|mltci/C-MLTCIDienst7211_R.png>mltci/C-MLTCIDienst7211.png"
        ],
        "speed": 200,
        "track": "voie_beton.png",
        "reverse_composition": true
      },
      {
        "name": "Contrôle de l'infrastructure",
        "detail": "HLE 13 + Voitures infra",
        "countries": ["Luxembourg", "Belgique"],
        "composition": [
          "boreale/A-BLHLE13.png",
          "mltci/C-MLTCIMk3TR.png",
          "mltci/C-MLTCICRIC_R.png>mltci/C-MLTCICRIC.png"
        ],
        "speed": 120,
        "track": "voie_beton.png",
        "reverse_composition": true
      },
      {
        "name": "Renouvellement de la voie",
        "detail": "BB 69400 + Plats",
        "countries": ["France"],
        "composition": [
          "SHUFFLE{mltci/A-MLTCIBB69400_exSNCF.png, mltci/A-MLTCIBB69400.png}",
          "2-6*SHUFFLE{mltci/D-MLTCIU-x153.png}"
        ],
        "speed": 90
      },
      {
        "name": "Contrôle LGV",
        "detail": "Iris 320",
        "countries": ["Belgique", "Pays-Bas"],
        "composition": ["mltci/B-MLTCIIRIS320.png"],
        "speed": 300,
        "track": "voie_beton.png",
        "background": {
          "name": "Amsterdam - Bruxelles",
          "service": "HSX",
          "composition": ["hsx/B-HSXICE3Neo.png"],
          "direction": "opposite",
          "speed": 320,
          "chance": 50,
          "delay": "random"
        }
      },
      {
        "name": "Contrôle de l'infrastructure",
        "detail": "BR 725-726",
        "countries": ["Italie"],
        "composition": ["mltci/B-MLTCIBR725-726.png"],
        "speed": 60,
        "background": {
          "composition": ["tr/B-TRBTR813.png"],
          "speed": 80,
          "chance": 60,
          "start_stationary": {"at": "10%"}
        }
      },
      {
        "name": "Contrôle de l'infrastructure",
        "detail": "VT2",
        "countries": ["République tchèque"],
        "composition": ["mltci/B-MLTCIVT2.png"],
        "speed": 80,
        "station": {"at": "90%", "length": 3},
        "background": {
          "service": "TransRegio",
          "composition": [
            "tr/B-TR854.png>tr/B-TR854_R.png",
            "0-2*tr/C-TRBdtn756.png",
            "tr/C-TRABfbrdtn795_R.png>tr/C-TRABfbrdtn795.png|tr/C-TRBfbrdtn794_R.png>tr/C-TRBfbrdtn794.png"
          ],
          "direction": "opposite",
          "speed": 80,
          "chance": 60,
          "start_stationary": {"at": "90%", "duration": 2}
        }
      },
      {
        "name": "Chasse-neige Cerdagne",
        "detail": "Z 200 (Cerdagne)",
        "countries": ["France"],
        "composition": ["mltci/MB-MLTCIZ200C.png"],
        "speed": 20,
        "decor": "3R.png",
        "track": "voie_deneige.png",
        "snow": {
          "track": "voie_neige.png",
          "spray": ["gerbe1.png", "gerbe2.png", "gerbe3.png", "gerbe4.png", "gerbe5.png", "gerbe6.png"]
        }
      },
      {
        "name": "Chasse-neige Savoie",
        "detail": "Z 600 Chasse-neige",
        "countries": ["France"],
        "composition": ["mltci/MB-MLTCIZ600CN.png", "mltci/MB-MLTCIZ600.png"],
        "direction": "L",
        "speed": 20,
        "decor": "3R.png",
        "track": "voie_deneige.png",
        "snow": {
          "track": "voie_neige2.png",
          "spray": [
            "gerbe_t1.png",
            "gerbe_t2.png",
            "gerbe_t3.png",
            "gerbe_t4.png",
            "gerbe_t5.png",
            "gerbe_t6.png",
            "gerbe_t7.png"
          ],
          "x": 3
        }
      }
    ],
    "CCFM": [],
    "WME": [],
    "MSER": []
  }
};
