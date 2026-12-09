"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { WatchCard } from "@/components/ui/WatchCard";

// Données des montres
const watches = [
  {
    id: "girard-perregaux-monte-carlo-1965",
    brand: "GIRARD-PERREGAUX",
    model: "Monte-Carlo 1965",
    reference: "Édition limitée 250 ex.",
    price: 2790,
    image: "/Girard.jpeg",
    condition: "Excellent",
    year: 2014,
    category: "Classique",
    details: "Full set • Garantie 12 mois • Mouvement automatique manufacture",
    sold: true,
  },
  {
    id: "rolex-submariner-kermit",
    brand: "ROLEX",
    model: "Submariner Kermit",
    reference: "16610LV",
    price: 12990,
    image: "/rolexx.jpeg",
    condition: "Excellent",
    year: 2007,
    category: "Sport",
    details: "Full set • Garantie 12 mois • Mouvement automatique",
    sold: true,
  },
  {
    id: "bell-ross-br03-92",
    brand: "BELL&ROSS",
    model: "BR03-92",
    reference: "Édition limitée 250 ex.",
    price: 3790,
    image: "/bell.webp",
    condition: "Excellent",
    year: 2000,
    category: "Sport",
    details: "Full set • Garantie 12 mois • Mouvement automatique",
    sold: true,
  },
  {
    id: "bell-ross-123-commando",
    brand: "BELL&ROSS",
    model: "123 Commando",
    reference: "Millésime 2022",
    price: 1390,
    image: "/marine.jpeg",
    condition: "Excellent",
    year: 2022,
    category: "Sport",
    details: "Full set • Boîte et papiers • Garantie 12 mois • Mouvement automatique • Bracelet silicone neuf offert",
    sold: true,
  },
  {
    id: "universal-geneve-gilt-shadow",
    brand: "UNIVERSAL GENÈVE",
    model: "Gilt Shadow",
    reference: "Millésime 60's",
    price: 740,
    image: "/gilt.jpeg",
    condition: "Bon",
    year: 1960,
    category: "Classique",
    details: "Garantie 12 mois • Mouvement automatique microrotor",
    sold: true,
  },
  {
    id: "rado-true",
    brand: "RADO",
    model: "True",
    reference: "2025",
    price: 1740,
    image: "/rado.jpeg",
    condition: "Excellent",
    year: 2025,
    category: "Classique",
    details: "Garantie 36 mois • Mouvement automatique",
    sold: true,
  },
  {
    id: "cartier-must",
    brand: "CARTIER",
    model: "Must de Cartier",
    reference: "Millésime 70's",
    price: 1540,
    image: "/must.jpeg",
    condition: "Bon",
    year: 1970,
    category: "Classique",
    details: "Vermeil • Garantie 12 mois • Mouvement quartz",
    sold: true,
  },
  {
    id: "cartier-must21-or-acier",
    brand: "CARTIER",
    model: "Must21 OR/ACIER",
    reference: "Millésime 90's",
    price: 890,
    image: "/montreavr1.jpeg",
    condition: "Bon",
    year: 1990,
    category: "Classique",
    details: "Garantie 12 mois • Mouvement quartz • Montre Dame",
    sold: true,
  },
  {
    id: "cartier-santos-or-acier-w2sa0038",
    brand: "CARTIER",
    model: "Santos OR/ACIER",
    reference: "W2SA0038",
    price: 5290,
    image: "/santos.jpeg",
    condition: "Excellent",
    year: 2025,
    category: "Classique",
    details: "Full set, boîte et papiers • Première main • Garantie 8 ans (jusqu’en 2033) • Mouvement quartz",
    sold: true,
  },
  {
    id: "ferrari-by-cartier-quartz",
    brand: "CARTIER",
    model: "Ferrari by Cartier",
    reference: "Mouvement quartz",
    price: 200,
    image: "/tomzer01.jpeg",
    condition: "Bon",
    category: "Classique",
    details: "Boîtier acier • Diamètre 26mm • Garantie 12 mois • Mouvement quartz",
    sold: true,
  },
  {
    id: "cartier-colisee-or-18k",
    brand: "CARTIER",
    model: "Colisée OR 18 carats",
    reference: "Circa 1992",
    price: 9900,
    image: "/europa3.jpeg",
    condition: "Très bon",
    year: 1992,
    category: "Classique",
    details: "Or massif 18 carats • Bracelet \"billes\" Cartier OR massif • Diamètre 25mm • Garantie 12 mois • Mouvement quartz manufacturé Cartier",
  },
  {
    id: "piaget-altiplano-gold",
    brand: "PIAGET",
    model: "Altiplano OR 750/1000",
    reference: "Millésime 60's",
    price: 5390,
    image: "/photos/piaget-altiplano-gold.jpg",
    condition: "Excellent",
    year: 1960,
    category: "Classique",
    details: "Or 18k • Garantie 12 mois • Mouvement automatique micro-rotor 12P",
  },
  {
    id: "ulysse-nardin",
    brand: "ULYSSE NARDIN",
    model: "Classique",
    reference: "Vintage",
    price: 940,
    image: "/nardin.jpeg",
    condition: "Très bon",
    year: 1970,
    category: "Classique",
    details: "Garantie 12 mois • Mouvement remontage manuel",
    sold: true,
  },
  {
    id: "longines-saint-imier-chrono",
    brand: "LONGINES",
    model: "Saint-Imier Chrono",
    reference: "Millésime 2010's",
    price: 1690,
    originalPrice: 1890,
    image: "/chrono.jpeg",
    condition: "Excellent",
    year: 2010,
    category: "Sport",
    details: "Boîte • Garantie 12 mois • Mouvement automatique chronographe",
    sold: true,
  },
  {
    id: "rolex-gmt-master-ii-16710",
    brand: "ROLEX",
    model: "GMT Master II",
    reference: "16710",
    price: 11490,
    originalPrice: 11890,
    image: "/montre1.jpeg",
    condition: "Excellent",
    year: 1980,
    category: "Sport",
    details: "Boîte • 2 lunettes (Coke + Black) • Garantie 12 mois • Mouvement automatique",
    sold: true,
  },
  {
    id: "rolex-datejust-16220",
    brand: "ROLEX",
    model: "Datejust 16220",
    reference: "16220",
    price: 4990,
    image: "/21avr.jpeg",
    condition: "Très bon",
    year: 1989,
    category: "Classique",
    details: "Papiers d'origine fournis • Garantie 12 mois • Mouvement automatique",
    sold: true,
  },
  {
    id: "rolex-explorer-2004",
    brand: "ROLEX",
    model: "Explorer",
    reference: "Millésime 2004",
    price: 6490,
    image: "/rorohoreva.jpeg",
    condition: "Excellent",
    year: 2004,
    category: "Sport",
    details: "Full set, boîte et papiers • Première main • Garantie 12 mois • Mouvement automatique",
    sold: true,
  },
  {
    id: "heuer-daytona-chrono",
    brand: "HEUER",
    model: "Daytona Chrono",
    reference: "Millésime 70's",
    price: 3690,
    image: "/montre2.jpeg",
    condition: "Très bon",
    year: 1970,
    category: "Sport",
    details: "Garantie 12 mois • Mouvement automatique • Chronographe",
  },
  {
    id: "hamilton-ventura-automatique-h245850",
    brand: "HAMILTON",
    model: "Ventura automatique",
    reference: "H245850",
    price: 1090,
    image: "/photos/hamilton-ventura-automatique-h245850.jpg",
    condition: "Très bon",
    category: "Classique",
    details: "Full set, boîte et papiers • Garantie 12 mois • Mouvement automatique visible",
  },
  {
    id: "tudor-oyster-elegante",
    brand: "TUDOR",
    model: "Oyster Élégante",
    reference: "Millésime 70's",
    price: 1290,
    image: "/montre3.jpeg",
    condition: "Très bon",
    year: 1970,
    category: "Classique",
    details: "Garantie 12 mois • Mouvement remontage manuel",
    sold: true,
  },
  {
    id: "tudor-ranger-ii-prince-oyster-date",
    brand: "TUDOR",
    model: "Ranger II Prince Oyster Date",
    reference: "Millésime 70's",
    price: 3690,
    image: "/montre4.jpeg",
    condition: "Très bon",
    year: 1970,
    category: "Sport",
    details: "Garantie 12 mois • Mouvement automatique",
    sold: true,
  },
  {
    id: "tudor-oyster",
    brand: "TUDOR",
    model: "Oyster",
    reference: "Millésime 70's",
    price: 1090,
    image: "/montreavr6.jpeg",
    condition: "Très bon",
    year: 1970,
    category: "Classique",
    details: "Garantie 12 mois • Mouvement remontage manuel",
    sold: true,
  },
  {
    id: "tudor-prince31",
    brand: "TUDOR",
    model: "Prince31",
    reference: "Millésime 70's",
    price: 1190,
    image: "/montreavr7.jpeg",
    condition: "Très bon",
    year: 1970,
    category: "Classique",
    details: "Garantie 12 mois • Mouvement automatique • Date Roulette (jour paire rouge, jour impaire noir)",
    sold: true,
  },
  {
    id: "longines-chrono-13zn",
    brand: "LONGINES",
    model: "Chrono 13ZN",
    reference: "Millésime 1946",
    price: 3090,
    image: "/montre5.jpeg",
    condition: "Très bon",
    year: 1946,
    category: "Classique",
    details: "Extrait d'archives • Garantie 12 mois • Mouvement 13ZN",
    sold: true,
  },
  {
    id: "longines-plaque-or",
    brand: "LONGINES",
    model: "Plaqué Or",
    reference: "Millésime 70's",
    price: 390,
    image: "/montreav3.jpeg",
    condition: "Très bon",
    year: 1970,
    category: "Classique",
    details: "Plaqué Or • Garantie 12 mois • Mouvement remontage manuel",
    sold: true,
  },
  {
    id: "omega-seamaster-120-baby-proplof",
    brand: "OMEGA",
    model: "Seamaster 120 Baby Proplof",
    reference: "Millésime 70's",
    price: 4090,
    image: "/montre6.jpeg",
    condition: "Très bon",
    year: 1970,
    category: "Sport",
    details: "Garantie 12 mois • Mouvement automatique",
  },
  {
    id: "omega-dynamic-iii-3",
    brand: "OMEGA",
    model: "Dynamic III (3)",
    reference: "Millésime 1997",
    price: 1540,
    image: "/solana.jpeg",
    condition: "Très bon",
    year: 1997,
    category: "Sport",
    details: "Garantie 12 mois • Mouvement automatique • Cuir Omega rouge",
    sold: true,
  },
  {
    id: "omega-ww1",
    brand: "OMEGA",
    model: "WW1",
    reference: "Millésime 10's",
    price: 390,
    image: "/montreavr4.jpeg",
    condition: "Très bon",
    year: 1910,
    category: "Classique",
    details: "Montre de la Première Guerre mondiale • Garantie 12 mois • Mouvement remontage manuel",
    sold: true,
  },
  {
    id: "breitling-colt-ocean",
    brand: "BREITLING",
    model: "Colt Ocean",
    reference: "Millésime 2005",
    price: 1190,
    image: "/pec.jpeg",
    condition: "Très bon",
    year: 2005,
    category: "Sport",
    details: "Boîte, livret et gants Breitling • Garantie 12 mois • Mouvement automatique",
    sold: true,
  },
  {
    id: "breitling-chrono-or-18k",
    brand: "BREITLING",
    model: "Chrono OR 18k",
    reference: "Millésime 50's",
    price: 3190,
    image: "/montreav2.jpeg",
    condition: "Très bon",
    year: 1950,
    category: "Sport",
    details: "Or 18k • Garantie 12 mois • Mouvement remontage manuel • Chronographe",
  },
  {
    id: "chaumet-mihewi",
    brand: "CHAUMET",
    model: "Mihewi",
    reference: "Millésime 2005",
    price: 480,
    image: "/montre7.jpeg",
    condition: "Bon",
    year: 2005,
    category: "Classique",
    details: "Boîte • Garantie 12 mois • Mouvement Quartz • Montre Dame",
    sold: true,
  },
  {
    id: "zenith-grand-prix-1900",
    brand: "ZÉNITH",
    model: "Grand Prix 1900",
    reference: "Année 1900",
    price: 440,
    image: "/montreavr5.jpeg",
    condition: "Très bon",
    year: 1900,
    category: "Classique",
    details: "Argent massif • Garantie 12 mois • Mouvement remontage manuel",
    sold: true,
  },
  {
    id: "bell-ross-br01-94s",
    brand: "BELL&ROSS",
    model: "BR01-94S",
    reference: "Millésime 2007",
    price: 3590,
    image: "/stage2.jpeg",
    condition: "Très bon",
    year: 2007,
    category: "Sport",
    details: "Full set, boîte, papiers et 3 bracelets cuir • Outillage de remplacement inclus • Garantie 12 mois • Mouvement automatique chronographe",
  },
  {
    id: "oris-dat-watt-limited",
    brand: "ORIS",
    model: "Dat Watt",
    reference: "Édition limitée 2009 ex. — N°1885",
    price: 1590,
    image: "/oris.jpeg",
    condition: "Très bon",
    year: 2009,
    category: "Sport",
    details: "Édition limitée 2009 ex. monde • N°1885 • Garantie 12 mois • Mouvement automatique",
    sold: true,
  },
  {
    id: "rolex-oyster-perpetual-36-2008",
    brand: "ROLEX",
    model: "Oyster Perpetual 36",
    reference: "Millésime 2008",
    price: 6290,
    image: "/30avr3.jpeg",
    condition: "Très bon",
    year: 2008,
    category: "Classique",
    details: "Rolex Certified Pre-Owned 2024 • Boîte et papiers • Garantie 12 mois • Mouvement automatique",
    sold: true,
  },
  {
    id: "omega-seamaster-aqua-terra-2518-30",
    brand: "OMEGA",
    model: "Seamaster Aqua Terra",
    reference: "2518.30",
    price: 1390,
    image: "/disco.jpeg",
    condition: "Très bon",
    year: 2006,
    category: "Classique",
    details: "Carte d'origine • Bracelet acier • Garantie 12 mois • Mouvement quartz",
    sold: true,
  },
  {
    id: "tissot-prs516-alpine",
    brand: "TISSOT",
    model: "PRS516 Édition Alpine",
    reference: "Édition limitée 516 ex.",
    price: 1690,
    image: "/photos/tissot-prs516-alpine.jpg",
    condition: "Très bon",
    year: 2018,
    category: "Sport",
    details: "Full set, boîte et papiers d'origine • Bracelet cuir neuf • Garantie 12 mois • Chronographe automatique",
  },
  {
    id: "tudor-black-bay-54-blue-lagoon",
    brand: "TUDOR",
    model: "Black Bay 54 \"Blue Lagoon\"",
    reference: "Millésime 05/2026",
    price: 4890,
    image: "/bbay.jpeg",
    condition: "Excellent",
    year: 2026,
    category: "Sport",
    details: "Full set, boîte et papiers • Garantie 5 ans • Mouvement automatique • Bracelet jubilée",
    sold: true,
  },
  {
    id: "tudor-blackbay54-79000",
    brand: "TUDOR",
    model: "Black Bay 54",
    reference: "79000",
    price: 3550,
    image: "/europa2.jpeg",
    condition: "Excellent",
    year: 2025,
    category: "Sport",
    details: "Full set, boîte et papiers d'origine • Diamètre 37mm • Garantie 12 mois • Mouvement automatique",
    sold: true,
  },
  {
    id: "chopard-happy-sport-278923",
    brand: "CHOPARD",
    model: "Happy Sport",
    reference: "27/8923",
    price: 1850,
    image: "/photos/chopard-happy-sport-278923.jpg",
    condition: "Excellent",
    category: "Classique",
    details: "Full set, boîte et papiers d'origine • Diamètre 25mm • Garantie 12 mois • Mouvement quartz manufacturé Chopard",
  },
  {
    id: "omega-bumper-plaque-or",
    brand: "OMEGA",
    model: "Bumper",
    reference: "Plaqué OR — Vintage",
    price: 1090,
    image: "/omegzer.jpeg",
    condition: "Très bon",
    year: 1950,
    category: "Classique",
    details: "Plaqué OR • Garantie 12 mois • Mouvement automatique bumper",
    sold: true,
  },
  {
    id: "baume-mercier-baumatic",
    brand: "BAUME & MERCIER",
    model: "Baumatic",
    reference: "Bracelet NATO",
    price: 590,
    image: "/ehmerce.jpeg",
    condition: "Très bon",
    year: 2020,
    category: "Sport",
    details: "Acier • Bracelet NATO • Garantie 12 mois • Mouvement automatique",
    sold: true,
  },
  {
    id: "tudor-automatique-lunette-or-diamants",
    brand: "TUDOR",
    model: "Automatique Lunette OR — Index Diamants",
    reference: "Lunette OR & index diamants",
    price: 1590,
    image: "/paiement.jpeg",
    condition: "Très bon",
    year: 1970,
    category: "Classique",
    details: "Lunette OR • Index diamants • Garantie 12 mois • Mouvement automatique",
    sold: true,
  },
  {
    id: "tudor-automatique-lunette-or",
    brand: "TUDOR",
    model: "Automatique Lunette OR",
    reference: "Lunette OR 18 carats",
    price: 1340,
    image: "/30avr2.jpeg",
    condition: "Très bon",
    year: 1970,
    category: "Classique",
    details: "Lunette OR 18 carats • Garantie 12 mois • Mouvement automatique",
    sold: true,
  },
  {
    id: "omega-or-18k",
    brand: "OMEGA",
    model: "OR 18k",
    reference: "Calibre 284",
    price: 2390,
    image: "/30avr.jpeg",
    condition: "Très bon",
    year: 1960,
    category: "Classique",
    details: "Or rose 18 carats • Garantie 12 mois • Mouvement remontage manuel calibre 284",
  },
  {
    id: "seiko-presage-cocktail-star-bar",
    brand: "SEIKO",
    model: "Présage Cocktail \"Star Bar\"",
    reference: "Édition limitée 6000 ex.",
    price: 360,
    originalPrice: 420,
    image: "/stage1.jpeg",
    condition: "Très bon",
    year: 2025,
    category: "Classique",
    details: "Full set, boîte et papiers • Garantie 12 mois • Mouvement automatique • Montre Dame",
    sold: true,
  },
  {
    id: "hamilton-khaki-8587b",
    brand: "HAMILTON",
    model: "Khaki",
    reference: "8587B",
    price: 300,
    image: "/photos/hamilton-khaki-8587b.jpg",
    condition: "Très bon",
    category: "Sport",
    details: "Mouvement quartz • Bracelet acier • Diamètre 31mm • Garantie 12 mois",
  },
  {
    id: "hamilton-khaki-x-wind-2026",
    brand: "HAMILTON",
    model: "Khaki X-Wind",
    reference: "2026",
    price: 700,
    originalPrice: 2445,
    image: "/hamilton1.jpeg",
    condition: "Neuf",
    year: 2026,
    category: "Sport",
    details: "Jamais portée • Full set boîte et papiers d'origine • Sous garantie marque • Mouvement automatique",
    sold: true,
  },
  {
    id: "rolex-datejust-wimbledon-126334",
    brand: "ROLEX",
    model: "Datejust Wimbledon",
    reference: "126334",
    price: 11900,
    image: "/whooop2.jpeg",
    condition: "Excellent",
    year: 2021,
    category: "Classique",
    details: "Full set, boîte et papiers • Lunette cannelée • Bracelet Oyster • Diamètre 41mm • Garantie 12 mois • Mouvement automatique",
  },
  {
    id: "rolex-sea-dweller-126660",
    brand: "ROLEX",
    model: "Sea-Dweller",
    reference: "126660",
    price: 10800,
    image: "/whooop3.jpeg",
    condition: "Excellent",
    year: 2019,
    category: "Sport",
    details: "Full set, boîte et papiers • Bracelet Oyster • Diamètre 44mm • Garantie 12 mois • Mouvement automatique",
  },
  {
    id: "rolex-datejust-1603-vintage",
    brand: "ROLEX",
    model: "Datejust Vintage",
    reference: "1603",
    price: 4550,
    image: "/frontizer.jpeg",
    condition: "Très bon",
    year: 1971,
    category: "Classique",
    details: "Boîte d'origine • Bracelet jubilée • Lunette cannelée • Diamètre 36mm • Garantie 12 mois • Calibre 1570",
    sold: true,
  },
  {
    id: "zenith-el-primero-410",
    brand: "ZÉNITH",
    model: "El Primero",
    reference: "01.0240.410",
    price: 5950,
    image: "/frontizer2.jpeg",
    condition: "Très bon",
    year: 1997,
    category: "Sport",
    details: "Full set, boîte et papiers d'origine • Bracelet cuir • Garantie 12 mois • Calibre 410 automatique",
    sold: true,
  },
  {
    id: "boucheron-reflet-gm",
    brand: "BOUCHERON",
    model: "Reflet Grand Modèle",
    reference: "GM",
    price: 1400,
    image: "/photos/boucheron-reflet-gm.jpg",
    condition: "Très bon",
    category: "Classique",
    details: "Mouvement quartz • Bracelet acier • Garantie 12 mois • Montre Dame",
  },
  {
    id: "herbelin-newport-automatique-chrono",
    brand: "HERBELIN",
    model: "Newport Automatique Chronographe",
    reference: "Millésime 2025",
    price: 1500,
    image: "/campanil2.jpeg",
    condition: "Excellent",
    year: 2025,
    category: "Sport",
    details: "Full set, boîte, papiers et facture d'origine • Bracelet acier • Garantie 12 mois • Calibre Sellita 510",
    sold: true,
  },
  {
    id: "seiko-chronograph-6139-automatique",
    brand: "SEIKO",
    model: "Chronographe Automatique 6139",
    reference: "6139",
    price: 900,
    image: "/photos/seiko-chronograph-6139-automatique.jpg",
    condition: "Très bon",
    category: "Sport",
    details: "Mouvement automatique 6139 • Bracelet silicone noir • Garantie 12 mois • Chronographe",
  },
  {
    id: "tissot-quartz-2026",
    brand: "TISSOT",
    model: "Quartz",
    reference: "2026",
    price: 200,
    originalPrice: 349,
    image: "/tissot.jpeg",
    condition: "Neuf",
    year: 2026,
    category: "Classique",
    details: "Jamais portée • Full set boîte et papiers d'origine • Sous garantie marque • Mouvement quartz",
    sold: true,
  },
  {
    id: "tissot-sideral-bullhead",
    brand: "TISSOT",
    model: "Sidéral Chronograph \"Bullhead\"",
    reference: "Calibre Lemania 872",
    price: 1350,
    image: "/photos/tissot-sideral-bullhead.jpg",
    condition: "Très bon",
    category: "Sport",
    details: "Boîte d'origine • Boîtier fibre de verre 39mm • Garantie 12 mois • Calibre remontage manuel Lemania 872",
  },
  {
    id: "omega-dynamic-no-date-552",
    brand: "OMEGA",
    model: "Dynamic No Date",
    reference: "Calibre 552",
    price: 650,
    image: "/campanil5.jpeg",
    condition: "Très bon",
    year: 1970,
    category: "Classique",
    details: "Boîtier acier • Bracelet cuir d'origine • Circa 1970 • Garantie 12 mois • Calibre 552 remontage manuel",
    sold: true,
  },
  {
    id: "longines-vintage-remontage-manuel",
    brand: "LONGINES",
    model: "Vintage",
    reference: "Calibre remontage manuel",
    price: 500,
    image: "/fc27.jpeg",
    condition: "Très bon",
    category: "Classique",
    details: "Boîtier acier • Bracelet cuir • Diamètre 33mm • Révisé • Garantie 12 mois • Calibre remontage manuel",
    sold: true,
  },
  {
    id: "herbelin-newport-35-anniversaire",
    brand: "HERBELIN",
    model: "Newport 35ème Anniversaire",
    reference: "1335CRN04",
    price: 1550,
    image: "/herbelin-newport35-new.webp",
    condition: "Excellent",
    year: 2025,
    category: "Classique",
    details: "Full set • Boîtier et cadran céramique noir • Mouvement automatique • Garantie 12 mois",
  },
  {
    id: "herbelin-cap-camarat-skeleton",
    brand: "HERBELIN",
    model: "Cap Camarat Skeleton",
    reference: "1845BSQ14",
    price: 1250,
    image: "/photos/herbelin-cap-camarat-skeleton.jpg",
    condition: "Excellent",
    year: 2025,
    category: "Classique",
    details: "Édition limitée 500 ex. monde • Full set • Automatique • Garantie 12 mois",
  },
  {
    id: "herbelin-cap-camarat-automatique",
    brand: "HERBELIN",
    model: "Cap Camarat Automatique",
    reference: "1645/B42",
    price: 600,
    image: "/photos/herbelin-cap-camarat-automatique.jpg",
    condition: "Excellent",
    year: 2025,
    category: "Classique",
    details: "Full set • Automatique • Garantie 12 mois",
  },
  {
    id: "mido-multifort-two-crown-2026",
    brand: "MIDO",
    model: "Multifort Two Crown",
    reference: "2026",
    price: 700,
    originalPrice: 2290,
    image: "/mido.jpeg",
    condition: "Neuf",
    year: 2026,
    category: "Sport",
    details: "Jamais portée • Full set boîte et papiers d'origine • Sous garantie marque • Mouvement automatique",
    sold: true,
  },
  {
    id: "lip-type-14-manufacture-2026",
    sold: true,
    brand: "LIP",
    model: "Type 14 Manufacture",
    reference: "2026",
    price: 450,
    originalPrice: 1090,
    image: "/photos/lip-type-14-manufacture-2026.jpg",
    condition: "Neuf",
    year: 2026,
    category: "Classique",
    details: "Jamais portée • Full set boîte et papiers d'origine • Sous garantie marque • Manufacture française",
  },
  {
    id: "briston-automatique-clubmaster-2026",
    brand: "BRISTON",
    model: "Automatique Clubmaster",
    reference: "2026",
    price: 300,
    originalPrice: 950,
    image: "/photos/briston-automatique-clubmaster-2026.jpg",
    condition: "Neuf",
    year: 2026,
    category: "Classique",
    details: "Jamais portée • Full set boîte et papiers d'origine • Sous garantie marque • Mouvement automatique",
  },
  {
    id: "rado-golden-horse-rookie",
    brand: "RADO",
    model: "Golden Horse Rookie",
    reference: "30 Jewels",
    price: 590,
    image: "/photos/rado-golden-horse-rookie.jpg",
    condition: "Très bon",
    category: "Classique",
    details: "30 jewels • Automatique • Diamètre 37mm • Bracelet Rado acier • Garantie 12 mois",
  },
  {
    id: "longines-ultrachron-8024",
    brand: "LONGINES",
    model: "Ultrachron",
    reference: "8024",
    price: 1150,
    image: "/whop2.jpeg",
    condition: "Très bon",
    category: "Classique",
    details: "36 000 alternances • Boîtier coussin • Diamètre 35mm • Garantie 12 mois",
    sold: true,
  },
  {
    id: "longines-ultrachron-plaque-or",
    brand: "LONGINES",
    model: "Ultrachron",
    reference: "Haute fréquence — Plaqué OR",
    price: 1200,
    image: "/photos/longines-ultrachron-plaque-or.jpg",
    condition: "Très bon",
    category: "Classique",
    details: "Boîtier plaqué or • Bracelet cuir • 36 000 alternances • Garantie 12 mois • Mouvement automatique haute fréquence",
  },
  {
    id: "seiko-chronograph-6139-bruce-lee",
    brand: "SEIKO",
    model: "Chronograph 6139 \"Bruce Lee\"",
    reference: "6139",
    price: 1390,
    image: "/whop3.jpeg",
    condition: "Très bon",
    category: "Sport",
    details: "Cadran bleu • Diamètre 39mm • Bracelet acier Seiko • Garantie 12 mois • Chronographe automatique",
    sold: true,
  },
  {
    id: "tudor-22013-lunette-or-index-diamants",
    brand: "TUDOR",
    model: "Automatique 22013 Lunette OR",
    reference: "22013",
    price: 1790,
    image: "/whop4.jpeg",
    condition: "Très bon",
    category: "Classique",
    details: "Lunette OR • Index diamants • Diamètre 37mm • Garantie 12 mois • Mouvement automatique",
    sold: true,
  },
  {
    id: "tag-heuer-carrera-twin-time",
    brand: "TAG HEUER",
    model: "Carrera Twin-Time",
    reference: "Millésime 2022",
    price: 2190,
    image: "/whop5.jpeg",
    condition: "Excellent",
    year: 2022,
    category: "Sport",
    details: "Full set • Fond transparent • Diamètre 41mm • Bracelet acier • Garantie 12 mois • Mouvement automatique",
  },
  {
    id: "eberhard-co-les-quantiemes-36012",
    brand: "EBERHARD & CO",
    model: "Les Quantièmes",
    reference: "36012",
    price: 1590,
    image: "/photos/eberhard-co-les-quantiemes-36012.jpg",
    condition: "Très bon",
    category: "Classique",
    details: "Argent plaqué OR • Triple calendar automatique • Diamètre 33mm • Cuir marron • Garantie 12 mois",
  },
  {
    id: "rolex-oyster-perpetual-114200",
    brand: "ROLEX",
    model: "Oyster Perpetual",
    reference: "114200",
    price: 4850,
    image: "/beq.jpeg",
    condition: "Très bon",
    year: 2017,
    category: "Classique",
    details: "Carte d'origine • Bracelet Oyster • Diamètre 34mm • Garantie 12 mois • Mouvement automatique",
    sold: true,
  },
  {
    id: "rolex-datejust-16013-or-acier",
    brand: "ROLEX",
    model: "Datejust OR/ACIER",
    reference: "16013",
    price: 5850,
    image: "/beq2.jpeg",
    condition: "Très bon",
    year: 1988,
    category: "Classique",
    details: "Lunette cannelée OR • Bracelet jubilée OR/acier refait à neuf • Cadran Tapestry bleu très rare • Diamètre 36mm • Garantie 12 mois • Mouvement automatique",
    sold: true,
  },
  {
    id: "rolex-oyster-precision-6426",
    brand: "ROLEX",
    model: "Oyster Précision",
    reference: "6426",
    price: 2650,
    image: "/tomzer02.jpeg",
    condition: "Très bon",
    year: 1971,
    category: "Classique",
    details: "Boîtier acier • Bracelet cuir • Diamètre 34mm • Garantie 12 mois • Calibre remontage manuel manufacturé Rolex",
    sold: true,
  },
  {
    id: "omega-seamaster-aqua-terra-2518-30-ii",
    brand: "OMEGA",
    model: "Seamaster Aqua Terra",
    reference: "2518.30",
    price: 1390,
    image: "/whop7.jpeg",
    condition: "Très bon",
    year: 2006,
    category: "Classique",
    details: "Carte d'origine • Bracelet acier • Garantie 12 mois • Mouvement quartz",
    sold: true,
  },
  {
    id: "cartier-santos-0901",
    brand: "CARTIER",
    model: "Santos",
    reference: "0901",
    price: 3500,
    image: "/photos/cartier-santos-0901.jpg",
    condition: "Très bon",
    category: "Classique",
    details: "Boîtier et bracelet acier • Diamètre 24mm • Pochette SAV Cartier + factures d'entretien • Garantie 12 mois • Mouvement automatique",
  },
  {
    id: "zenith-vintage-remontage-manuel",
    brand: "ZÉNITH",
    model: "Vintage",
    reference: "Remontage manuel",
    price: 500,
    image: "/photos/zenith-vintage-remontage-manuel.jpg",
    condition: "Très bon",
    category: "Classique",
    details: "Boîtier acier • Bracelet cuir • Garantie 12 mois • Mouvement remontage manuel",
  },
  {
    id: "baume-mercier-chrono-automatique",
    brand: "BAUME & MERCIER",
    model: "Chronographe",
    reference: "Automatique",
    price: 950,
    image: "/banwhop3.jpeg",
    condition: "Très bon",
    category: "Sport",
    details: "Boîtier acier • Bracelet cuir • Garantie 12 mois • Chronographe automatique",
    sold: true,
  },
  {
    id: "omega-seamaster-plaque-or-rose",
    brand: "OMEGA",
    model: "Seamaster",
    reference: "Plaqué or rose — Remontage manuel",
    price: 1050,
    image: "/photos/omega-seamaster-plaque-or-rose.jpg",
    condition: "Très bon",
    category: "Classique",
    details: "Plaqué or rose • Bracelet milanais • Garantie 12 mois • Calibre remontage manuel manufacturé Omega",
  },
  {
    id: "bulova-vintage-automatique",
    brand: "BULOVA",
    model: "Vintage",
    reference: "Automatique",
    price: 550,
    image: "/photos/bulova-vintage-automatique.jpg",
    condition: "Très bon",
    category: "Classique",
    details: "Boîtier acier • Bracelet grain de riz • Garantie 12 mois • Mouvement automatique",
  },
  {
    id: "movado-manufacture-automatique",
    brand: "MOVADO",
    model: "Manufacture",
    reference: "Automatique",
    price: 850,
    image: "/photos/movado-manufacture-automatique.jpg",
    condition: "Très bon",
    category: "Classique",
    details: "Boîtier acier • Bracelet cuir • Garantie 12 mois • Mouvement automatique manufacturé Movado",
  },
  {
    id: "omega-bumper-automatique-800",
    brand: "OMEGA",
    model: "Bumper",
    reference: "Automatique bumper",
    price: 800,
    image: "/wa-omega-bumper.jpg",
    condition: "Très bon",
    category: "Classique",
    details: "Boîtier acier • Bracelet daim beige • Garantie 12 mois • Mouvement automatique bumper",
  },
  {
    id: "bulova-vintage-automatique-400",
    brand: "BULOVA",
    model: "Vintage",
    reference: "Automatique",
    price: 400,
    image: "/wa-bulova-vintage.jpg",
    condition: "Très bon",
    category: "Classique",
    details: "Boîtier acier • Bracelet cuir noir • Garantie 12 mois • Mouvement automatique",
  },
  {
    id: "tudor-geneve-coussin-bicolore",
    brand: "TUDOR",
    model: "Genève",
    reference: "Boîtier coussin bicolore",
    price: 1350,
    image: "/wa-tudor-geneve.jpg",
    condition: "Très bon",
    category: "Classique",
    details: "Boîtier coussin bicolore • Diamètre 37mm • Bracelet acier bicolore doré • Garantie 12 mois • Mouvement automatique",
  },
  {
    id: "eterna-tangaroa-automatique",
    brand: "ETERNA",
    model: "Tangaroa",
    reference: "Automatique",
    price: 950,
    image: "/wa-eterna-tangaroa.jpg",
    condition: "Très bon",
    category: "Classique",
    details: "Full set, boîte et papiers • Bracelet cuir • Garantie 12 mois • Mouvement automatique",
  },
  {
    id: "tudor-day-date-cadran-lin",
    sold: true,
    brand: "TUDOR",
    model: "Day-Date",
    reference: "Cadran lin — Lunette cannelée",
    price: 1600,
    image: "/wa-tudor-day-date.jpg",
    condition: "Très bon",
    category: "Classique",
    details: "Cadran lin • Lunette cannelée dorée • Bracelet acier bicolore doré • Garantie 12 mois • Mouvement automatique",
  },
  {
    id: "tudor-black-bay-54-blue-lagoon-2026",
    brand: "TUDOR",
    model: "Black Bay 54 \"Blue Lagoon\"",
    reference: "Circa 2026",
    price: 4200,
    image: "/wa-tudor-bb54.jpg",
    condition: "Excellent",
    year: 2026,
    category: "Sport",
    details: "Full set, boîte et papiers d'origine • Garantie Tudor • Bracelet acier • Mouvement automatique",
  },
  {
    id: "girard-perregaux-monte-carlo-edition-limitee",
    brand: "GIRARD-PERREGAUX",
    model: "Monte Carlo",
    reference: "Édition limitée 250 ex.",
    price: 2450,
    image: "/wa-gp-monte-carlo.jpg",
    condition: "Excellent",
    category: "Sport",
    details: "Édition limitée à 250 ex. monde • Full set, boîte et papiers d'origine • Bracelet cuir • Garantie 12 mois • Mouvement automatique",
  },
  {
    id: "tudor-prince-date-index-diamants",
    brand: "TUDOR",
    model: "Prince Date",
    reference: "Cadran lin — Index diamants",
    price: 1600,
    image: "/wa-tudor-prince-date.jpg",
    condition: "Très bon",
    category: "Classique",
    details: "Cadran lin • Index diamants • Lunette cannelée dorée • Bracelet acier bicolore doré • Garantie 12 mois • Mouvement automatique",
  },
  {
    id: "hamilton-jazzmaster-auto-chrono-h32586511",
    brand: "HAMILTON",
    model: "Jazzmaster Auto Chrono",
    reference: "H32586511",
    price: 1400,
    image: "/wa-hamilton-jazzmaster-chrono.jpg",
    condition: "Excellent",
    category: "Classique",
    details: "Full set boîte et papiers • Encore sous garantie Hamilton • Bracelet cuir marron d'origine • 42 mm • Chronographe automatique H-21",
  },
  {
    id: "universal-geneve-uni-compax-vintage",
    brand: "UNIVERSAL GENÈVE",
    model: "Uni-Compax",
    reference: "Circa 1940-1950",
    price: 2100,
    image: "/wa-universal-geneve-uni-compax.jpg",
    condition: "Très bon",
    category: "Classique",
    details: "Chronographe remontage manuel • Aiguilles bleuies • Bracelet cuir d'autruche • Garantie 12 mois",
  },
];

