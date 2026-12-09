"use client";

import { useParams } from "next/navigation";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

// Données des montres
const watchesData: Record<string, {
  id: string;
  brand: string;
  model: string;
  reference: string;
  price: number;
  originalPrice?: number;
  image: string;
  images?: string[];
  condition: string;
  year?: number;
  category: string;
  details: string;
  sold?: boolean;
  description: string;
  specifications: {
    movement: string;
    case: string;
    dial: string;
    bracelet: string;
    waterResistance: string;
    diameter: string;
  };
  included: string[];
  highlights: string[];
}> = {
  "girard-perregaux-monte-carlo-1965": {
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
    description: "La Girard-Perregaux Monte-Carlo 1965 est une pièce d'exception qui rend hommage à l'histoire prestigieuse de la manufacture. Cette édition limitée à 250 exemplaires dans le monde célèbre l'élégance intemporelle de l'horlogerie suisse. Son design classique/sport en fait une montre polyvalente, parfaite pour toutes les occasions.",
    specifications: {
      movement: "Automatique manufacture Girard-Perregaux",
      case: "Acier inoxydable poli/satiné",
      dial: "Cadran argenté avec index appliqués",
      bracelet: "Bracelet cuir avec boucle déployante",
      waterResistance: "30 mètres",
      diameter: "40 mm",
    },
    included: [
      "Montre en excellent état",
      "Boîte d'origine Girard-Perregaux",
      "Certificat d'authenticité",
      "Manuel d'utilisation",
      "Garantie HOREVA 12 mois",
    ],
    highlights: [
      "Édition limitée 250 exemplaires monde",
      "Mouvement manufacture suisse",
      "Full set complet",
      "État de conservation excellent",
      "Investissement horloger de qualité",
    ],
  },
  "rolex-submariner-kermit": {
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
    description: "La Rolex Submariner 16610LV, surnommée \"Kermit\" par les collectionneurs en raison de sa lunette verte, est l'une des références les plus recherchées de la collection Submariner. Produite de 2003 à 2010 pour célébrer le 50ème anniversaire de la Submariner, cette pièce est devenue un véritable classique et une référence incontournable pour tout collectionneur sérieux.",
    specifications: {
      movement: "Automatique Rolex Calibre 3135",
      case: "Acier Oystersteel 904L",
      dial: "Cadran noir avec index luminescents",
      bracelet: "Bracelet Oyster avec fermoir Oysterlock",
      waterResistance: "300 mètres",
      diameter: "40 mm",
    },
    included: [
      "Montre en excellent état",
      "Boîte Rolex d'origine",
      "Certificat d'authenticité Rolex",
      "Manuel et documentation",
      "Garantie HOREVA 12 mois",
    ],
    highlights: [
      "Édition anniversaire 50 ans Submariner",
      "Lunette verte \"Kermit\" iconique",
      "Calibre manufacture Rolex",
      "Full set complet et authentique",
      "Forte valeur de collection",
    ],
  },
  "bell-ross-br03-92": {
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
    description: "La Bell&Ross BR03-92 est une icône de l'horlogerie moderne, inspirée des instruments de cockpit d'aviation. Cette édition limitée à 250 exemplaires dans le monde représente une opportunité unique d'acquérir une pièce de collection très recherchée. Son design carré emblématique et sa lisibilité exceptionnelle en font une montre sportive de caractère, parfaite pour les passionnés d'aviation et d'horlogerie contemporaine.",
    specifications: {
      movement: "Automatique Bell&Ross",
      case: "Acier inoxydable avec lunette céramique",
      dial: "Cadran noir mat avec index luminescents",
      bracelet: "Bracelet caoutchouc avec boucle déployante",
      waterResistance: "100 mètres",
      diameter: "42 mm",
    },
    included: [
      "Montre en excellent état",
      "Boîte Bell&Ross d'origine",
      "Certificat d'authenticité",
      "Manuel d'utilisation",
      "Carte de garantie",
      "Garantie HOREVA 12 mois",
    ],
    highlights: [
      "Édition limitée 250 exemplaires monde",
      "Design iconique inspiré de l'aviation",
      "Boîtier carré emblématique",
      "Full set complet",
      "État de conservation excellent",
      "Pièce de collection recherchée",
    ],
  },
  "bell-ross-123-commando": {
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
    description: "La Bell&Ross 123 Commando de 2022 incarne l'esprit militaire et l'horlogerie instrumentale de la marque. Cette pièce en excellent état est livrée en full set avec boîte et papiers. Son mouvement automatique fiable et son design sportif en font une montre robuste au quotidien. Un bracelet silicone neuf est offert avec la montre.",
    specifications: {
      movement: "Automatique Bell&Ross",
      case: "Acier inoxydable",
      dial: "Cadran avec index luminescents",
      bracelet: "Bracelet caoutchouc / Silicone neuf offert",
      waterResistance: "100 mètres",
      diameter: "41 mm",
    },
    included: [
      "Montre en excellent état",
      "Full set : boîte et papiers",
      "Bracelet silicone neuf offert",
      "Garantie HOREVA 12 mois",
    ],
    highlights: [
      "Millésime 2022",
      "Full set boîte et papiers",
      "État excellent",
      "Bracelet silicone neuf offert",
      "Mouvement automatique",
      "Design sport Commando",
    ],
  },
  "universal-geneve-gilt-shadow": {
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
    description: "La Universal Genève Gilt Shadow est une pièce vintage authentique des années 60, représentant l'âge d'or de l'horlogerie suisse. Ce millésime rare est équipé du célèbre mouvement automatique microrotor, une prouesse technique pour l'époque. Son cadran doré (gilt) lui confère un charme intemporel et une élégance discrète. Cette montre classique est parfaite pour les collectionneurs à la recherche d'une pièce vintage abordable avec une véritable âme horlogère.",
    specifications: {
      movement: "Automatique microrotor Universal Genève",
      case: "Acier inoxydable",
      dial: "Cadran doré (gilt) avec index appliqués",
      bracelet: "Bracelet cuir",
      waterResistance: "30 mètres",
      diameter: "34 mm",
    },
    included: [
      "Montre en bon état",
      "Bracelet cuir",
      "Garantie HOREVA 12 mois",
    ],
    highlights: [
      "Authentique millésime années 60",
      "Mouvement microrotor légendaire",
      "Cadran gilt d'époque",
      "Manufacture suisse Universal Genève",
      "Prix très accessible pour du vintage",
      "Patine naturelle authentique",
    ],
  },
  "rado-true": {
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
    description: "La Rado True représente l'excellence de l'horlogerie contemporaine suisse, alliant innovation technologique et design raffiné. Cette pièce 2025 en état excellent incarne la philosophie Rado de créer des montres ultra-résistantes et intemporelles. Avec sa céramique high-tech et son mouvement automatique de précision, la True est une montre polyvalente qui s'adapte aussi bien à un style classique que sportif. Bénéficiant d'une garantie exceptionnelle de 36 mois, c'est un investissement sûr pour les amateurs d'horlogerie moderne.",
    specifications: {
      movement: "Automatique Rado",
      case: "Céramique high-tech",
      dial: "Cadran avec index appliqués",
      bracelet: "Bracelet céramique intégré",
      waterResistance: "50 mètres",
      diameter: "40 mm",
    },
    included: [
      "Montre en excellent état",
      "Boîte Rado d'origine",
      "Certificat d'authenticité",
      "Manuel d'utilisation",
      "Carte de garantie internationale",
      "Garantie constructeur 36 mois",
      "Garantie HOREVA 12 mois additionnelle",
    ],
    highlights: [
      "Modèle 2025 dernière génération",
      "Céramique high-tech ultra-résistante",
      "Garantie exceptionnelle de 36 mois",
      "Design polyvalent classique/sport",
      "Manufacture suisse Rado",
      "État excellent comme neuf",
    ],
  },
  "cartier-must": {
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
    description: "La Must de Cartier est une icône intemporelle de l'horlogerie de luxe, lancée dans les années 70. Cette pièce vintage en vermeil (argent plaqué or) incarne l'élégance parisienne à la française et le raffinement de la maison Cartier. Son boîtier Tank emblématique et son cadran épuré en font une montre dress classique par excellence. Équipée d'un mouvement quartz fiable, cette Must de Cartier est une porte d'entrée accessible dans l'univers prestigieux de la manufacture parisienne.",
    specifications: {
      movement: "Quartz",
      case: "Vermeil (argent plaqué or)",
      dial: "Cadran crème avec chiffres romains",
      bracelet: "Bracelet cuir avec boucle ardillon",
      waterResistance: "30 mètres",
      diameter: "30 mm",
    },
    included: [
      "Montre en bon état",
      "Bracelet cuir",
      "Garantie HOREVA 12 mois",
    ],
    highlights: [
      "Authentique millésime années 70",
      "Icône Cartier Must légendaire",
      "Boîtier Tank en vermeil",
      "Élégance parisienne intemporelle",
      "Prix accessible pour du Cartier vintage",
      "Mouvement quartz fiable",
    ],
  },
  "cartier-santos-or-acier-w2sa0038": {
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
    description: "La Cartier Santos OR/ACIER (réf. W2SA0038) de 2025 est une interprétation contemporaine de l’icône créée pour l’aviateur Alberto Santos-Dumont. Son boîtier mêlant or et acier lui confère une présence élégante et moderne, parfaitement adaptée aussi bien au quotidien qu’aux occasions habillées. Cette pièce de première main, livrée en full set avec boîte et papiers, bénéficie d’une garantie étendue jusqu’en 2033, ce qui en fait un choix rassurant et pérenne pour un amateur de Cartier.",
    specifications: {
      movement: "Quartz Cartier",
      case: "Acier et or (OR/ACIER)",
      dial: "Cadran avec chiffres romains et chemin de fer",
      bracelet: "Bracelet cuir",
      waterResistance: "100 mètres",
      diameter: "38 x 27.5 mm",
    },
    included: [
      "Montre en excellent état",
      "Boîte Cartier d’origine",
      "Papiers / livret",
      "Garantie 8 ans (jusqu’en 2033)",
      "Première main",
    ],
    highlights: [
      "Modèle Santos OR/ACIER emblématique",
      "Millésime 2025, première main",
      "Full set : boîte et papiers",
      "Garantie étendue jusqu’en 2033",
      "Design classique et moderne à la fois",
      "Mouvement quartz Cartier fiable",
    ],
    sold: true,
  },
  "ferrari-by-cartier-quartz": {
    id: "ferrari-by-cartier-quartz",
    brand: "CARTIER",
    model: "Ferrari by Cartier",
    reference: "Mouvement quartz",
    price: 200,
    image: "/tomzer01.jpeg",
    condition: "Bon",
    category: "Classique",
    details: "Boîtier acier • Diamètre 26mm • Garantie 12 mois • Mouvement quartz",
    description: "La Ferrari by Cartier est une collaboration iconique entre la maison Cartier et la marque automobile Ferrari. Ce modèle au boîtier acier de 26 mm, animé d'un mouvement quartz fiable, incarne l'élégance sportive et le savoir-faire Cartier. Une pièce de collection accessible pour les amateurs des deux univers de prestige.",
    specifications: {
      movement: "Quartz Cartier",
      case: "Acier inoxydable",
      dial: "Cadran Ferrari by Cartier",
      bracelet: "Bracelet cuir ou acier",
      waterResistance: "30 mètres",
      diameter: "26 mm",
    },
    included: [
      "Montre en bon état",
      "Bracelet",
      "Garantie HOREVA 12 mois",
    ],
    highlights: [
      "Collaboration Ferrari × Cartier",
      "Mouvement quartz fiable",
      "Boîtier acier 26 mm",
      "Pièce de collection abordable",
      "Design sport-luxe iconique",
    ],
  },
  "cartier-colisee-or-18k": {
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
    description: "La Cartier Colisée est une montre dame de prestige en or massif 18 carats, produite circa 1992. Son bracelet « billes » en or massif, signature esthétique intemporelle de la maison Cartier, confère à cette pièce une richesse et une élégance rares. Animée d'un mouvement quartz manufacturé Cartier, elle incarne le summum du luxe horloger de la rue de la Paix. Une pièce d'exception pour les amateurs d'or et de l'art de vivre à la française.",
    specifications: {
      movement: "Quartz manufacturé Cartier",
      case: "Or jaune 18 carats",
      dial: "Cadran Cartier Colisée",
      bracelet: "Bracelet \"billes\" Cartier Or massif 18 carats",
      waterResistance: "30 mètres",
      diameter: "25 mm",
    },
    included: [
      "Montre en très bon état",
      "Bracelet billes or massif d'origine",
      "Garantie HOREVA 12 mois",
    ],
    highlights: [
      "Or massif 18 carats — montre et bracelet",
      "Bracelet \"billes\" iconique Cartier",
      "Manufacture Cartier Paris circa 1992",
      "Mouvement quartz manufacturé Cartier",
      "Diamètre 25 mm — élégance féminine",
      "Pièce d'investissement en or massif",
    ],
  },
  "piaget-altiplano-gold": {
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
    description: "La Piaget Altiplano est l'incarnation de l'excellence horlogère suisse et du luxe discret. Cette pièce vintage des années 60 en or 18 carats (750/1000) est équipée du légendaire mouvement automatique micro-rotor calibre 12P, une véritable prouesse technique de l'horlogerie fine. Avec son profil ultra-plat caractéristique et son élégance intemporelle, l'Altiplano représente le summum de la montre habillée classique. Ce millésime en excellent état est une pièce de collection recherchée par les connaisseurs.",
    specifications: {
      movement: "Automatique micro-rotor Piaget Calibre 12P",
      case: "Or jaune 18 carats (750/1000)",
      dial: "Cadran doré avec index appliqués",
      bracelet: "Bracelet cuir avec boucle en or",
      waterResistance: "30 mètres",
      diameter: "34 mm",
    },
    included: [
      "Montre en excellent état",
      "Bracelet cuir avec boucle en or",
      "Garantie HOREVA 12 mois",
    ],
    highlights: [
      "Boîtier en or 18 carats authentique",
      "Légendaire calibre 12P micro-rotor",
      "Millésime années 60 recherché",
      "Design ultra-plat iconique",
      "Manufacture de haute horlogerie Piaget",
      "État de conservation excellent",
    ],
  },
  "ulysse-nardin": {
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
    description: "Ulysse Nardin, manufacture suisse fondée en 1846, est réputée pour son expertise horlogère et ses montres de marine de précision. Cette pièce vintage à remontage manuel incarne l'artisanat horloger traditionnel et le charme authentique des montres mécaniques d'antan. En très bon état, cette Ulysse Nardin offre une expérience horlogère pure avec son mouvement manuel qui crée un lien unique entre le porteur et sa montre. Une pièce de caractère pour les amateurs d'horlogerie classique.",
    specifications: {
      movement: "Remontage manuel Ulysse Nardin",
      case: "Acier inoxydable",
      dial: "Cadran avec index appliqués",
      bracelet: "Bracelet cuir",
      waterResistance: "30 mètres",
      diameter: "35 mm",
    },
    included: [
      "Montre en très bon état",
      "Bracelet cuir",
      "Garantie HOREVA 12 mois",
    ],
    highlights: [
      "Manufacture suisse Ulysse Nardin (fondée en 1846)",
      "Mouvement remontage manuel authentique",
      "État de conservation très bon",
      "Charme horloger traditionnel",
      "Expérience mécanique pure",
      "Prix accessible pour du Ulysse Nardin",
    ],
  },
  "longines-saint-imier-chrono": {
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
    description: "La Longines Saint-Imier Collection rend hommage au village suisse où fut fondée la manufacture en 1832. Ce chronographe automatique des années 2010 allie élégance classique et fonctionnalité sportive. En excellent état avec sa boîte d'origine, cette pièce incarne le savoir-faire horloger de Longines avec son mouvement chronographe automatique précis et fiable. Son design intemporel en fait une montre polyvalente, parfaite aussi bien pour le quotidien que pour les occasions spéciales.",
    specifications: {
      movement: "Automatique chronographe Longines",
      case: "Acier inoxydable",
      dial: "Cadran avec compteurs de chronographe",
      bracelet: "Bracelet cuir avec boucle déployante",
      waterResistance: "30 mètres",
      diameter: "41 mm",
    },
    included: [
      "Montre en excellent état",
      "Boîte Longines d'origine",
      "Manuel d'utilisation",
      "Garantie HOREVA 12 mois",
    ],
    highlights: [
      "Collection Saint-Imier prestigieuse",
      "Chronographe automatique",
      "Millésime 2010's récent",
      "État excellent avec boîte",
      "Design polyvalent classique/sport",
      "Manufacture suisse Longines",
    ],
  },
  "rolex-gmt-master-ii-16710": {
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
    description: "La Rolex GMT Master II 16710 est l'une des références les plus emblématiques de l'horlogerie sportive de luxe. Ce millésime des années 80 en excellent état est équipé du mouvement automatique Rolex et représente une période charnière de l'histoire de la GMT. Cette pièce exceptionnelle est livrée avec sa boîte d'origine et deux lunettes interchangeables : la célèbre Coke (rouge et noir) et la lunette noire, offrant ainsi une polyvalence unique. Un investissement horloger de premier ordre.",
    specifications: {
      movement: "Automatique Rolex Calibre 3185",
      case: "Acier Oystersteel",
      dial: "Cadran noir avec index luminescents",
      bracelet: "Bracelet Oyster avec fermoir Oysterlock",
      waterResistance: "100 mètres",
      diameter: "40 mm",
    },
    included: [
      "Montre en excellent état",
      "Boîte Rolex d'origine",
      "2 lunettes (Coke rouge/noir + Black)",
      "Manuel et documentation",
      "Garantie HOREVA 12 mois",
    ],
    highlights: [
      "Millésime années 80 très recherché",
      "2 lunettes interchangeables incluses",
      "Calibre manufacture Rolex 3185",
      "Boîte d'origine complète",
      "État de conservation excellent",
      "Icône de l'horlogerie sportive",
    ],
  },
  "rolex-explorer-2004": {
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
    description: "La Rolex Explorer de 2004 incarne l'esprit d'aventure et la robustesse légendaire de la marque. Pensée pour accompagner les explorateurs dans les conditions les plus exigeantes, cette pièce en excellent état est équipée d'un mouvement automatique fiable et précis. Son design classique/sport en fait une montre polyvalente, parfaitement adaptée à un usage quotidien tout en conservant une forte identité horlogère.",
    specifications: {
      movement: "Automatique Rolex",
      case: "Acier Oystersteel",
      dial: "Cadran noir avec index et chiffres arabes",
      bracelet: "Bracelet Oyster avec fermoir Oysterlock",
      waterResistance: "100 mètres",
      diameter: "36 mm",
    },
    included: [
      "Montre en excellent état",
      "Boîte Rolex d'origine",
      "Papiers / livret",
      "Garantie HOREVA 12 mois",
      "Première main",
    ],
    highlights: [
      "Millésime 2004",
      "Modèle Explorer iconique",
      "Full set : boîte et papiers",
      "Première main",
      "Mouvement automatique Rolex",
      "Montre classique/sport polyvalente",
    ],
  },
  "heuer-daytona-chrono": {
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
    description: "La Heuer Daytona Chrono des années 70 est une pièce de collection exceptionnelle qui incarne l'âge d'or de l'horlogerie sportive avant que TAG ne fusionne avec Heuer en 1985. Ce chronographe automatique vintage en très bon état représente l'héritage légendaire de la marque dans le monde du sport automobile et de la course. Avec son esthétique racing caractéristique et son mouvement automatique robuste, cette Heuer est une opportunité rare d'acquérir une pièce historique de l'une des manufactures les plus prestigieuses.",
    specifications: {
      movement: "Automatique chronographe",
      case: "Acier inoxydable",
      dial: "Cadran avec compteurs de chronographe",
      bracelet: "Bracelet acier",
      waterResistance: "50 mètres",
      diameter: "39 mm",
    },
    included: [
      "Montre en très bon état",
      "Bracelet acier",
      "Garantie HOREVA 12 mois",
    ],
    highlights: [
      "Authentique millésime années 70",
      "Heuer avant TAG (pré-1985)",
      "Chronographe automatique racing",
      "État de conservation très bon",
      "Héritage sport automobile",
      "Pièce de collection recherchée",
    ],
  },
  "hamilton-ventura-automatique-h245850": {
    id: "hamilton-ventura-automatique-h245850",
    brand: "HAMILTON",
    model: "Ventura automatique",
    reference: "H245850",
    price: 1090,
    image: "/photos/hamilton-ventura-automatique-h245850.jpg",
    condition: "Très bon",
    category: "Classique",
    details: "Full set, boîte et papiers • Garantie 12 mois • Mouvement automatique visible",
    description: "La Hamilton Ventura automatique H245850 reprend la silhouette triangulaire iconique de la Ventura dans une version mécanique contemporaine. Son mouvement automatique visible apporte une présence horlogère forte et permet d'apprécier la mécanique au poignet comme côté fond. Livrée en full set avec boîte et papiers, cette pièce associe design immédiatement reconnaissable, caractère vintage et confort d'une montre automatique moderne.",
    specifications: {
      movement: "Automatique visible",
      case: "Acier inoxydable",
      dial: "Cadran ouvert avec mouvement apparent",
      bracelet: "Bracelet cuir",
      waterResistance: "50 mètres",
      diameter: "42.5 mm",
    },
    included: [
      "Montre en très bon état",
      "Boîte Hamilton d'origine",
      "Papiers / livret",
      "Garantie HOREVA 12 mois",
    ],
    highlights: [
      "Référence H245850",
      "Mouvement automatique visible",
      "Design Ventura iconique",
      "Full set : boîte et papiers",
      "Garantie HOREVA 12 mois",
      "Pièce de caractère au style immédiatement identifiable",
    ],
  },
  "tudor-oyster-elegante": {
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
    description: "La Tudor Oyster des années 70 incarne l'élégance discrète et le savoir-faire horloger de la marque sœur de Rolex. Cette pièce vintage à remontage manuel en très bon état combine le charme authentique de l'horlogerie mécanique traditionnelle avec la robustesse légendaire du boîtier Oyster. Avec son design classique intemporel et son mouvement manuel qui crée un lien unique avec son porteur, cette Tudor est une opportunité d'acquérir une pièce de qualité à un prix accessible.",
    specifications: {
      movement: "Remontage manuel Tudor",
      case: "Acier inoxydable Oyster",
      dial: "Cadran avec index appliqués",
      bracelet: "Bracelet cuir",
      waterResistance: "30 mètres",
      diameter: "34 mm",
    },
    included: [
      "Montre en très bon état",
      "Bracelet cuir",
      "Garantie HOREVA 12 mois",
    ],
    highlights: [
      "Authentique millésime années 70",
      "Boîtier Oyster légendaire",
      "Mouvement remontage manuel",
      "Marque sœur de Rolex",
      "État de conservation très bon",
      "Prix accessible pour du Tudor vintage",
    ],
  },
  "tudor-ranger-ii-prince-oyster-date": {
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
    description: "La Tudor Ranger II Prince Oyster Date des années 70 est une pièce sportive emblématique de la collection Tudor. Équipée du légendaire boîtier Oyster et d'un mouvement automatique robuste, cette montre incarne la robustesse et la fiabilité qui ont fait la réputation de Tudor. Son design sport-élégant avec fonction date en fait une montre polyvalente parfaite pour tous les jours. En très bon état de conservation, cette Ranger II représente une excellente opportunité d'acquérir une montre de qualité manufacture à un prix accessible.",
    specifications: {
      movement: "Automatique Tudor",
      case: "Acier inoxydable Oyster",
      dial: "Cadran avec index appliqués et date",
      bracelet: "Bracelet acier Oyster",
      waterResistance: "100 mètres",
      diameter: "36 mm",
    },
    included: [
      "Montre en très bon état",
      "Bracelet acier Oyster",
      "Garantie HOREVA 12 mois",
    ],
    highlights: [
      "Authentique millésime années 70",
      "Collection Ranger II iconique",
      "Boîtier Oyster légendaire",
      "Mouvement automatique robuste",
      "Fonction date pratique",
      "État de conservation très bon",
    ],
    sold: true,
  },
  "longines-chrono-13zn": {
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
    description: "Cette Longines Chronographe équipée du légendaire calibre 13ZN de 1946 est une pièce historique exceptionnelle. Le calibre 13ZN est l'un des mouvements de chronographe les plus recherchés et respectés de l'histoire horlogère, réputé pour sa précision et sa fiabilité. Livré avec son extrait d'archives officiel Longines confirmant son authenticité, ce chronographe vintage en très bon état représente un investissement horloger de collection de premier ordre pour les connaisseurs d'horlogerie vintage.",
    specifications: {
      movement: "Remontage manuel Longines Calibre 13ZN",
      case: "Acier inoxydable",
      dial: "Cadran avec compteurs de chronographe",
      bracelet: "Bracelet cuir",
      waterResistance: "30 mètres",
      diameter: "36 mm",
    },
    included: [
      "Montre en très bon état",
      "Extrait d'archives Longines officiel",
      "Bracelet cuir",
      "Garantie HOREVA 12 mois",
    ],
    highlights: [
      "Millésime 1946 authentique",
      "Légendaire calibre 13ZN",
      "Extrait d'archives officiel inclus",
      "Chronographe vintage collector",
      "État de conservation très bon",
      "Pièce d'histoire horlogère",
    ],
  },
  "omega-seamaster-120-baby-proplof": {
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
    description: "La Omega Seamaster 120, surnommée affectueusement 'Baby Proplof' par les collectionneurs, est une icône des montres de plongée vintage des années 70. Avec son design robuste et distinctif inspiré de la légendaire Ploprof, cette Seamaster 120 offre une esthétique unique et un charisme incomparable. En très bon état de conservation, cette pièce vintage est équipée d'un mouvement automatique fiable et représente une opportunité rare d'acquérir une montre Omega de plongée historique très recherchée par les collectionneurs.",
    specifications: {
      movement: "Automatique Omega",
      case: "Acier inoxydable",
      dial: "Cadran avec index luminescents",
      bracelet: "Bracelet acier",
      waterResistance: "120 mètres",
      diameter: "41 mm",
    },
    included: [
      "Montre en très bon état",
      "Bracelet acier",
      "Garantie HOREVA 12 mois",
    ],
    highlights: [
      "Légendaire 'Baby Proplof'",
      "Authentique millésime années 70",
      "Design iconique de plongée",
      "Manufacture suisse Omega",
      "État de conservation très bon",
      "Pièce de collection recherchée",
    ],
  },
  "omega-dynamic-iii-3": {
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
    description: "L'Omega Dynamic III (3) de 1997 est une montre polyvalente qui allie élégance classique et fonctionnalité sportive. Cette pièce en très bon état de conservation incarne le savoir-faire Omega avec son mouvement automatique fiable et son design intemporel. Équipée d'un bracelet cuir Omega rouge distinctif, cette Dynamic III représente une opportunité accessible d'acquérir une montre Omega authentique des années 90, parfaite pour un usage quotidien ou sportif.",
    specifications: {
      movement: "Automatique Omega",
      case: "Acier inoxydable",
      dial: "Cadran avec index",
      bracelet: "Bracelet cuir Omega rouge",
      waterResistance: "50 mètres",
      diameter: "38 mm",
    },
    included: [
      "Montre en très bon état",
      "Bracelet cuir Omega rouge",
      "Garantie HOREVA 12 mois",
    ],
    highlights: [
      "Millésime 1997 authentique",
      "Mouvement automatique Omega",
      "Bracelet cuir Omega rouge distinctif",
      "Design classique/sport polyvalent",
      "État de conservation très bon",
      "Prix accessible pour une Omega",
    ],
  },
  "breitling-colt-ocean": {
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
    description: "La Breitling Colt Ocean de 2005 incarne l'esprit sportif et la robustesse de la marque suisse. Cette pièce en très bon état est livrée avec sa boîte, son livret et les gants Breitling d'origine. Son mouvement automatique fiable et son design classique/sport en font une montre polyvalente, idéale pour un usage quotidien ou en milieu marin. Une opportunité d'acquérir une Breitling authentique à un prix accessible.",
    specifications: {
      movement: "Automatique Breitling",
      case: "Acier inoxydable",
      dial: "Cadran avec index luminescents",
      bracelet: "Bracelet acier ou caoutchouc",
      waterResistance: "200 mètres",
      diameter: "41 mm",
    },
    included: [
      "Montre en très bon état",
      "Boîte Breitling d'origine",
      "Livret",
      "Gants Breitling",
      "Garantie HOREVA 12 mois",
    ],
    highlights: [
      "Millésime 2005",
      "Full set : boîte, livret et gants Breitling",
      "Mouvement automatique",
      "Design classique/sport",
      "État de conservation très bon",
      "Étanchéité 200 m",
    ],
  },
  "cartier-must21-or-acier": {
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
    description: "La Cartier Must21 OR/ACIER des années 90 est une pièce dame emblématique alliant acier et or, signature du style Cartier. Son design élégant et intemporel en fait une montre de joaillerie accessible à la maison Cartier. Équipée d'un mouvement quartz fiable, cette Must21 est parfaite pour accompagner un style féminin raffiné au quotidien.",
    specifications: {
      movement: "Quartz Cartier",
      case: "Acier et or (OR/ACIER)",
      dial: "Cadran avec index",
      bracelet: "Bracelet acier et or",
      waterResistance: "30 mètres",
      diameter: "28 mm",
    },
    included: [
      "Montre en bon état",
      "Bracelet acier et or",
      "Garantie HOREVA 12 mois",
    ],
    highlights: [
      "Authentique millésime années 90",
      "Bicolore OR/ACIER iconique Cartier",
      "Montre dame élégante",
      "Mouvement quartz fiable",
      "Maison Cartier prestigieuse",
      "Prix accessible pour du Cartier vintage",
    ],
    sold: true,
  },
  "tudor-oyster": {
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
    description: "La Tudor Oyster des années 70 incarne la sobriété et la robustesse de la marque sœur de Rolex. Cette pièce vintage à remontage manuel en très bon état offre une expérience horlogère mécanique pure et authentique. Le boîtier Oyster légendaire garantit une fiabilité à toute épreuve, faisant de cette Tudor un choix idéal pour les amateurs d'horlogerie classique à un prix accessible.",
    specifications: {
      movement: "Remontage manuel Tudor",
      case: "Acier inoxydable Oyster",
      dial: "Cadran avec index appliqués",
      bracelet: "Bracelet cuir",
      waterResistance: "30 mètres",
      diameter: "34 mm",
    },
    included: [
      "Montre en très bon état",
      "Bracelet cuir",
      "Garantie HOREVA 12 mois",
    ],
    highlights: [
      "Authentique millésime années 70",
      "Boîtier Oyster légendaire",
      "Mouvement remontage manuel",
      "Marque sœur de Rolex",
      "État de conservation très bon",
      "Prix accessible pour du Tudor vintage",
    ],
  },
  "tudor-prince31": {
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
    description: "La Tudor Prince31 des années 70 est une pièce de collection dotée d'une rarissime date roulette alternant rouge (jours pairs) et noir (jours impairs). Cette particularité horlogère unique en fait une montre recherchée des collectionneurs. Son mouvement automatique fiable et son excellent état de conservation font de cette Tudor Prince31 une opportunité rare dans l'univers du vintage accessible.",
    specifications: {
      movement: "Automatique Tudor",
      case: "Acier inoxydable",
      dial: "Cadran avec date roulette (rouge/noir)",
      bracelet: "Bracelet cuir",
      waterResistance: "30 mètres",
      diameter: "34 mm",
    },
    included: [
      "Montre en très bon état",
      "Bracelet cuir",
      "Garantie HOREVA 12 mois",
    ],
    highlights: [
      "Authentique millésime années 70",
      "Date roulette bicolore rouge/noir unique",
      "Mouvement automatique",
      "Marque sœur de Rolex",
      "État de conservation très bon",
      "Particularité collector recherchée",
    ],
  },
  "omega-ww1": {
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
    description: "Cette Omega WW1 des années 1910 est une pièce d'histoire exceptionnelle, portée par les soldats lors de la Première Guerre mondiale. Acquérir cette montre, c'est tenir entre ses mains plus d'un siècle d'histoire. Son mouvement à remontage manuel témoigne du savoir-faire horloger suisse de l'époque et sa robustesse légendaire lui a permis de traverser plus de 100 ans. Une pièce de collection rarissime à un prix très accessible.",
    specifications: {
      movement: "Remontage manuel Omega",
      case: "Acier",
      dial: "Cadran avec chiffres arabes",
      bracelet: "Bracelet cuir",
      waterResistance: "Non étanche",
      diameter: "32 mm",
    },
    included: [
      "Montre en très bon état",
      "Bracelet cuir",
      "Garantie HOREVA 12 mois",
    ],
    highlights: [
      "Montre de la Première Guerre mondiale",
      "Millésime authentique années 1910",
      "Plus de 100 ans d'histoire",
      "Manufacture suisse Omega",
      "Pièce de collection historique unique",
      "Prix très accessible pour une pièce centenaire",
    ],
  },
  "zenith-grand-prix-1900": {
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
    description: "Cette Zénith Grand Prix de l'an 1900 est une pièce d'horlogerie du tournant du siècle, réalisée en argent massif. Ayant traversé plus de 125 ans, elle représente l'art horloger suisse à son apogée de la Belle Époque. Son mouvement à remontage manuel d'époque, son boîtier en argent massif et son cadran aux chiffres arabes en font une pièce de collection extraordinaire, véritable capsule temporelle de l'histoire de l'horlogerie.",
    specifications: {
      movement: "Remontage manuel Zénith",
      case: "Argent massif",
      dial: "Cadran avec chiffres arabes",
      bracelet: "Bracelet cuir",
      waterResistance: "Non étanche",
      diameter: "35 mm",
    },
    included: [
      "Montre en très bon état",
      "Bracelet cuir",
      "Garantie HOREVA 12 mois",
    ],
    highlights: [
      "Millésime année 1900 — plus de 125 ans",
      "Boîtier en argent massif",
      "Zénith, manufacture depuis 1865",
      "Belle Époque de l'horlogerie suisse",
      "Pièce de collection historique",
      "Prix très accessible pour un siècle d'histoire",
    ],
  },
  "longines-plaque-or": {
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
    description: "Cette Longines Plaqué Or des années 70 est une élégante montre de ville à remontage manuel, incarnant le style raffiné de la manufacture La Chaux-de-Fonds. Son boîtier en plaqué or lui confère un caractère luxueux et intemporel. En très bon état, cette Longines vintage est une entrée accessible dans l'univers de l'horlogerie suisse classique, avec le charme authentique des montres mécaniques d'antan.",
    specifications: {
      movement: "Remontage manuel Longines",
      case: "Plaqué or",
      dial: "Cadran avec index appliqués dorés",
      bracelet: "Bracelet cuir",
      waterResistance: "30 mètres",
      diameter: "33 mm",
    },
    included: [
      "Montre en très bon état",
      "Bracelet cuir",
      "Garantie HOREVA 12 mois",
    ],
    highlights: [
      "Authentique millésime années 70",
      "Boîtier plaqué or élégant",
      "Mouvement remontage manuel",
      "Manufacture suisse Longines",
      "Design classique intemporel",
      "Prix très accessible",
    ],
  },
  "breitling-chrono-or-18k": {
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
    description: "Ce Breitling Chronographe en or 18 carats des années 50 est une pièce de collection exceptionnelle, alliant le prestige de l'or massif à la fonctionnalité d'un chronographe vintage. Dans les années 50, Breitling était déjà une référence incontournable de l'horlogerie sportive et professionnelle. Ce chronographe à remontage manuel en très bon état est une opportunité rare d'acquérir une pièce en or 18k de la manufacture à un tarif attractif pour du métal précieux.",
    specifications: {
      movement: "Remontage manuel Breitling — Chronographe",
      case: "Or jaune 18 carats (750/1000)",
      dial: "Cadran avec compteurs de chronographe",
      bracelet: "Bracelet cuir avec boucle en or",
      waterResistance: "30 mètres",
      diameter: "36 mm",
    },
    included: [
      "Montre en très bon état",
      "Bracelet cuir avec boucle en or",
      "Garantie HOREVA 12 mois",
    ],
    highlights: [
      "Boîtier en or 18 carats authentique",
      "Authentique millésime années 50",
      "Chronographe à remontage manuel",
      "Manufacture Breitling historique",
      "Métal précieux or 18k",
      "Pièce de collection recherchée",
    ],
  },
  "rolex-datejust-16220": {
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
    description: "La Rolex Datejust 16220 est une icône intemporelle de l'horlogerie, produite à partir de la fin des années 1980. Ce millésime 1989 en très bon état incarne l'élégance classique de la Datejust avec son boîtier Oyster en acier, sa lunette lisse et son bracelet Jubilé caractéristique. Équipée du fiable mouvement automatique manufacture Rolex avec date à guichet, cette Datejust est livrée avec ses papiers d'origine, gage d'authenticité et de traçabilité. Une pièce parfaite pour qui recherche une Rolex vintage classique, polyvalente au quotidien comme pour les grandes occasions.",
    specifications: {
      movement: "Automatique Rolex Calibre 3135",
      case: "Acier Oystersteel",
      dial: "Cadran avec date à guichet",
      bracelet: "Bracelet Jubilé acier",
      waterResistance: "100 mètres",
      diameter: "36 mm",
    },
    included: [
      "Montre en très bon état",
      "Papiers d'origine",
      "Bracelet Jubilé acier",
      "Garantie HOREVA 12 mois",
    ],
    highlights: [
      "Icône Rolex Datejust classique",
      "Authentique millésime 1989",
      "Papiers d'origine fournis",
      "Mouvement automatique manufacture",
      "Bracelet Jubilé emblématique",
      "Boîtier Oyster étanche",
    ],
  },
  "bell-ross-br01-94s": {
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
    description: "La Bell&Ross BR01-94S de 2007 est l'une des pièces fondatrices de la collection BR01, directement inspirée des instruments de bord d'aviation militaire. Son boîtier carré de 46 mm au format cockpit et son chronographe automatique en font une montre sportive à fort caractère. Ce millésime en très bon état est livré en full set exceptionnel : boîte, papiers d'origine, 3 bracelets cuir interchangeables et l'outillage de remplacement de bracelet. Une opportunité rare pour les amateurs de Bell&Ross historique.",
    specifications: {
      movement: "Automatique chronographe Bell&Ross",
      case: "Acier inoxydable brossé",
      dial: "Cadran noir mat avec compteurs de chronographe",
      bracelet: "3 bracelets cuir interchangeables",
      waterResistance: "100 mètres",
      diameter: "46 mm",
    },
    included: [
      "Montre en très bon état",
      "Boîte Bell&Ross d'origine",
      "Papiers / livret",
      "3 bracelets cuir interchangeables",
      "Outillage de remplacement de bracelet",
      "Garantie HOREVA 12 mois",
    ],
    highlights: [
      "Millésime 2007 — collection BR01 historique",
      "Chronographe automatique",
      "Boîtier carré 46 mm iconique",
      "Full set : boîte et papiers",
      "3 bracelets cuir + outillage inclus",
      "Design inspiré des instruments d'aviation",
    ],
  },
  "oris-dat-watt-limited": {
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
    description: "L'Oris Dat Watt est une édition limitée à 2 009 exemplaires dans le monde, créée en hommage à la zone intertidale des îles frisonnes (Dat Watt en frison), classée au patrimoine mondial de l'UNESCO. Cet exemplaire porte le numéro 1885, gravé sur le fond de boîte. Son boîtier de 43,5 mm au design sportif et robuste abrite un mouvement automatique fiable. Une montre de collection engagée, alliant horlogerie de qualité et message environnemental fort.",
    specifications: {
      movement: "Automatique Oris",
      case: "Acier inoxydable",
      dial: "Cadran thématique Dat Watt",
      bracelet: "Bracelet caoutchouc / cuir",
      waterResistance: "100 mètres",
      diameter: "43,5 mm",
    },
    included: [
      "Montre en très bon état",
      "Numérotée N°1885 / 2009",
      "Garantie HOREVA 12 mois",
    ],
    highlights: [
      "Édition limitée 2 009 exemplaires monde",
      "Numérotée N°1885 — pièce unique identifiée",
      "Hommage à la zone UNESCO Dat Watt",
      "Mouvement automatique Oris",
      "Boîtier sport 43,5 mm",
      "Montre de collection engagée",
    ],
  },
  "rolex-oyster-perpetual-36-2008": {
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
    description: "La Rolex Oyster Perpetual 36 de 2008 est une icône de l'horlogerie classique dans sa forme la plus pure. Dépourvue de date, elle incarne l'essence même du design Rolex avec son boîtier Oyster intemporel et son mouvement automatique manufacture de haute précision. Cette pièce bénéficie du label Rolex Certified Pre-Owned 2024, gage d'authenticité absolue et de qualité certifiée directement par la manufacture genevoise. Livrée avec boîte et papiers d'origine, c'est un investissement horloger sûr et pérenne.",
    specifications: {
      movement: "Automatique Rolex Calibre 3130",
      case: "Acier Oystersteel 904L",
      dial: "Cadran avec index appliqués",
      bracelet: "Bracelet Oyster acier",
      waterResistance: "100 mètres",
      diameter: "36 mm",
    },
    included: [
      "Montre en très bon état",
      "Boîte Rolex d'origine",
      "Papiers / livret",
      "Certificat Rolex Certified Pre-Owned 2024",
      "Garantie HOREVA 12 mois",
    ],
    highlights: [
      "Rolex Certified Pre-Owned 2024",
      "Authenticité certifiée par Rolex",
      "Boîte et papiers d'origine",
      "Calibre manufacture Rolex 3130",
      "Design Oyster Perpetual intemporel",
      "Investissement horloger sécurisé",
    ],
  },
  "omega-seamaster-aqua-terra-2518-30": {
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
    description: "La Omega Seamaster Aqua Terra (réf. 2518.30) de 2006 est une montre élégante et polyvalente, à mi-chemin entre la sportivité de la Seamaster et le raffinement d'une montre habillée. Son diamètre de 36 mm lui confère une présence discrète et intemporelle, idéale pour toutes les occasions. Équipée d'un mouvement quartz fiable et livrée avec sa carte d'origine et son bracelet acier, cette Aqua Terra représente une excellente entrée dans l'univers Omega à un prix accessible.",
    specifications: {
      movement: "Quartz Omega",
      case: "Acier inoxydable",
      dial: "Cadran avec index appliqués",
      bracelet: "Bracelet acier",
      waterResistance: "150 mètres",
      diameter: "36 mm",
    },
    included: [
      "Montre en très bon état",
      "Carte d'origine Omega",
      "Bracelet acier",
      "Garantie HOREVA 12 mois",
    ],
    highlights: [
      "Référence 2518.30 authentique",
      "Millésime 2006 avec carte d'origine",
      "Diamètre 36 mm élégant",
      "Design Aqua Terra intemporel",
      "Manufacture suisse Omega",
      "Prix accessible pour une Omega Seamaster",
    ],
  },
  "tissot-prs516-alpine": {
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
    description: "La Tissot PRS516 Édition Alpine est une pièce de collection née de la collaboration entre Tissot et la légendaire marque automobile française Alpine. Limitée à 516 exemplaires dans le monde — en référence directe au modèle Alpine A516 — elle embarque un chronographe automatique de haute précision. Livrée en full set avec boîte et papiers d'origine et un bracelet cuir neuf, cette édition 2018 est une opportunité rare pour les amateurs d'horlogerie sport et de l'univers automobile Alpine.",
    specifications: {
      movement: "Chronographe automatique Tissot",
      case: "Acier inoxydable",
      dial: "Cadran thématique Alpine avec compteurs de chronographe",
      bracelet: "Bracelet cuir neuf",
      waterResistance: "100 mètres",
      diameter: "42 mm",
    },
    included: [
      "Montre en très bon état",
      "Boîte Tissot d'origine",
      "Papiers / livret",
      "Bracelet cuir neuf",
      "Garantie HOREVA 12 mois",
    ],
    highlights: [
      "Édition limitée 516 exemplaires monde",
      "Collaboration Tissot × Alpine",
      "Chronographe automatique",
      "Full set : boîte et papiers d'origine",
      "Bracelet cuir neuf inclus",
      "Pièce de collection sport automobile",
    ],
  },
  "tudor-black-bay-54-blue-lagoon": {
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
    description: "La Tudor Black Bay 54 \"Blue Lagoon\" est une plongeuse moderne au style vintage assumé, inspirée des premières Submariners Tudor des années 50. Son cadran bleu intense baptisé Blue Lagoon lui confère une présence remarquable au poignet. Sortie en mai 2026 et portée en bracelet jubilée, elle est livrée en full set avec boîte et papiers d'origine, et bénéficie de la garantie Tudor de 5 ans. Son diamètre de 37 mm en fait une montre polyvalente, aussi bien portée par les hommes que les femmes.",
    specifications: {
      movement: "Automatique Tudor Manufacture",
      case: "Acier inoxydable",
      dial: "Cadran bleu \"Blue Lagoon\"",
      bracelet: "Bracelet jubilée acier",
      waterResistance: "200 mètres",
      diameter: "37 mm",
    },
    included: [
      "Montre en excellent état",
      "Boîte Tudor d'origine",
      "Papiers / livret",
      "Garantie Tudor 5 ans",
      "Bracelet jubilée",
    ],
    highlights: [
      "Tudor Black Bay 54 Blue Lagoon",
      "Millésime mai 2026 — quasi neuve",
      "Garantie Tudor 5 ans",
      "Full set : boîte et papiers",
      "Bracelet jubilée emblématique",
      "Diamètre 37 mm polyvalent",
    ],
  },
  "tudor-blackbay54-79000": {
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
    description: "La Tudor Black Bay 54 réf. 79000 est le retour aux sources de la collection plongée Tudor. Son diamètre compact de 37 mm s'inspire directement des premiers Tudor Submariner des années 1950 — d'où le nom « 54 ». Livrée en full set complet avec boîte et papiers d'origine circa septembre 2025, cette montre en excellent état embarque le calibre manufacture Tudor MT5400. Un accès au sport-luxe Tudor avec la lisibilité et l'authenticité d'un vrai instrument de plongée vintage.",
    specifications: {
      movement: "Automatique manufacture Tudor MT5400",
      case: "Acier inoxydable",
      dial: "Cadran Black Bay 54 noir",
      bracelet: "Bracelet acier jubilée ou cuir",
      waterResistance: "200 mètres",
      diameter: "37 mm",
    },
    included: [
      "Montre en excellent état",
      "Boîte Tudor d'origine",
      "Papiers / livret d'origine",
      "Garantie HOREVA 12 mois",
    ],
    highlights: [
      "Référence 79000 — Black Bay 54",
      "Diamètre 37 mm compact et polyvalent",
      "Calibre manufacture Tudor MT5400",
      "Full set boîte & papiers circa 09/2025",
      "Étanchéité 200 mètres",
      "Inspiré des Submariner Tudor des années 50",
    ],
  },
  "chopard-happy-sport-278923": {
    id: "chopard-happy-sport-278923",
    brand: "CHOPARD",
    model: "Happy Sport",
    reference: "27/8923",
    price: 1850,
    image: "/photos/chopard-happy-sport-278923.jpg",
    condition: "Excellent",
    category: "Classique",
    details: "Full set, boîte et papiers d'origine • Diamètre 25mm • Garantie 12 mois • Mouvement quartz manufacturé Chopard",
    description: "La Chopard Happy Sport réf. 27/8923 est l'icône absolue de la maison Chopard. Ses diamants mobiles en cadran — la signature « Happy Diamonds » — dansent librement entre les deux saphirs, symbolisant la joie et la liberté. Livrée en full set complet avec boîte et papiers d'origine, cette pièce en excellent état incarne le luxe ludique et l'esprit créatif de Caroline Scheufele. Une montre feminine d'exception à prix accessible.",
    specifications: {
      movement: "Quartz manufacturé Chopard",
      case: "Acier inoxydable",
      dial: "Cadran Happy Sport avec diamants mobiles",
      bracelet: "Bracelet acier",
      waterResistance: "30 mètres",
      diameter: "25 mm",
    },
    included: [
      "Montre en excellent état",
      "Boîte Chopard d'origine",
      "Papiers / livret d'origine",
      "Garantie HOREVA 12 mois",
    ],
    highlights: [
      "Diamants mobiles \"Happy Diamonds\" iconiques",
      "Full set boîte & papiers",
      "Manufacture Chopard Genève",
      "Référence 27/8923",
      "Diamètre 25 mm — élégance féminine",
      "Design signature Caroline Scheufele",
    ],
  },
  "omega-bumper-plaque-or": {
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
    description: "L'Omega Bumper est une pièce de collection emblématique des années 50, dotée du légendaire mouvement automatique à remontage bumper — un système où le rotor ne tourne pas en continu mais rebondit en arc de cercle, caractéristique des premières montres automatiques Omega. Ce modèle vintage en plaqué or incarne l'élégance dorée de l'après-guerre et le génie mécanique de la manufacture. Une opportunité rare d'acquérir une pièce d'histoire horlogère dans un état de conservation remarquable.",
    specifications: {
      movement: "Automatique bumper Omega",
      case: "Plaqué OR",
      dial: "Cadran vintage avec index appliqués",
      bracelet: "Bracelet cuir",
      waterResistance: "30 mètres",
      diameter: "35 mm",
    },
    included: [
      "Montre en très bon état",
      "Bracelet cuir",
      "Garantie HOREVA 12 mois",
    ],
    highlights: [
      "Légendaire mouvement bumper Omega",
      "Boîtier plaqué or vintage",
      "Modèle collector années 50",
      "Manufacture suisse Omega",
      "Mécanique bumper rare et recherchée",
      "État de conservation très bon",
    ],
  },
  "baume-mercier-baumatic": {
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
    description: "La Baume & Mercier Baumatic est une montre sport moderne équipée d'un mouvement automatique performant développé en partenariat avec la manufacture Sellita. Portée sur bracelet NATO, elle affiche un style résolument contemporain et aventurier. Son boîtier acier robuste et son mouvement de haute précision en font une montre du quotidien polyvalente, parfaite pour les amateurs d'horlogerie automatique accessible et élégante.",
    specifications: {
      movement: "Automatique Baume & Mercier / Sellita",
      case: "Acier inoxydable",
      dial: "Cadran avec index appliqués",
      bracelet: "Bracelet NATO",
      waterResistance: "100 mètres",
      diameter: "40 mm",
    },
    included: [
      "Montre en très bon état",
      "Bracelet NATO",
      "Garantie HOREVA 12 mois",
    ],
    highlights: [
      "Mouvement automatique Baumatic haute précision",
      "Bracelet NATO sport inclus",
      "Boîtier acier robuste",
      "Design contemporain polyvalent",
      "Manufacture Baume & Mercier",
      "État de conservation très bon",
    ],
  },
  "tudor-automatique-lunette-or-diamants": {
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
    description: "Cette Tudor Automatique des années 70 se distingue par une double parure précieuse : sa lunette en or et ses index sertis de diamants. Marque sœur de Rolex, Tudor offre ici une montre habillée de caractère, alliant la robustesse de son mouvement automatique à l'élégance des pierres précieuses. Son diamètre de 34 mm en fait une montre dame raffinée, parfaite pour les grandes occasions comme pour le quotidien.",
    specifications: {
      movement: "Automatique Tudor",
      case: "Acier inoxydable",
      dial: "Cadran avec index diamants",
      bracelet: "Bracelet cuir",
      waterResistance: "50 mètres",
      diameter: "34 mm",
    },
    included: [
      "Montre en très bon état",
      "Bracelet cuir",
      "Garantie HOREVA 12 mois",
    ],
    highlights: [
      "Lunette en or authentique",
      "Index sertis de diamants",
      "Montre dame 34 mm",
      "Mouvement automatique Tudor",
      "Marque sœur de Rolex",
      "État de conservation très bon",
    ],
  },
  "tudor-automatique-lunette-or": {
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
    description: "Cette Tudor Automatique des années 70 se distingue par sa rare lunette en or 18 carats, détail précieux qui lui confère un caractère bicolore élégant et raffiné. Marque sœur de Rolex, Tudor partage le même niveau d'exigence dans la fabrication de ses boîtiers et mouvements. Son calibre automatique robuste et fiable en fait une montre agréable au quotidien, tandis que sa lunette en métal précieux lui assure une présence remarquable au poignet. Une pièce vintage de caractère à un prix très attractif.",
    specifications: {
      movement: "Automatique Tudor",
      case: "Acier inoxydable",
      dial: "Cadran avec index appliqués",
      bracelet: "Bracelet cuir",
      waterResistance: "50 mètres",
      diameter: "34 mm",
    },
    included: [
      "Montre en très bon état",
      "Bracelet cuir",
      "Garantie HOREVA 12 mois",
    ],
    highlights: [
      "Lunette en or 18 carats authentique",
      "Mouvement automatique Tudor",
      "Marque sœur de Rolex",
      "Millésime années 70",
      "État de conservation très bon",
      "Détail or précieux à prix accessible",
    ],
  },
  "omega-or-18k": {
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
    description: "Cette Omega en or rose 18 carats est une pièce de collection rare et raffinée, incarnant l'excellence de la manufacture suisse dans les années 60. Équipée du calibre 284 à remontage manuel, réputé pour sa fiabilité et sa précision, elle allie la noblesse du métal précieux au savoir-faire horloger Omega. Son boîtier en or rose 18 carats lui confère un caractère chaleureux et une élégance intemporelle. Une opportunité exceptionnelle d'acquérir une pièce vintage en métal précieux à un tarif privilégié.",
    specifications: {
      movement: "Remontage manuel Omega Calibre 284",
      case: "Or rose 18 carats (750/1000)",
      dial: "Cadran avec index appliqués dorés",
      bracelet: "Bracelet cuir avec boucle en or",
      waterResistance: "30 mètres",
      diameter: "34 mm",
    },
    included: [
      "Montre en très bon état",
      "Bracelet cuir avec boucle en or",
      "Garantie HOREVA 12 mois",
    ],
    highlights: [
      "Boîtier en or rose 18 carats authentique",
      "Légendaire calibre 284 remontage manuel",
      "Manufacture suisse Omega",
      "Métal précieux or rose 750/1000",
      "État de conservation très bon",
      "Pièce vintage collector recherchée",
    ],
  },
  "seiko-presage-cocktail-star-bar": {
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
    description: "La Seiko Présage Cocktail Time \"Star Bar\" est une édition limitée à 6 000 exemplaires dans le monde, imaginée en hommage au célèbre Star Bar du Palace Hotel de Tokyo. Son cadran nacré aux reflets profonds et irisés évoque la magie des cocktails de nuit sous un ciel étoilé. Montre dame de caractère, elle embarque le fiable mouvement automatique Seiko et est livrée en full set avec boîte et papiers d'origine. Un bijou accessible de l'horlogerie japonaise contemporaine, idéal comme première montre de collection ou cadeau d'exception.",
    specifications: {
      movement: "Automatique Seiko",
      case: "Acier inoxydable",
      dial: "Cadran nacré inspiré du Star Bar de Tokyo",
      bracelet: "Bracelet acier",
      waterResistance: "50 mètres",
      diameter: "28 mm",
    },
    included: [
      "Montre en très bon état",
      "Boîte d'origine Seiko",
      "Papiers / livret",
      "Garantie HOREVA 12 mois",
    ],
    highlights: [
      "Édition limitée 6 000 exemplaires monde",
      "Hommage au Star Bar du Palace Hotel Tokyo",
      "Cadran nacré irisé enchanteur",
      "Montre dame, diamètre 28 mm",
      "Mouvement automatique Seiko fiable",
      "Full set : boîte et papiers",
    ],
  },
  "chaumet-mihewi": {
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
    description: "La Chaumet Mihewi est une montre élégante pour dame de la prestigieuse maison parisienne Chaumet, joaillier et horloger depuis 1780. Cette pièce de 2005 en bon état incarne l'élégance française et le raffinement de la haute joaillerie parisienne. Avec son mouvement quartz fiable et sa boîte d'origine, cette Mihewi représente une opportunité accessible d'acquérir une montre de la célèbre maison Chaumet de la Place Vendôme. Une montre classique parfaite pour compléter une garde-robe féminine élégante.",
    specifications: {
      movement: "Quartz",
      case: "Acier",
      dial: "Cadran avec index",
      bracelet: "Bracelet acier",
      waterResistance: "30 mètres",
      diameter: "28 mm",
    },
    included: [
      "Montre en bon état",
      "Boîte Chaumet d'origine",
      "Bracelet acier",
      "Garantie HOREVA 12 mois",
    ],
    highlights: [
      "Prestigieuse maison Chaumet Paris",
      "Montre dame élégante",
      "Boîte d'origine incluse",
      "Joaillier Place Vendôme depuis 1780",
      "Prix très accessible",
      "Mouvement quartz fiable",
    ],
  },
  "rolex-oyster-perpetual-114200": {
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
    description: "La Rolex Oyster Perpetual 114200 de 2017 est l'expression la plus pure du génie horloger de Rolex. Dépourvue de complications superflues, elle incarne l'élégance dans sa forme la plus épurée. Son boîtier Oyster de 34 mm en acier Oystersteel 904L, son mouvement automatique manufacture et sa carte d'origine en font une pièce d'une fiabilité absolue. Une Rolex intemporelle, parfaite comme première acquisition ou pièce maîtresse d'une collection.",
    specifications: {
      movement: "Automatique Rolex Calibre 3130",
      case: "Acier Oystersteel 904L",
      dial: "Cadran avec index appliqués",
      bracelet: "Bracelet Oyster acier",
      waterResistance: "100 mètres",
      diameter: "34 mm",
    },
    included: [
      "Montre en très bon état",
      "Carte d'origine Rolex",
      "Bracelet Oyster acier",
      "Garantie HOREVA 12 mois",
    ],
    highlights: [
      "Référence 114200 — circa 2017",
      "Carte d'origine incluse",
      "Calibre manufacture Rolex 3130",
      "Boîtier Oyster 34 mm élégant",
      "Acier Oystersteel 904L",
      "Design Oyster Perpetual intemporel",
    ],
  },
  "rolex-datejust-16013-or-acier": {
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
    description: "La Rolex Datejust 16013 OR/ACIER de 1988 est une pièce bicolore d'exception alliant acier et or. Sa lunette cannelée en or et son bracelet jubilée OR/acier entièrement refait à neuf lui donnent un aspect quasi neuf tout en conservant le charme du vintage. Son cadran Tapestry bleu est une rareté très recherchée des collectionneurs — ce motif guilloché bleu est l'un des plus beaux jamais produits par Rolex. Un investissement horloger remarquable associant prestige, rareté et beauté.",
    specifications: {
      movement: "Automatique Rolex",
      case: "Acier et or (OR/ACIER)",
      dial: "Cadran Tapestry bleu — très rare",
      bracelet: "Bracelet jubilée OR/acier refait à neuf",
      waterResistance: "100 mètres",
      diameter: "36 mm",
    },
    included: [
      "Montre en très bon état",
      "Bracelet jubilée OR/acier refait à neuf",
      "Garantie HOREVA 12 mois",
    ],
    highlights: [
      "Cadran Tapestry bleu extrêmement rare",
      "Bracelet jubilée OR/acier refait à neuf",
      "Lunette cannelée en or",
      "Circa 1988 — vintage recherché",
      "Bicolore OR/ACIER emblématique Rolex",
      "Référence 16013",
    ],
  },
  "hamilton-khaki-8587b": {
    id: "hamilton-khaki-8587b",
    brand: "HAMILTON",
    model: "Khaki",
    reference: "8587B",
    price: 300,
    image: "/photos/hamilton-khaki-8587b.jpg",
    condition: "Très bon",
    category: "Sport",
    details: "Mouvement quartz • Bracelet acier • Diamètre 31mm • Garantie 12 mois",
    description: "La Hamilton Khaki est une montre militaire emblématique de la manufacture américaine fondée en 1892. Réputée pour sa robustesse et sa lisibilité, la Khaki incarne l'esprit aventurier et fonctionnel de Hamilton. Équipée d'un mouvement quartz fiable et d'un bracelet acier solide, cette référence 8587B de 31 mm est une montre du quotidien polyvalente à un prix très accessible. Une entrée idéale dans l'univers Hamilton.",
    specifications: {
      movement: "Quartz Hamilton",
      case: "Acier inoxydable",
      dial: "Cadran avec index luminescents",
      bracelet: "Bracelet acier",
      waterResistance: "100 mètres",
      diameter: "31 mm",
    },
    included: [
      "Montre en très bon état",
      "Bracelet acier",
      "Garantie HOREVA 12 mois",
    ],
    highlights: [
      "Référence 8587B",
      "Design militaire Hamilton iconique",
      "Bracelet acier solide",
      "Mouvement quartz fiable",
      "Manufacture américaine Hamilton depuis 1892",
      "Prix très accessible",
    ],
  },
  "hamilton-khaki-x-wind-2026": {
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
    description: "La Hamilton Khaki X-Wind 2026 est une montre automatique sport issue de la ligne aviation de la manufacture. Jamais portée, livrée en full set complet avec boîte et papiers d'origine, elle est toujours sous garantie de la marque. Sa valeur boutique de 2 445€ en fait une opportunité exceptionnelle à 700€ — soit plus de 70% de remise sur une montre neuve Hamilton.",
    specifications: {
      movement: "Automatique Hamilton",
      case: "Acier inoxydable",
      dial: "Cadran Khaki X-Wind",
      bracelet: "Bracelet acier ou cuir",
      waterResistance: "100 mètres",
      diameter: "46 mm",
    },
    included: [
      "Montre neuve, jamais portée",
      "Boîte Hamilton d'origine",
      "Papiers / garantie marque",
      "Garantie HOREVA 12 mois",
    ],
    highlights: [
      "Neuve — jamais portée",
      "Valeur boutique 2 445€ — prix HOREVA 700€",
      "Full set boîte & papiers, sous garantie marque",
      "Mouvement automatique Hamilton",
      "Collection Khaki aviation",
      "Manufacture suisse Hamilton depuis 1892",
    ],
  },
  "rolex-datejust-wimbledon-126334": {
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
    description: "La Rolex Datejust 41 Wimbledon (réf. 126334) de 2021 est l'une des références les plus élégantes et recherchées de la collection Datejust. Son cadran Wimbledon — motif ardoise avec index en chiffres romains dorés — lui confère un caractère unique et raffiné. Sa lunette cannelée en acier et son bracelet Oyster complètent un ensemble d'une sobriété absolue. Livrée en full set complet avec boîte et papiers d'origine, cette pièce quasi neuve est un investissement horloger sûr et pérenne.",
    specifications: {
      movement: "Automatique Rolex Calibre 3235",
      case: "Acier Oystersteel 904L",
      dial: "Cadran Wimbledon (ardoise, chiffres romains)",
      bracelet: "Bracelet Oyster acier",
      waterResistance: "100 mètres",
      diameter: "41 mm",
    },
    included: [
      "Montre en excellent état",
      "Boîte Rolex d'origine",
      "Papiers / livret",
      "Garantie HOREVA 12 mois",
    ],
    highlights: [
      "Cadran Wimbledon — motif ardoise très recherché",
      "Référence 126334 — circa 2021",
      "Full set : boîte et papiers d'origine",
      "Calibre manufacture Rolex 3235",
      "Lunette cannelée acier élégante",
      "Investissement horloger sécurisé",
    ],
  },
  "rolex-sea-dweller-126660": {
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
    description: "La Rolex Sea-Dweller (réf. 126660) de 2019 est la référence ultime des montres de plongée professionnelle. Conçue pour résister à des profondeurs de 1220 mètres grâce à sa valve hélium brevetée, elle allie robustesse extrême et élégance sportive. Son boîtier de 44 mm en acier Oystersteel 904L, son mouvement automatique manufacture et son full set complet en font une pièce de collection exceptionnelle. Pour les amateurs de montres sportives d'exception.",
    specifications: {
      movement: "Automatique Rolex Calibre 3235",
      case: "Acier Oystersteel 904L",
      dial: "Cadran noir avec index luminescents",
      bracelet: "Bracelet Oyster acier",
      waterResistance: "3900 mètres",
      diameter: "44 mm",
    },
    included: [
      "Montre en excellent état",
      "Boîte Rolex d'origine",
      "Papiers / livret",
      "Garantie HOREVA 12 mois",
    ],
    highlights: [
      "Référence 126660 — circa 2019",
      "Full set : boîte et papiers d'origine",
      "Étanchéité 1220 mètres — plongée professionnelle",
      "Calibre manufacture Rolex 3235",
      "Boîtier 44 mm imposant et élégant",
      "Valve hélium brevetée Rolex",
    ],
  },
  "rolex-datejust-1603-vintage": {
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
    description: "La Rolex Datejust référence 1603 de 1971 est un authentique millésime de la montre la plus iconique de l'histoire horlogère. Équipée du calibre 1570 — l'un des mouvements automatiques les plus fiables jamais produits par Rolex — cette pièce vintage en très bon état est livrée avec sa boîte d'origine. Sa lunette cannelée et son bracelet jubilée caractéristique définissent le style intemporel de la Datejust. Un investissement horloger rare alliant histoire, authenticité et élégance classique.",
    specifications: {
      movement: "Automatique Rolex Calibre 1570",
      case: "Acier Oyster",
      dial: "Cadran vintage avec date à guichet",
      bracelet: "Bracelet jubilée acier",
      waterResistance: "100 mètres",
      diameter: "36 mm",
    },
    included: [
      "Montre en très bon état",
      "Boîte d'origine Rolex",
      "Bracelet jubilée acier",
      "Garantie HOREVA 12 mois",
    ],
    highlights: [
      "Authentique millésime 1971",
      "Légendaire calibre Rolex 1570",
      "Boîte d'origine incluse",
      "Bracelet jubilée emblématique",
      "Lunette cannelée classique",
      "Pièce de collection vintage recherchée",
    ],
  },
  "zenith-el-primero-410": {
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
    description: "La Zénith El Primero (réf. 01.0240.410) de 1997 est dotée du légendaire calibre 410, descendant direct du El Primero original de 1969 — premier chronographe automatique intégré au monde. Ce calibre iconique bat à 36 000 alternances par heure, offrant une précision au 1/10e de seconde. Livrée en full set complet avec boîte et papiers d'origine, cette pièce en très bon état représente une opportunité exceptionnelle d'acquérir un morceau d'histoire horlogère à un prix très attractif.",
    specifications: {
      movement: "Chronographe automatique Zénith Calibre 410 — 36 000 alt/h",
      case: "Acier inoxydable",
      dial: "Cadran El Primero avec compteurs tricolores",
      bracelet: "Bracelet cuir",
      waterResistance: "50 mètres",
      diameter: "38 mm",
    },
    included: [
      "Montre en très bon état",
      "Boîte Zénith d'origine",
      "Papiers / livret",
      "Bracelet cuir",
      "Garantie HOREVA 12 mois",
    ],
    highlights: [
      "Légendaire calibre El Primero 410",
      "Premier chronographe automatique au monde (1969)",
      "Haute fréquence 36 000 alt/h — précision au 1/10e de seconde",
      "Full set : boîte et papiers d'origine",
      "Circa 1997 en très bon état",
      "Pièce de collection horlogère historique",
    ],
  },
  "boucheron-reflet-gm": {
    id: "boucheron-reflet-gm",
    brand: "BOUCHERON",
    model: "Reflet Grand Modèle",
    reference: "GM",
    price: 1400,
    image: "/photos/boucheron-reflet-gm.jpg",
    condition: "Très bon",
    category: "Classique",
    details: "Mouvement quartz • Bracelet acier • Garantie 12 mois • Montre Dame",
    description: "La Boucheron Reflet Grand Modèle est une pièce joaillière d'exception signée de l'une des maisons de haute joaillerie les plus prestigieuses de la Place Vendôme, fondée en 1858. Son boîtier rectangulaire articulé — signature iconique de la Reflet — lui permet de s'adapter au mouvement du poignet avec une fluidité unique. Équipée d'un mouvement quartz fiable et portée sur bracelet acier, cette montre dame allie l'exigence horlogère à l'esthétique joaillière raffinée de Boucheron.",
    specifications: {
      movement: "Quartz",
      case: "Acier inoxydable — boîtier articulé rectangulaire",
      dial: "Cadran Boucheron",
      bracelet: "Bracelet acier",
      waterResistance: "30 mètres",
      diameter: "Grand Modèle",
    },
    included: [
      "Montre en très bon état",
      "Bracelet acier",
      "Garantie HOREVA 12 mois",
    ],
    highlights: [
      "Maison Boucheron Place Vendôme depuis 1858",
      "Boîtier Reflet articulé iconique",
      "Grand Modèle — présence au poignet",
      "Montre dame joaillière",
      "Mouvement quartz fiable",
      "Pièce de joaillerie horlogère accessible",
    ],
  },
  "herbelin-newport-automatique-chrono": {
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
    description: "La Michel Herbelin Newport Automatique Chronographe de 2025 est une montre sport française d'exception, équipée du calibre Sellita 510, l'un des mouvements de chronographe automatique les plus fiables du marché. Livrée en full set complet avec boîte, papiers et facture d'origine, cette pièce quasi neuve représente une opportunité rare d'acquérir une Newport en parfait état au meilleur prix. Michel Herbelin, manufacture française fondée en 1947, est l'une des rares marques horlogères tricolores de prestige.",
    specifications: {
      movement: "Chronographe automatique Sellita 510",
      case: "Acier inoxydable",
      dial: "Cadran Newport avec compteurs de chronographe",
      bracelet: "Bracelet acier",
      waterResistance: "100 mètres",
      diameter: "42 mm",
    },
    included: [
      "Montre en excellent état",
      "Boîte Michel Herbelin d'origine",
      "Papiers / livret",
      "Facture d'origine",
      "Garantie HOREVA 12 mois",
    ],
    highlights: [
      "Millésime 2025 — quasi neuve",
      "Full set : boîte, papiers et facture d'origine",
      "Calibre chronographe automatique Sellita 510",
      "Manufacture française Michel Herbelin depuis 1947",
      "Bracelet acier robuste",
      "Chronographe automatique accessible",
    ],
  },
  "seiko-chronograph-6139-automatique": {
    id: "seiko-chronograph-6139-automatique",
    brand: "SEIKO",
    model: "Chronographe Automatique 6139",
    reference: "6139",
    price: 900,
    image: "/photos/seiko-chronograph-6139-automatique.jpg",
    condition: "Très bon",
    category: "Sport",
    details: "Mouvement automatique 6139 • Bracelet silicone noir • Garantie 12 mois • Chronographe",
    description: "Ce Seiko Chronographe Automatique équipé du calibre 6139 est un représentant du premier chronographe automatique intégré au monde, lancé par Seiko en 1969. Ce calibre historique, fiable et robuste, a révolutionné l'horlogerie sportive accessible. Porté sur bracelet silicone noir, cette pièce en très bon état offre une expérience chronographe authentique à un prix très accessible. Un incontournable pour les amateurs de Seiko vintage.",
    specifications: {
      movement: "Chronographe automatique Seiko Calibre 6139",
      case: "Acier inoxydable",
      dial: "Cadran avec compteurs de chronographe",
      bracelet: "Bracelet silicone noir",
      waterResistance: "70 mètres",
      diameter: "39 mm",
    },
    included: [
      "Montre en très bon état",
      "Bracelet silicone noir",
      "Garantie HOREVA 12 mois",
    ],
    highlights: [
      "Légendaire calibre Seiko 6139",
      "Premier chronographe automatique au monde (1969)",
      "Bracelet silicone noir sportif",
      "Chronographe automatique accessible",
      "Manufacture japonaise Seiko",
      "État de conservation très bon",
    ],
  },
  "tissot-quartz-2026": {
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
    description: "Cette Tissot Quartz 2026 est proposée neuve, jamais portée, avec son full set complet et toujours sous garantie de la marque. La manufacture Tissot, fondée à Le Locle en 1853, est reconnue pour la fiabilité et le rapport qualité-prix de ses montres. À 200€ pour une valeur boutique de 349€, c'est une excellente entrée dans l'univers Tissot.",
    specifications: {
      movement: "Quartz Tissot",
      case: "Acier inoxydable",
      dial: "Cadran Tissot",
      bracelet: "Bracelet acier",
      waterResistance: "30 mètres",
      diameter: "34 mm",
    },
    included: [
      "Montre neuve, jamais portée",
      "Boîte Tissot d'origine",
      "Papiers / garantie marque",
      "Garantie HOREVA 12 mois",
    ],
    highlights: [
      "Neuve — jamais portée",
      "Valeur boutique 349€ — prix HOREVA 200€",
      "Full set boîte & papiers, sous garantie marque",
      "Mouvement quartz Tissot fiable",
      "Manufacture suisse Tissot depuis 1853",
    ],
  },
  "tissot-sideral-bullhead": {
    id: "tissot-sideral-bullhead",
    brand: "TISSOT",
    model: "Sidéral Chronograph \"Bullhead\"",
    reference: "Calibre Lemania 872",
    price: 1350,
    image: "/photos/tissot-sideral-bullhead.jpg",
    condition: "Très bon",
    category: "Sport",
    details: "Boîte d'origine • Boîtier fibre de verre 39mm • Garantie 12 mois • Calibre remontage manuel Lemania 872",
    description: "Le Tissot Sidéral Chronograph « Bullhead » est une pièce de collection iconique et très recherchée, reconnaissable à son boîtier dit « tête de taureau » (Bullhead) avec ses poussoirs de chronographe placés à 12h. Son boîtier avant-gardiste en fibre de verre de 39 mm est une prouesse technique pour l'époque et lui confère un style unique, à mi-chemin entre l'art et la montre sport. Équipé du calibre Lemania 872 à remontage manuel et livré avec sa boîte d'origine, c'est une pièce de collection de premier ordre.",
    specifications: {
      movement: "Remontage manuel Lemania 872 — Chronographe",
      case: "Fibre de verre",
      dial: "Cadran avec compteurs de chronographe — poussoirs à 12h",
      bracelet: "Bracelet cuir",
      waterResistance: "30 mètres",
      diameter: "39 mm",
    },
    included: [
      "Montre en très bon état",
      "Boîte Tissot d'origine",
      "Bracelet cuir",
      "Garantie HOREVA 12 mois",
    ],
    highlights: [
      "Design \"Bullhead\" iconique et très recherché",
      "Boîtier fibre de verre avant-gardiste",
      "Calibre chronographe Lemania 872",
      "Poussoirs de chronographe à 12h caractéristiques",
      "Boîte d'origine incluse",
      "Pièce de collection design rare",
    ],
  },
  "omega-dynamic-no-date-552": {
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
    description: "L'Omega Dynamic No Date de 1970 est une pièce vintage élégante équipée du calibre 552 à remontage manuel, l'un des mouvements les plus réputés de la manufacture pour sa finesse et sa fiabilité. Son boîtier acier aux lignes sportives de l'époque et son bracelet cuir d'origine lui confèrent un charme authentique et intemporel. Une opportunité d'acquérir un morceau de l'histoire Omega à un prix très accessible pour les amateurs d'horlogerie mécanique vintage.",
    specifications: {
      movement: "Remontage manuel Omega Calibre 552",
      case: "Acier inoxydable",
      dial: "Cadran sans date avec index",
      bracelet: "Bracelet cuir d'origine",
      waterResistance: "30 mètres",
      diameter: "35 mm",
    },
    included: [
      "Montre en très bon état",
      "Bracelet cuir d'origine",
      "Garantie HOREVA 12 mois",
    ],
    highlights: [
      "Circa 1970 — authentique millésime",
      "Calibre Omega 552 remontage manuel",
      "Bracelet cuir d'origine",
      "No date — cadran épuré",
      "Manufacture suisse Omega",
      "Prix très accessible pour une Omega vintage",
    ],
  },
  "longines-vintage-remontage-manuel": {
    id: "longines-vintage-remontage-manuel",
    brand: "LONGINES",
    model: "Vintage",
    reference: "Calibre remontage manuel",
    price: 500,
    image: "/fc27.jpeg",
    condition: "Très bon",
    category: "Classique",
    details: "Boîtier acier • Bracelet cuir • Diamètre 33mm • Révisé • Garantie 12 mois • Calibre remontage manuel",
    description: "Cette Longines Vintage à remontage manuel est une pièce d'élégance classique issue de la manufacture de La Chaux-de-Fonds. Son boîtier acier de 33 mm porté sur bracelet cuir et son calibre manuel entièrement révisé en font une montre mécanique authentique et fiable. Un accès accessible à l'univers de l'horlogerie Longines vintage, avec la tranquillité d'une révision récente et d'une garantie 12 mois.",
    specifications: {
      movement: "Remontage manuel Longines",
      case: "Acier inoxydable",
      dial: "Cadran vintage avec index",
      bracelet: "Bracelet cuir",
      waterResistance: "30 mètres",
      diameter: "33 mm",
    },
    included: [
      "Montre en très bon état",
      "Bracelet cuir",
      "Révision récente",
      "Garantie HOREVA 12 mois",
    ],
    highlights: [
      "Calibre remontage manuel authentique",
      "Diamètre 33 mm élégant",
      "Entièrement révisée",
      "Manufacture suisse Longines",
      "Boîtier acier sur cuir",
      "Prix très accessible",
    ],
  },
  "herbelin-newport-35-anniversaire": {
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
    description: "La Michel Herbelin Newport 35ème Anniversaire (réf. 1335CRN04) célèbre les 35 ans de l'iconique collection Newport. Cette édition spéciale 2025 se distingue par son boîtier et son cadran en céramique noir, matériau ultra-résistant aux rayures et au vieillissement. Livrée en full set complet, elle embarque un mouvement automatique de précision. Une pièce collector de la manufacture française qui incarne 35 ans d'excellence horlogère.",
    specifications: {
      movement: "Automatique Michel Herbelin",
      case: "Céramique noir",
      dial: "Cadran céramique noir",
      bracelet: "Bracelet acier",
      waterResistance: "100 mètres",
      diameter: "39 mm",
    },
    included: [
      "Montre en excellent état",
      "Boîte Michel Herbelin d'origine",
      "Papiers / livret",
      "Garantie HOREVA 12 mois",
    ],
    highlights: [
      "Édition 35ème anniversaire Newport",
      "Boîtier et cadran céramique noir",
      "Millésime 2025 — full set",
      "Mouvement automatique",
      "Manufacture française Herbelin",
      "Pièce anniversaire collector",
    ],
  },
  "herbelin-cap-camarat-skeleton": {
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
    description: "La Michel Herbelin Cap Camarat Skeleton (réf. 1845BSQ14) est une édition limitée à 500 exemplaires dans le monde, révélant toute la complexité de son mouvement automatique squelette. Son cadran ajouré dévoile le mécanisme horloger avec une élégance rare, associant transparence et savoir-faire manufacture. Livrée en full set complet en 2025, c'est une pièce de collection accessible alliant horlogerie française de prestige et complication visuelle.",
    specifications: {
      movement: "Automatique squelette Michel Herbelin",
      case: "Acier inoxydable",
      dial: "Cadran squelette — mouvement apparent",
      bracelet: "Bracelet cuir ou acier",
      waterResistance: "100 mètres",
      diameter: "40 mm",
    },
    included: [
      "Montre en excellent état",
      "Boîte Michel Herbelin d'origine",
      "Papiers / livret",
      "Garantie HOREVA 12 mois",
    ],
    highlights: [
      "Édition limitée 500 exemplaires monde",
      "Cadran squelette — mouvement apparent",
      "Millésime 2025 — full set",
      "Automatique manufacture Herbelin",
      "Manufacture française depuis 1947",
      "Pièce de collection limitée accessible",
    ],
  },
  "herbelin-cap-camarat-automatique": {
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
    description: "La Michel Herbelin Cap Camarat (réf. 1645/B42) de 2025 est une montre automatique sport-élégante de la manufacture française. Son design inspiré du monde marin incarne l'esprit aventurier de la collection Cap Camarat. Livrée en full set complet et en excellent état, cette pièce représente une excellente entrée dans l'univers Herbelin à un prix très accessible pour une montre automatique française de qualité.",
    specifications: {
      movement: "Automatique Michel Herbelin",
      case: "Acier inoxydable",
      dial: "Cadran Cap Camarat avec index",
      bracelet: "Bracelet acier",
      waterResistance: "100 mètres",
      diameter: "40 mm",
    },
    included: [
      "Montre en excellent état",
      "Boîte Michel Herbelin d'origine",
      "Papiers / livret",
      "Garantie HOREVA 12 mois",
    ],
    highlights: [
      "Millésime 2025 — full set",
      "Mouvement automatique",
      "Collection Cap Camarat marine",
      "Manufacture française Herbelin depuis 1947",
      "État excellent",
      "Prix très accessible pour une automatique française",
    ],
  },
  "mido-multifort-two-crown-2026": {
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
    description: "La Mido Multifort Two Crown 2026 est une montre automatique sport conçue pour la robustesse et la lisibilité. Sa double couronne — signature de la collection — offre un réglage précis et une étanchéité renforcée. Neuve, jamais portée, livrée en full set avec boîte et papiers d'origine sous garantie marque. Sa valeur boutique est de 2 290€ : HOREVA la propose à 700€, soit -70%.",
    specifications: {
      movement: "Automatique Mido — ETA / Sellita",
      case: "Acier inoxydable",
      dial: "Cadran Multifort Two Crown",
      bracelet: "Bracelet acier ou cuir",
      waterResistance: "200 mètres",
      diameter: "42 mm",
    },
    included: [
      "Montre neuve, jamais portée",
      "Boîte Mido d'origine",
      "Papiers / garantie marque",
      "Garantie HOREVA 12 mois",
    ],
    highlights: [
      "Neuve — jamais portée",
      "Valeur boutique 2 290€ — prix HOREVA 700€",
      "Full set boîte & papiers, sous garantie marque",
      "Système double couronne exclusif Mido",
      "Mouvement automatique robuste",
      "Étanchéité 200 mètres",
    ],
  },
  "lip-type-14-manufacture-2026": {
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
    description: "La LIP Type 14 Manufacture 2026 est le symbole de l'horlogerie française. La manufacture LIP, fondée à Besançon en 1867, a marqué l'histoire de la montre française avec ses designs iconiques. La Type 14 rend hommage à ses cadrans historiques avec des lignes épurées et une manufacture 100% française. Neuve, jamais portée, en full set complet sous garantie marque. Un accès exceptionnel à l'horlogerie française à 450€ pour 1 090€ en boutique.",
    specifications: {
      movement: "Manufacture LIP",
      case: "Acier inoxydable",
      dial: "Cadran Type 14 — design iconique LIP",
      bracelet: "Bracelet cuir ou acier",
      waterResistance: "50 mètres",
      diameter: "40 mm",
    },
    included: [
      "Montre neuve, jamais portée",
      "Boîte LIP d'origine",
      "Papiers / garantie marque",
      "Garantie HOREVA 12 mois",
    ],
    highlights: [
      "Neuve — jamais portée",
      "Valeur boutique 1 090€ — prix HOREVA 450€",
      "Full set boîte & papiers, sous garantie marque",
      "Manufacture française LIP depuis 1867",
      "Design iconique Type 14",
      "100% made in France",
    ],
  },
  "briston-automatique-clubmaster-2026": {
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
    description: "La Briston Automatique Clubmaster 2026 incarne l'élégance sportive de la marque française fondée en 2013. Son design au boîtier tonneau et son mouvement automatique en font une montre lifestyle accessible et affirmée. Neuve, jamais portée, en full set complet sous garantie marque. À 300€ pour une valeur boutique de 950€, c'est une entrée idéale dans l'univers Briston.",
    specifications: {
      movement: "Automatique — Miyota",
      case: "Acier inoxydable",
      dial: "Cadran Clubmaster Briston",
      bracelet: "Bracelet cuir ou NATO",
      waterResistance: "50 mètres",
      diameter: "40 mm",
    },
    included: [
      "Montre neuve, jamais portée",
      "Boîte Briston d'origine",
      "Papiers / garantie marque",
      "Garantie HOREVA 12 mois",
    ],
    highlights: [
      "Neuve — jamais portée",
      "Valeur boutique 950€ — prix HOREVA 300€",
      "Full set boîte & papiers, sous garantie marque",
      "Mouvement automatique Miyota",
      "Design Clubmaster iconique Briston",
      "Marque française lifestyle depuis 2013",
    ],
  },
  "rado-golden-horse-rookie": {
    id: "rado-golden-horse-rookie",
    brand: "RADO",
    model: "Golden Horse Rookie",
    reference: "30 Jewels",
    price: 590,
    image: "/photos/rado-golden-horse-rookie.jpg",
    condition: "Très bon",
    category: "Classique",
    details: "30 jewels • Automatique • Diamètre 37mm • Bracelet Rado acier • Garantie 12 mois",
    description: "La Rado Golden Horse Rookie est une pièce vintage emblématique de la manufacture suisse, célèbre pour son cheval doré iconique. Équipée d'un mouvement automatique doté de 30 rubis (jewels), elle incarne la précision horlogère suisse des années dorées. Son boîtier acier de 37 mm et son bracelet Rado acier d'origine en font une montre élégante et robuste. Une pièce de collection accessible portant l'histoire de l'une des manufactures suisses les plus innovantes.",
    specifications: {
      movement: "Automatique 30 jewels",
      case: "Acier inoxydable",
      dial: "Cadran avec cheval doré emblématique",
      bracelet: "Bracelet Rado acier d'origine",
      waterResistance: "30 mètres",
      diameter: "37 mm",
    },
    included: [
      "Montre en très bon état",
      "Bracelet Rado acier d'origine",
      "Garantie HOREVA 12 mois",
    ],
    highlights: [
      "Mouvement automatique 30 jewels",
      "Cheval doré emblématique Rado",
      "Bracelet Rado acier d'origine",
      "Diamètre 37 mm polyvalent",
      "Manufacture suisse Rado",
      "Pièce de collection accessible",
    ],
  },
  "longines-ultrachron-8024": {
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
    description: "La Longines Ultrachron (réf. 8024) est une pièce de collection prestigieuse, incarnant le summum de la précision horlogère Longines. Son mouvement à 36 000 alternances par heure (5 Hz) lui confère une précision exceptionnelle, bien supérieure aux montres conventionnelles. Son boîtier coussin distinctif et son diamètre de 35 mm en font une montre au style résolument unique. Une opportunité rare d'acquérir une pièce d'histoire technique de la manufacture de La Chaux-de-Fonds.",
    specifications: {
      movement: "Automatique Longines 36 000 alternances/heure (5 Hz)",
      case: "Acier inoxydable — boîtier coussin",
      dial: "Cadran Ultrachron avec index appliqués",
      bracelet: "Bracelet cuir",
      waterResistance: "50 mètres",
      diameter: "35 mm",
    },
    included: [
      "Montre en très bon état",
      "Bracelet cuir",
      "Garantie HOREVA 12 mois",
    ],
    highlights: [
      "Mouvement haute fréquence 36 000 alt/h (5 Hz)",
      "Boîtier coussin distinctif",
      "Référence 8024",
      "Précision horlogère exceptionnelle",
      "Manufacture suisse Longines",
      "Pièce de collection technique recherchée",
    ],
  },
  "longines-ultrachron-plaque-or": {
    id: "longines-ultrachron-plaque-or",
    brand: "LONGINES",
    model: "Ultrachron",
    reference: "Haute fréquence — Plaqué OR",
    price: 1200,
    image: "/photos/longines-ultrachron-plaque-or.jpg",
    condition: "Très bon",
    category: "Classique",
    details: "Boîtier plaqué or • Bracelet cuir • 36 000 alternances • Garantie 12 mois • Mouvement automatique haute fréquence",
    description: "La Longines Ultrachron est une montre de haute horlogerie vintage, produite dans les années 1970, dotée d'un mouvement automatique à haute fréquence de 36 000 alternances par heure — une fréquence exceptionnelle pour l'époque qui garantit une précision supérieure à la normale. Son boîtier plaqué or au design coussin caractéristique, porté sur bracelet cuir, en fait une pièce vintage technique et élégante. Un accès abordable à l'ingénierie de précision Longines.",
    specifications: {
      movement: "Automatique Longines haute fréquence 36 000 alt/h",
      case: "Plaqué or",
      dial: "Cadran Ultrachron vintage",
      bracelet: "Bracelet cuir",
      waterResistance: "30 mètres",
      diameter: "38 mm",
    },
    included: [
      "Montre en très bon état",
      "Bracelet cuir",
      "Garantie HOREVA 12 mois",
    ],
    highlights: [
      "Haute fréquence 36 000 alt/h — précision exceptionnelle",
      "Boîtier plaqué or — design coussin",
      "Mouvement automatique Longines",
      "Manufacture suisse Longines",
      "Pièce technique vintage recherchée",
      "Prix accessible pour une haute fréquence",
    ],
  },
  "seiko-chronograph-6139-bruce-lee": {
    id: "seiko-chronograph-6139-bruce-lee",
    brand: "SEIKO",
    model: "Chronograph 6139 \"Bruce Lee\"",
    reference: "6139",
    price: 1390,
    image: "/whop3.jpeg",
    condition: "Très bon",
    category: "Sport",
    details: "Cadran bleu • Diamètre 39mm • Bracelet acier Seiko • Garantie 12 mois • Chronographe automatique",
    description: "La Seiko Chronograph 6139 surnommée \"Bruce Lee\" est l'une des montres vintage les plus iconiques de la manufacture japonaise. Ce surnom légendaire vient du fait que Bruce Lee la portait dans ses films des années 70. Équipée du calibre 6139, premier chronographe automatique intégré au monde (1969), elle incarne une révolution horlogère. Son cadran bleu intense et son bracelet acier Seiko d'époque en font une pièce collector recherchée internationalement.",
    specifications: {
      movement: "Chronographe automatique Seiko Calibre 6139",
      case: "Acier inoxydable",
      dial: "Cadran bleu",
      bracelet: "Bracelet acier Seiko",
      waterResistance: "70 mètres",
      diameter: "39 mm",
    },
    included: [
      "Montre en très bon état",
      "Bracelet acier Seiko",
      "Garantie HOREVA 12 mois",
    ],
    highlights: [
      "Légendaire \"Bruce Lee\" Seiko 6139",
      "Premier chronographe automatique intégré au monde (1969)",
      "Cadran bleu iconique",
      "Bracelet acier Seiko d'origine",
      "Diamètre 39 mm",
      "Pièce de collection internationale très recherchée",
    ],
  },
  "tudor-22013-lunette-or-index-diamants": {
    id: "tudor-22013-lunette-or-index-diamants",
    brand: "TUDOR",
    model: "Automatique 22013 Lunette OR",
    reference: "22013",
    price: 1790,
    image: "/whop4.jpeg",
    condition: "Très bon",
    category: "Classique",
    details: "Lunette OR • Index diamants • Diamètre 37mm • Garantie 12 mois • Mouvement automatique",
    description: "Cette Tudor Automatique référence 22013 se distingue par une double parure précieuse : sa lunette en or et ses index sertis de diamants, lui conférant une élégance remarquable. Marque sœur de Rolex, Tudor partage le même niveau d'exigence dans la fabrication. Son diamètre de 37 mm en fait une montre polyvalente, alliant la robustesse du mouvement automatique Tudor à l'éclat des pierres précieuses. Une pièce habillée de caractère à un prix très attractif.",
    specifications: {
      movement: "Automatique Tudor",
      case: "Acier inoxydable",
      dial: "Cadran avec index diamants",
      bracelet: "Bracelet cuir",
      waterResistance: "50 mètres",
      diameter: "37 mm",
    },
    included: [
      "Montre en très bon état",
      "Bracelet cuir",
      "Garantie HOREVA 12 mois",
    ],
    highlights: [
      "Référence Tudor 22013",
      "Lunette en or authentique",
      "Index sertis de diamants",
      "Diamètre 37 mm polyvalent",
      "Mouvement automatique Tudor",
      "Marque sœur de Rolex",
    ],
  },
  "tag-heuer-carrera-twin-time": {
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
    description: "La TAG Heuer Carrera Twin-Time de 2022 est une montre sport-élégante dotée de la fonction double fuseau horaire, idéale pour les voyageurs. Son mouvement automatique visible à travers le fond transparent atteste de la finesse d'exécution de la manufacture. En excellent état, livrée en full set complet avec boîte et papiers d'origine, elle représente une opportunité d'acquérir une TAG Heuer récente au meilleur prix. Son bracelet acier de 41 mm la rend robuste et élégante au quotidien.",
    specifications: {
      movement: "Automatique TAG Heuer — fond transparent",
      case: "Acier inoxydable",
      dial: "Cadran avec double fuseau horaire",
      bracelet: "Bracelet acier",
      waterResistance: "100 mètres",
      diameter: "41 mm",
    },
    included: [
      "Montre en excellent état",
      "Boîte TAG Heuer d'origine",
      "Papiers / livret",
      "Garantie HOREVA 12 mois",
    ],
    highlights: [
      "Millésime 2022 — quasi neuve",
      "Full set : boîte et papiers",
      "Double fuseau horaire (Twin-Time)",
      "Fond transparent — mouvement visible",
      "Bracelet acier 41 mm",
      "Collection Carrera TAG Heuer iconique",
    ],
  },
  "eberhard-co-les-quantiemes-36012": {
    id: "eberhard-co-les-quantiemes-36012",
    brand: "EBERHARD & CO",
    model: "Les Quantièmes",
    reference: "36012",
    price: 1590,
    image: "/photos/eberhard-co-les-quantiemes-36012.jpg",
    condition: "Très bon",
    category: "Classique",
    details: "Argent plaqué OR • Triple calendar automatique • Diamètre 33mm • Cuir marron • Garantie 12 mois",
    description: "L'Eberhard & Co « Les Quantièmes » (réf. 36012) est une pièce de collection rare et sophistiquée, issue de la manufacture suisse fondée en 1887. Ce triple calendrier automatique affiche simultanément le jour, la date et le mois. Son boîtier en argent plaqué or de 33 mm lui confère un charme précieux et intemporel. Portée sur bracelet cuir marron, elle allie raffinement classique et complexité horlogère à un prix très accessible pour une montre à complications.",
    specifications: {
      movement: "Automatique triple calendrier Eberhard & Co",
      case: "Argent plaqué or",
      dial: "Cadran triple calendrier (jour, date, mois)",
      bracelet: "Bracelet cuir marron",
      waterResistance: "30 mètres",
      diameter: "33 mm",
    },
    included: [
      "Montre en très bon état",
      "Bracelet cuir marron",
      "Garantie HOREVA 12 mois",
    ],
    highlights: [
      "Triple calendrier automatique (jour, date, mois)",
      "Boîtier argent plaqué or",
      "Référence 36012",
      "Manufacture Eberhard & Co depuis 1887",
      "Diamètre 33 mm élégant",
      "Complication horlogère accessible",
    ],
  },
  "rolex-oyster-precision-6426": {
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
    description: "La Rolex Oyster Précision réf. 6426 est une montre de poche pour poignet, produite aux alentours de 1971, incarnant le style épuré et l'excellence mécanique de la manufacture de Genève. Son calibre à remontage manuel, entièrement fabriqué par Rolex, garantit une précision et une fiabilité exemplaires. Son boîtier acier de 34 mm, sobre et élégant, en fait une Rolex vintage accessible et intemporelle, idéale pour les collectionneurs d'horlogerie traditionnelle.",
    specifications: {
      movement: "Remontage manuel manufacturé Rolex",
      case: "Acier inoxydable",
      dial: "Cadran Oyster Précision vintage",
      bracelet: "Bracelet cuir",
      waterResistance: "30 mètres",
      diameter: "34 mm",
    },
    included: [
      "Montre en très bon état",
      "Bracelet cuir",
      "Garantie HOREVA 12 mois",
    ],
    highlights: [
      "Calibre remontage manuel Rolex",
      "Circa 1971 — vintage authentique",
      "Référence 6426 recherchée",
      "Diamètre 34 mm classique",
      "Manufacture Rolex Genève",
      "Prix d'entrée dans le vintage Rolex",
    ],
  },
  "omega-seamaster-aqua-terra-2518-30-ii": {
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
    description: "La Omega Seamaster Aqua Terra (réf. 2518.30) de 2006 est une montre élégante et polyvalente, à mi-chemin entre la sportivité de la Seamaster et le raffinement d'une montre habillée. Son diamètre de 36 mm lui confère une présence discrète et intemporelle, idéale pour toutes les occasions. Équipée d'un mouvement quartz fiable et livrée avec sa carte d'origine et son bracelet acier, cette Aqua Terra représente une excellente entrée dans l'univers Omega.",
    specifications: {
      movement: "Quartz Omega",
      case: "Acier inoxydable",
      dial: "Cadran avec index appliqués",
      bracelet: "Bracelet acier",
      waterResistance: "150 mètres",
      diameter: "36 mm",
    },
    included: [
      "Montre en très bon état",
      "Carte d'origine Omega",
      "Bracelet acier",
      "Garantie HOREVA 12 mois",
    ],
    highlights: [
      "Référence 2518.30 authentique",
      "Millésime 2006 avec carte d'origine",
      "Diamètre 36 mm élégant",
      "Design Aqua Terra intemporel",
      "Manufacture suisse Omega",
      "Prix accessible pour une Omega Seamaster",
    ],
  },
  "cartier-santos-0901": {
    id: "cartier-santos-0901",
    brand: "CARTIER",
    model: "Santos",
    reference: "0901",
    price: 3500,
    image: "/photos/cartier-santos-0901.jpg",
    condition: "Très bon",
    category: "Classique",
    details: "Boîtier et bracelet acier • Diamètre 24mm • Pochette SAV Cartier + factures d'entretien • Garantie 12 mois • Mouvement automatique",
    description: "La Cartier Santos réf. 0901 est l'une des montres les plus iconiques de la maison Cartier, née de la collaboration entre Louis Cartier et l'aviateur Alberto Santos-Dumont en 1904. Ce modèle acier de 24 mm, animé d'un mouvement automatique, est vendu avec sa pochette SAV Cartier et ses factures d'entretien — un historique certifiant le suivi de la montre. Une pièce de prestige à l'histoire remarquable.",
    specifications: {
      movement: "Automatique Cartier",
      case: "Acier inoxydable",
      dial: "Cadran Santos Cartier",
      bracelet: "Bracelet acier Cartier",
      waterResistance: "30 mètres",
      diameter: "24 mm",
    },
    included: [
      "Montre en très bon état",
      "Bracelet acier Cartier d'origine",
      "Pochette SAV Cartier",
      "Factures d'entretien",
      "Garantie HOREVA 12 mois",
    ],
    highlights: [
      "Référence 0901 — Santos Cartier iconique",
      "Pochette SAV Cartier + historique factures",
      "Mouvement automatique Cartier",
      "Bracelet acier Cartier d'origine",
      "Diamètre 24 mm — taille dame élégante",
      "Icône horlogère depuis 1904",
    ],
  },
  "zenith-vintage-remontage-manuel": {
    id: "zenith-vintage-remontage-manuel",
    brand: "ZÉNITH",
    model: "Vintage",
    reference: "Remontage manuel",
    price: 500,
    image: "/photos/zenith-vintage-remontage-manuel.jpg",
    condition: "Très bon",
    category: "Classique",
    details: "Boîtier acier • Bracelet cuir • Garantie 12 mois • Mouvement remontage manuel",
    description: "Cette Zénith Vintage à remontage manuel incarne l'âge d'or de la manufacture du Locle. Son calibre à remontage manuel, construit avec le savoir-faire de la manufacture Zénith, assure précision et fiabilité dans un boîtier acier sobre sur bracelet cuir. Une belle entrée dans le monde de la montre mécanique vintage suisse à prix accessible.",
    specifications: {
      movement: "Remontage manuel Zénith",
      case: "Acier inoxydable",
      dial: "Cadran Zénith vintage",
      bracelet: "Bracelet cuir",
      waterResistance: "30 mètres",
      diameter: "36 mm",
    },
    included: [
      "Montre en très bon état",
      "Bracelet cuir",
      "Garantie HOREVA 12 mois",
    ],
    highlights: [
      "Calibre remontage manuel Zénith",
      "Manufacture du Locle — Suisse",
      "Design vintage authentique",
      "Boîtier acier élégant",
      "Prix accessible pour une Zénith",
    ],
  },
  "baume-mercier-chrono-automatique": {
    id: "baume-mercier-chrono-automatique",
    brand: "BAUME & MERCIER",
    model: "Chronographe",
    reference: "Automatique",
    price: 950,
    image: "/banwhop3.jpeg",
    condition: "Très bon",
    category: "Sport",
    details: "Boîtier acier • Bracelet cuir • Garantie 12 mois • Chronographe automatique",
    description: "Ce Baume & Mercier Chronographe automatique est une pièce sport-luxe de la manufacture genevoise fondée en 1830. Son mouvement automatique à chronographe intégré, dans un boîtier acier sobre sur bracelet cuir, offre une élégance sportive accessible. Un beau représentant de l'horlogerie genevoise de prestige à prix contenu.",
    specifications: {
      movement: "Chronographe automatique",
      case: "Acier inoxydable",
      dial: "Cadran chronographe Baume & Mercier",
      bracelet: "Bracelet cuir",
      waterResistance: "50 mètres",
      diameter: "40 mm",
    },
    included: [
      "Montre en très bon état",
      "Bracelet cuir",
      "Garantie HOREVA 12 mois",
    ],
    highlights: [
      "Chronographe automatique",
      "Manufacture genevoise Baume & Mercier depuis 1830",
      "Boîtier acier sport-élégant",
      "Bracelet cuir raffiné",
      "Prix accessible pour un chronographe automatique suisse",
    ],
  },
  "omega-seamaster-plaque-or-rose": {
    id: "omega-seamaster-plaque-or-rose",
    brand: "OMEGA",
    model: "Seamaster",
    reference: "Plaqué or rose — Remontage manuel",
    price: 1050,
    image: "/photos/omega-seamaster-plaque-or-rose.jpg",
    condition: "Très bon",
    category: "Classique",
    details: "Plaqué or rose • Bracelet milanais • Garantie 12 mois • Calibre remontage manuel manufacturé Omega",
    description: "Cet Omega Seamaster plaqué or rose à remontage manuel est une pièce vintage raffinée de la manufacture biennoise. Son boîtier plaqué or rose associé à un bracelet milanais lui confère un port d'une grande élégance, tandis que son calibre à remontage manuel manufacturé Omega garantit une précision et une fiabilité éprouvées. Un Omega vintage accessible pour les amateurs d'horlogerie mécanique dorée.",
    specifications: {
      movement: "Remontage manuel manufacturé Omega",
      case: "Plaqué or rose",
      dial: "Cadran Seamaster vintage",
      bracelet: "Bracelet milanais",
      waterResistance: "30 mètres",
      diameter: "34 mm",
    },
    included: [
      "Montre en très bon état",
      "Bracelet milanais",
      "Garantie HOREVA 12 mois",
    ],
    highlights: [
      "Calibre remontage manuel manufacturé Omega",
      "Boîtier plaqué or rose élégant",
      "Bracelet milanais raffiné",
      "Manufacture suisse Omega depuis 1848",
      "Pièce vintage de collection",
      "Prix accessible pour un Omega plaqué or",
    ],
  },
  "bulova-vintage-automatique": {
    id: "bulova-vintage-automatique",
    brand: "BULOVA",
    model: "Vintage",
    reference: "Automatique",
    price: 550,
    image: "/photos/bulova-vintage-automatique.jpg",
    condition: "Très bon",
    category: "Classique",
    details: "Boîtier acier • Bracelet grain de riz • Garantie 12 mois • Mouvement automatique",
    description: "Cette Bulova Vintage automatique est une pièce de collection issue de la manufacture américaine fondée à New York en 1875. Son bracelet grain de riz, caractéristique des montres de prestige vintage, associé à un boîtier acier sobre et un mouvement automatique fiable, en fait une montre élégante et accessible pour les amateurs de montres américaines classiques.",
    specifications: {
      movement: "Automatique Bulova",
      case: "Acier inoxydable",
      dial: "Cadran Bulova vintage",
      bracelet: "Bracelet grain de riz acier",
      waterResistance: "30 mètres",
      diameter: "36 mm",
    },
    included: [
      "Montre en très bon état",
      "Bracelet grain de riz",
      "Garantie HOREVA 12 mois",
    ],
    highlights: [
      "Mouvement automatique Bulova",
      "Bracelet grain de riz iconique",
      "Manufacture américaine Bulova depuis 1875",
      "Design vintage élégant",
      "Prix très accessible",
    ],
  },
  "movado-manufacture-automatique": {
    id: "movado-manufacture-automatique",
    brand: "MOVADO",
    model: "Manufacture",
    reference: "Automatique",
    price: 850,
    image: "/photos/movado-manufacture-automatique.jpg",
    condition: "Très bon",
    category: "Classique",
    details: "Boîtier acier • Bracelet cuir • Garantie 12 mois • Mouvement automatique manufacturé Movado",
    description: "La Movado Manufacture automatique représente l'excellence de la marque suisse fondée à La Chaux-de-Fonds en 1881. Son mouvement automatique manufacturé par Movado, dans un boîtier acier sobre sur bracelet cuir, illustre la maîtrise horlogère de cette maison reconnue pour ses cadrans Museum dot — un seul point or à midi, symbole du soleil à son zénith. Une montre design et fiable à prix accessible.",
    specifications: {
      movement: "Automatique manufacturé Movado",
      case: "Acier inoxydable",
      dial: "Cadran Movado Manufacture",
      bracelet: "Bracelet cuir",
      waterResistance: "30 mètres",
      diameter: "40 mm",
    },
    included: [
      "Montre en très bon état",
      "Bracelet cuir",
      "Garantie HOREVA 12 mois",
    ],
    highlights: [
      "Mouvement automatique manufacturé Movado",
      "Design épuré et raffiné",
      "Manufacture suisse Movado depuis 1881",
      "Boîtier acier élégant",
      "Prix accessible pour une manufacture automatique",
    ],
  },
  "omega-bumper-automatique-800": {
    id: "omega-bumper-automatique-800",
    brand: "OMEGA",
    model: "Bumper",
    reference: "Automatique bumper",
    price: 800,
    image: "/wa-omega-bumper.jpg",
    condition: "Très bon",
    category: "Classique",
    details: "Boîtier acier • Bracelet daim beige • Garantie 12 mois • Mouvement automatique bumper",
    description: "Cet Omega Bumper est une montre vintage animée par le célèbre mouvement automatique « bumper » de la manufacture biennoise, l'un des premiers systèmes de remontage automatique Omega. Boîtier acier, cadran à chiffres arabes et petite seconde : une pièce de collection authentique.",
    specifications: {
      movement: "Automatique Omega « bumper »",
      case: "Acier inoxydable",
      dial: "Cadran chiffres arabes, petite seconde",
      bracelet: "Bracelet daim beige",
      waterResistance: "Non garantie (montre vintage)",
      diameter: "Sur demande",
    },
    included: [
      "Montre en très bon état",
      "Garantie HOREVA 12 mois",
    ],
    highlights: [
      "Mouvement automatique bumper Omega",
      "Pièce vintage de collection",
      "Petite seconde à 6h",
      "Manufacture suisse Omega",
    ],
  },
  "bulova-vintage-automatique-400": {
    id: "bulova-vintage-automatique-400",
    brand: "BULOVA",
    model: "Vintage",
    reference: "Automatique",
    price: 400,
    image: "/wa-bulova-vintage.jpg",
    condition: "Très bon",
    category: "Classique",
    details: "Boîtier acier • Bracelet cuir noir • Garantie 12 mois • Mouvement automatique",
    description: "Bulova vintage automatique au cadran épuré, issue de la maison américaine fondée en 1875. Un boîtier acier sobre et un mouvement automatique fiable pour une montre élégante et accessible.",
    specifications: {
      movement: "Automatique Bulova",
      case: "Acier inoxydable",
      dial: "Cadran argenté vintage",
      bracelet: "Bracelet cuir noir",
      waterResistance: "Non garantie (montre vintage)",
      diameter: "Sur demande",
    },
    included: [
      "Montre en très bon état",
      "Garantie HOREVA 12 mois",
    ],
    highlights: [
      "Mouvement automatique",
      "Design vintage épuré",
      "Maison Bulova depuis 1875",
      "Prix très accessible",
    ],
  },
  "tudor-geneve-coussin-bicolore": {
    id: "tudor-geneve-coussin-bicolore",
    brand: "TUDOR",
    model: "Genève",
    reference: "Boîtier coussin bicolore",
    price: 1350,
    image: "/wa-tudor-geneve.jpg",
    condition: "Très bon",
    category: "Classique",
    details: "Boîtier coussin bicolore • Diamètre 37mm • Bracelet acier bicolore doré • Garantie 12 mois • Mouvement automatique",
    description: "Tudor Genève automatique au boîtier coussin bicolore acier et doré, porté sur un bracelet acier bicolore assorti. Un diamètre de 37 mm polyvalent et la robustesse Tudor, maison sœur de Rolex.",
    specifications: {
      movement: "Automatique Tudor",
      case: "Boîtier coussin acier et doré",
      dial: "Cadran doré avec date",
      bracelet: "Bracelet acier bicolore doré",
      waterResistance: "Sur demande",
      diameter: "37 mm",
    },
    included: [
      "Montre en très bon état",
      "Garantie HOREVA 12 mois",
    ],
    highlights: [
      "Boîtier coussin bicolore",
      "Diamètre 37 mm",
      "Mouvement automatique",
      "Maison Tudor, sœur de Rolex",
    ],
  },
  "eterna-tangaroa-automatique": {
    id: "eterna-tangaroa-automatique",
    brand: "ETERNA",
    model: "Tangaroa",
    reference: "Automatique",
    price: 950,
    image: "/wa-eterna-tangaroa.jpg",
    condition: "Très bon",
    category: "Classique",
    details: "Full set, boîte et papiers • Bracelet cuir • Garantie 12 mois • Mouvement automatique",
    description: "Eterna Tangaroa automatique, livrée en full set avec boîte et papiers. La manufacture de Grenchen, fondée en 1856, signe ici une montre habillée au cadran gris épuré avec guichet date, portée sur bracelet cuir.",
    specifications: {
      movement: "Automatique Eterna",
      case: "Acier inoxydable",
      dial: "Cadran gris avec date",
      bracelet: "Bracelet cuir",
      waterResistance: "Sur demande",
      diameter: "Sur demande",
    },
    included: [
      "Montre en très bon état",
      "Boîte d'origine",
      "Papiers",
      "Garantie HOREVA 12 mois",
    ],
    highlights: [
      "Full set boîte et papiers",
      "Mouvement automatique",
      "Manufacture suisse Eterna depuis 1856",
      "Design habillé intemporel",
    ],
  },
  "tudor-day-date-cadran-lin": {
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
    description: "Tudor Day-Date automatique au cadran lin, avec affichage du jour et de la date. Lunette cannelée dorée et bracelet acier bicolore doré : le style iconique des Tudor bicolores.",
    specifications: {
      movement: "Automatique Tudor",
      case: "Acier, lunette cannelée dorée",
      dial: "Cadran lin, jour et date",
      bracelet: "Bracelet acier bicolore doré",
      waterResistance: "Sur demande",
      diameter: "Sur demande",
    },
    included: [
      "Montre en très bon état",
      "Garantie HOREVA 12 mois",
    ],
    highlights: [
      "Affichage jour et date",
      "Cadran lin",
      "Lunette cannelée dorée",
      "Bracelet bicolore doré",
    ],
  },
  "tudor-black-bay-54-blue-lagoon-2026": {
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
    description: "Tudor Black Bay 54 « Blue Lagoon », circa 2026, livrée en full set avec boîte et papiers d'origine et toujours sous garantie Tudor. Son cadran bleu lagon et son boîtier de 37 mm inspiré des plongeuses Tudor de 1954 en font l'une des références les plus recherchées du moment.",
    specifications: {
      movement: "Automatique manufacture Tudor",
      case: "Acier inoxydable",
      dial: "Cadran bleu « Blue Lagoon »",
      bracelet: "Bracelet acier",
      waterResistance: "200 mètres",
      diameter: "37 mm",
    },
    included: [
      "Montre en excellent état",
      "Boîte Tudor d'origine",
      "Papiers d'origine",
      "Garantie Tudor",
    ],
    highlights: [
      "Cadran Blue Lagoon",
      "Full set circa 2026",
      "Sous garantie Tudor",
      "Diamètre 37 mm",
    ],
  },
  "girard-perregaux-monte-carlo-edition-limitee": {
    id: "girard-perregaux-monte-carlo-edition-limitee",
    brand: "GIRARD-PERREGAUX",
    model: "Monte Carlo",
    reference: "Édition limitée 250 ex.",
    price: 2450,
    image: "/wa-gp-monte-carlo.jpg",
    condition: "Excellent",
    category: "Sport",
    details: "Édition limitée à 250 ex. monde • Full set, boîte et papiers d'origine • Bracelet cuir • Garantie 12 mois • Mouvement automatique",
    description: "Chronographe Girard-Perregaux Monte Carlo en édition limitée à 250 exemplaires dans le monde. Livré en full set avec boîte et papiers d'origine, il associe un cadran blanc aux compteurs contrastés à un bracelet cuir camel.",
    specifications: {
      movement: "Chronographe automatique",
      case: "Acier inoxydable",
      dial: "Cadran blanc, compteurs chronographe",
      bracelet: "Bracelet cuir",
      waterResistance: "Sur demande",
      diameter: "Sur demande",
    },
    included: [
      "Montre en excellent état",
      "Boîte d'origine",
      "Papiers d'origine",
      "Garantie HOREVA 12 mois",
    ],
    highlights: [
      "Édition limitée à 250 exemplaires",
      "Full set boîte et papiers",
      "Chronographe automatique",
      "Manufacture Girard-Perregaux depuis 1791",
    ],
  },
  "tudor-prince-date-index-diamants": {
    id: "tudor-prince-date-index-diamants",
    brand: "TUDOR",
    model: "Prince Date",
    reference: "Cadran lin — Index diamants",
    price: 1600,
    image: "/wa-tudor-prince-date.jpg",
    condition: "Très bon",
    category: "Classique",
    details: "Cadran lin • Index diamants • Lunette cannelée dorée • Bracelet acier bicolore doré • Garantie 12 mois • Mouvement automatique",
    description: "Tudor Prince Date automatique au cadran lin rehaussé d'index diamants, avec lunette cannelée dorée et bracelet acier bicolore doré. Une Tudor raffinée au style précieux.",
    specifications: {
      movement: "Automatique Tudor",
      case: "Acier, lunette cannelée dorée",
      dial: "Cadran lin, index diamants",
      bracelet: "Bracelet acier bicolore doré",
      waterResistance: "Sur demande",
      diameter: "Sur demande",
    },
    included: [
      "Montre en très bon état",
      "Garantie HOREVA 12 mois",
    ],
    highlights: [
      "Index diamants",
      "Cadran lin",
      "Lunette cannelée dorée",
      "Bracelet bicolore doré",
    ],
  },
  "hamilton-jazzmaster-auto-chrono-h32586511": {
    id: "hamilton-jazzmaster-auto-chrono-h32586511",
    brand: "HAMILTON",
    model: "Jazzmaster Auto Chrono",
    reference: "H32586511",
    price: 1400,
    image: "/wa-hamilton-jazzmaster-chrono.jpg",
    condition: "Excellent",
    category: "Classique",
    details: "Full set boîte et papiers • Encore sous garantie Hamilton • Bracelet cuir marron d'origine • 42 mm • Chronographe automatique H-21",
    description: "Hamilton Jazzmaster Auto Chrono référence H32586511, animée par le calibre chronographe automatique H-21 et ses 60 heures de réserve de marche. Boîtier acier de 42 mm, cadran argenté avec index appliqués et compteurs chronographe, sur son bracelet cuir marron d'origine. Livrée en full set, boîte et papiers, et encore sous garantie Hamilton.",
    specifications: {
      movement: "Automatique chronographe Hamilton H-21",
      case: "Acier, 42 mm",
      dial: "Cadran argenté, compteurs chronographe, guichet date",
      bracelet: "Bracelet cuir marron d'origine",
      waterResistance: "100 m",
      diameter: "42 mm",
    },
    included: [
      "Boîte d'origine",
      "Papiers d'origine",
      "Garantie Hamilton en cours",
    ],
    highlights: [
      "Full set boîte et papiers",
      "Encore sous garantie Hamilton",
      "Chronographe automatique H-21",
      "Bracelet cuir marron d'origine",
    ],
  },
  "universal-geneve-uni-compax-vintage": {
    id: "universal-geneve-uni-compax-vintage",
    brand: "UNIVERSAL GENÈVE",
    model: "Uni-Compax",
    reference: "Circa 1940-1950",
    price: 2100,
    image: "/wa-universal-geneve-uni-compax.jpg",
    condition: "Très bon",
    category: "Classique",
    details: "Chronographe remontage manuel • Aiguilles bleuies • Bracelet cuir d'autruche • Garantie 12 mois",
    description: "Universal Genève Uni-Compax des années 1940-1950, chronographe à remontage manuel. Cadran argenté à deux compteurs avec échelle tachymétrique bleue, aiguilles bleuies et chiffres appliqués. Un chronographe vintage de caractère d'une maison genevoise mythique, monté sur bracelet cuir d'autruche.",
    specifications: {
      movement: "Chronographe à remontage manuel",
      case: "Acier",
      dial: "Cadran argenté, deux compteurs, échelle tachymétrique",
      bracelet: "Bracelet cuir d'autruche",
      waterResistance: "Non garantie (montre vintage)",
      diameter: "Sur demande",
    },
    included: [
      "Montre vintage circa 1940-1950",
      "Garantie HOREVA 12 mois",
    ],
    highlights: [
      "Chronographe vintage Universal Genève",
      "Aiguilles bleuies",
      "Circa 1940-1950",
      "Bracelet cuir d'autruche",
    ],
  },
};

export default function WatchDetailPage() {
  const params = useParams();
  const watchId = params.id as string;
  const watch = watchesData[watchId];
  const [selectedImage, setSelectedImage] = useState<string>(watch?.image || "");
  
  // Utiliser toutes les images disponibles ou juste l'image principale
  const allImages = watch?.images || [watch?.image];

  if (!watch) {
    return (
      <section className="min-h-screen flex items-center justify-center bg-cream">
        <div className="text-center">
          <h1 className="font-display text-2xl text-navy-900 mb-4">Montre non trouvée</h1>
          <Link href="/montres" className="btn-primary">
            Retour au catalogue
          </Link>
        </div>
      </section>
    );
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: `${watch.brand} ${watch.model} ${watch.reference}`,
    description: watch.description,
    image: `https://horeva.fr${watch.image}`,
    brand: {
      "@type": "Brand",
      name: watch.brand,
    },
    itemCondition: "https://schema.org/UsedCondition",
    offers: {
      "@type": "Offer",
      priceCurrency: "EUR",
      price: watch.price,
      availability: watch.sold
        ? "https://schema.org/OutOfStock"
        : "https://schema.org/InStock",
      seller: {
        "@type": "Organization",
        name: "HOREVA",
        url: "https://horeva.fr",
      },
    },
  };

  return (
    <>
      {/* JSON-LD Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Breadcrumb */}
      <section className="pt-28 pb-4 bg-cream border-b border-gray-200">
        <div className="container-luxury">
          <nav className="flex items-center gap-2 text-sm">
            <Link href="/" className="text-charcoal/60 hover:text-gold-400 transition-colors">
              Accueil
            </Link>
            <span className="text-charcoal/40">/</span>
            <Link href="/montres" className="text-charcoal/60 hover:text-gold-400 transition-colors">
              Montres
            </Link>
            <span className="text-charcoal/40">/</span>
            <span className="text-navy-900">{watch.brand} {watch.model}</span>
          </nav>
        </div>
      </section>

      {/* Product Section */}
      <section className="section-padding bg-cream">
        <div className="container-luxury">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Image Gallery */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-4"
            >
              {/* Main Image */}
              <div className="relative aspect-square bg-white rounded-sm overflow-hidden shadow-lg">
                <Image
                  src={selectedImage}
                  alt={`${watch.brand} ${watch.model} ${watch.reference} — état ${watch.condition} — montre de luxe seconde main HOREVA Limoges`}
                  title={`${watch.brand} ${watch.model} · ${watch.reference}`}
                  fill
                  className="object-cover"
                  priority
                />
                {/* Condition Badge */}
                <span className="absolute top-4 left-4 px-4 py-2 bg-navy-900/90 text-cream text-sm tracking-wide">
                  {watch.condition}
                </span>
              </div>
              
              {/* Thumbnails */}
              {allImages.length > 1 && (
                <div className="grid grid-cols-5 gap-2">
                  {allImages.map((img, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedImage(img)}
                      className={`relative aspect-square bg-white rounded-sm overflow-hidden border-2 transition-all ${
                        selectedImage === img
                          ? "border-gold-400 shadow-md"
                          : "border-gray-200 hover:border-gold-400/50"
                      }`}
                    >
                      <Image
                        src={img}
                        alt={`${watch.brand} ${watch.model} ${watch.reference} — photo ${index + 1} — HOREVA Limoges`}
                        fill
                        className="object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </motion.div>

            {/* Details */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              {/* Brand & Category */}
              <div className="flex items-center gap-4 mb-4">
                <span className="text-gold-400 text-sm tracking-[0.2em] font-body">
                  {watch.brand}
                </span>
                <span className="px-3 py-1 bg-navy-900/10 text-navy-900 text-xs rounded-full">
                  {watch.category}
                </span>
              </div>

              {/* Model */}
              <h1 className="font-display text-display-sm md:text-display-md font-semibold text-navy-900 mb-2">
                {watch.model}
              </h1>

              {/* Reference */}
              <p className="text-charcoal/60 mb-6">
                Réf. {watch.reference}
                {watch.year ? ` • ${watch.year}` : ""}
              </p>

              {/* Price */}
              <div className="mb-8">
                {watch.originalPrice && (
                  <div className="mb-2">
                    <span className="text-lg text-charcoal/40 line-through">
                      Le prix initial était : {new Intl.NumberFormat("fr-FR", {
                        style: "currency",
                        currency: "EUR",
                        maximumFractionDigits: 2,
                      }).format(watch.originalPrice)}
                    </span>
                  </div>
                )}
                <div className="flex items-center gap-4">
                  <span className={`font-display text-display-sm font-semibold ${watch.sold ? "text-charcoal/50 line-through" : "text-[#2B2B2B]"}`}>
                    {new Intl.NumberFormat("fr-FR", {
                      style: "currency",
                      currency: "EUR",
                      maximumFractionDigits: 2,
                    }).format(watch.price)}
                  </span>
                  {watch.sold && (
                    <span className="px-4 py-2 bg-red-600 text-white text-sm font-semibold rounded-sm">
                      VENDU
                    </span>
                  )}
                  {watch.originalPrice && !watch.sold && (
                    <span className="ml-3 text-sm text-charcoal/60">
                      Le prix actuel
                    </span>
                  )}
                </div>
              </div>

              {/* Description */}
              <p className="text-charcoal/70 leading-relaxed mb-8">
                {watch.description}
              </p>

              {/* Highlights */}
              <div className="mb-8">
                <h3 className="font-display text-lg font-semibold text-navy-900 mb-4">
                  Points forts
                </h3>
                <ul className="space-y-2">
                  {watch.highlights.map((highlight, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <svg className="w-5 h-5 text-gold-400 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-charcoal/70">{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* CTA Buttons */}
              {watch.sold ? (
                <div className="mb-8 p-6 bg-red-50 border-2 border-red-200 rounded-sm text-center">
                  <p className="text-red-600 font-semibold text-lg mb-2">Cette montre a été vendue</p>
                  <p className="text-charcoal/70 text-sm">Consultez nos autres montres disponibles dans le catalogue.</p>
                </div>
              ) : (
                <div className="flex flex-col sm:flex-row gap-4 mb-8">
                  <a
                    href={`https://wa.me/33532189017?text=Bonjour, je suis intéressé par la ${watch.brand} ${watch.model} (Réf. ${watch.reference}) à ${watch.price}€`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary flex items-center justify-center gap-2"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                    </svg>
                    Contacter via WhatsApp
                  </a>
                  <a
                    href="tel:0532189017"
                    className="btn-secondary flex items-center justify-center gap-2"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                    Appeler
                  </a>
                </div>
              )}

              {/* Guarantee */}
              <div className="bg-navy-900/5 p-4 rounded-sm">
                <div className="flex items-center gap-3">
                  <svg className="w-8 h-8 text-gold-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                  <div>
                    <p className="font-semibold text-navy-900">Garantie HOREVA 12 mois</p>
                    <p className="text-sm text-charcoal/60">Authenticité garantie • Retour sous 14 jours</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Specifications */}
      <section className="py-16 bg-white">
        <div className="container-luxury">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display text-2xl font-semibold text-navy-900 mb-8">
              Caractéristiques techniques
            </h2>

            <div className="grid md:grid-cols-2 gap-6">
              {[
                { label: "Mouvement", value: watch.specifications.movement },
                { label: "Boîtier", value: watch.specifications.case },
                { label: "Cadran", value: watch.specifications.dial },
                { label: "Bracelet", value: watch.specifications.bracelet },
                { label: "Étanchéité", value: watch.specifications.waterResistance },
                { label: "Diamètre", value: watch.specifications.diameter },
              ].map((spec, i) => (
                <div key={i} className="flex justify-between items-center py-4 border-b border-gray-200">
                  <span className="text-charcoal/60">{spec.label}</span>
                  <span className="text-navy-900 font-medium text-right">{spec.value}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* What's Included */}
      <section className="py-16 bg-cream">
        <div className="container-luxury">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display text-2xl font-semibold text-navy-900 mb-8">
              Contenu du set
            </h2>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {watch.included.map((item, i) => (
                <div key={i} className="flex items-center gap-3 p-4 bg-white rounded-sm">
                  <svg className="w-6 h-6 text-gold-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-charcoal/70">{item}</span>
                </div>
              ))}
            </div>
          </motion.div>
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
              Intéressé par cette montre ?
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-cream/70 text-lg mb-8"
            >
              Contactez-nous pour plus d&apos;informations ou pour organiser une visite.
              Notre équipe est à votre disposition pour répondre à toutes vos questions.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <a
                href={`https://wa.me/33532189017?text=Bonjour, je suis intéressé par la ${watch.brand} ${watch.model}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                Nous contacter
              </a>
              <Link href="/montres" className="btn-outline-light">
                Voir d&apos;autres montres
              </Link>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