const brands = ["Toutes", "BAUME & MERCIER", "BELL&ROSS", "BOUCHERON", "BREITLING", "BRISTON", "BULOVA", "CARTIER", "CHAUMET", "CHOPARD", "EBERHARD & CO", "ETERNA", "GIRARD-PERREGAUX", "HAMILTON", "HERBELIN", "HEUER", "LIP", "LONGINES", "MIDO", "MOVADO", "OMEGA", "ORIS", "PIAGET", "RADO", "ROLEX", "SEIKO", "TAG HEUER", "TISSOT", "TUDOR", "ULYSSE NARDIN", "UNIVERSAL GENÈVE", "ZÉNITH"];
const categories = ["Toutes", "Sport", "Classique"];
const conditions = ["Tous", "Comme neuf", "Excellent", "Très bon", "Bon"];

export default function MontresPage() {
  const [selectedBrand, setSelectedBrand] = useState("Toutes");
  const [selectedCategory, setSelectedCategory] = useState("Toutes");
  const [selectedCondition, setSelectedCondition] = useState("Tous");
  const [sortBy, setSortBy] = useState("featured");
  const [showSold, setShowSold] = useState(false);

  const filteredWatches = watches.filter((watch) => {
    if (selectedBrand !== "Toutes" && watch.brand !== selectedBrand) return false;
    if (selectedCategory !== "Toutes" && watch.category !== selectedCategory) return false;
    if (selectedCondition !== "Tous" && watch.condition !== selectedCondition) return false;
    if (showSold) return !!watch.sold;
    return !watch.sold;
  });

  const sortedWatches = [...filteredWatches].sort((a, b) => {
    switch (sortBy) {
      case "price-asc":
        return a.price - b.price;
      case "price-desc":
        return b.price - a.price;
      case "year-desc":
        return (b.year || 0) - (a.year || 0);
      default:
        return 0;
    }
  });

  return (
    <>
      {/* Hero Section */}
      <section className="relative pt-32 pb-16 bg-navy-900">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-gold-400/5 rounded-full blur-3xl" />
        </div>

        <div className="container-luxury relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <span className="text-gold-400 text-sm tracking-[0.2em] font-body">
              NOTRE COLLECTION
            </span>
            <h1 className="font-display text-display-md md:text-display-lg font-semibold text-cream mt-4 mb-6">
              Montres de luxe
            </h1>
            <p className="text-cream/70 text-lg leading-relaxed">
              Découvrez notre sélection de montres d&apos;exception, toutes authentifiées
              et garanties. Chaque pièce est soigneusement sélectionnée et préparée
              par nos experts.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filters Section */}
      <section className="sticky top-[72px] z-30 bg-cream border-b border-gray-200 py-4">
        <div className="container-luxury">
          <div className="flex flex-wrap gap-4 items-center justify-between">
            {/* Filters */}
            <div className="flex flex-wrap gap-3">
              {/* Brand Filter */}
              <select
                value={selectedBrand}
                onChange={(e) => setSelectedBrand(e.target.value)}
                className="px-4 py-2 bg-white border border-gray-200 rounded-sm text-sm text-navy-900 focus:outline-none focus:border-gold-400"
              >
                {brands.map((brand) => (
                  <option key={brand} value={brand}>
                    {brand === "Toutes" ? "Toutes les marques" : brand}
                  </option>
                ))}
              </select>

              {/* Category Filter */}
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="px-4 py-2 bg-white border border-gray-200 rounded-sm text-sm text-navy-900 focus:outline-none focus:border-gold-400"
              >
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category === "Toutes" ? "Toutes catégories" : category}
                  </option>
                ))}
              </select>

              {/* Condition Filter */}
              <select
                value={selectedCondition}
                onChange={(e) => setSelectedCondition(e.target.value)}
                className="px-4 py-2 bg-white border border-gray-200 rounded-sm text-sm text-navy-900 focus:outline-none focus:border-gold-400"
              >
                {conditions.map((condition) => (
                  <option key={condition} value={condition}>
                    {condition === "Tous" ? "Tous états" : condition}
                  </option>
                ))}
              </select>

              {/* Sold Filter */}
              <button
                onClick={() => setShowSold(!showSold)}
                className={`px-4 py-2 rounded-sm text-sm font-medium border transition-colors ${
                  showSold
                    ? "bg-red-600 border-red-600 text-white"
                    : "bg-white border-gray-200 text-navy-900 hover:border-red-400 hover:text-red-600"
                }`}
              >
                Vendues
              </button>
            </div>

            {/* Sort */}
            <div className="flex items-center gap-2">
              <span className="text-sm text-charcoal/60">Trier par :</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-4 py-2 bg-white border border-gray-200 rounded-sm text-sm text-navy-900 focus:outline-none focus:border-gold-400"
              >
                <option value="featured">En vedette</option>
                <option value="price-asc">Prix croissant</option>
                <option value="price-desc">Prix décroissant</option>
                <option value="year-desc">Plus récent</option>
              </select>
            </div>
          </div>

          {/* Results count */}
          <p className="text-sm text-charcoal/60 mt-4">
            {sortedWatches.length} montre{sortedWatches.length > 1 ? "s" : ""} {showSold ? "vendue" : "disponible"}{sortedWatches.length > 1 ? "s" : ""}
          </p>
        </div>
      </section>

      {/* Watches Grid */}
      <section className="section-padding bg-cream">
        <div className="container-luxury">
          <AnimatePresence mode="wait">
            {sortedWatches.length > 0 ? (
              <motion.div
                key="grid"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="grid grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8"
              >
                {sortedWatches.map((watch) => (
                  <WatchCard key={watch.id} {...watch} />
                ))}
              </motion.div>
            ) : (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-center py-20"
              >
                <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gray-100 flex items-center justify-center">
                  <svg
                    className="w-10 h-10 text-gray-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <h3 className="font-display text-xl font-semibold text-navy-900 mb-2">
                  Aucune montre trouvée
                </h3>
                <p className="text-charcoal/60 mb-6">
                  Modifiez vos filtres pour voir plus de résultats.
                </p>
                <button
                  onClick={() => {
                    setSelectedBrand("Toutes");
                    setSelectedCategory("Toutes");
                    setSelectedCondition("Tous");
                  }}
                  className="btn-secondary"
                >
                  Réinitialiser les filtres
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-navy-900">
        <div className="container-luxury">
          <div className="max-w-3xl mx-auto text-center">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="font-display text-display-sm md:text-display-md font-semibold text-cream mb-6"
            >
              Vous ne trouvez pas votre bonheur ?
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-cream/70 text-lg mb-8"
            >
              Contactez-nous avec votre recherche. Notre réseau nous permet de sourcer
              les montres les plus rares pour vous.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <a
                href="https://wa.me/33532189017?text=Bonjour, je recherche une montre spécifique..."
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                Nous contacter sur WhatsApp
              </a>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
