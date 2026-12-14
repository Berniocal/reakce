'use strict';
// Artwork shared by the game and the printable cards.
const REAKCE_KARTY = [
  [
    "Usměvavý",
    "<circle cx=\"50\" cy=\"49\" r=\"37\" fill=\"#ffdd75\" stroke=\"#303342\" stroke-width=\"2.5\"/><ellipse cx=\"35\" cy=\"38\" rx=\"4\" ry=\"5\" fill=\"#303342\"/><ellipse cx=\"65\" cy=\"38\" rx=\"4\" ry=\"5\" fill=\"#303342\"/><path d=\"M33 59 Q50 76 67 59\" fill=\"none\" stroke=\"#303342\" stroke-width=\"3.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>"
  ],
  [
    "Mrkající",
    "<circle cx=\"50\" cy=\"49\" r=\"37\" fill=\"#ffe29b\" stroke=\"#303342\" stroke-width=\"2.5\"/><ellipse cx=\"35\" cy=\"38\" rx=\"4\" ry=\"5\" fill=\"#303342\"/><path d=\"M58 40 Q65 34 72 39\" fill=\"none\" stroke=\"#303342\" stroke-width=\"3.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M35 57 Q50 62 66 57 Q64 74 50 74 Q37 73 35 57Z\" fill=\"#303342\" stroke=\"#303342\" stroke-width=\"3.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M51 65 Q57 66 64 63 L63 74 Q61 81 55 79 Q49 78 51 65Z\" fill=\"#f46583\" stroke=\"#303342\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>"
  ],
  [
    "Rozesmátý",
    "<circle cx=\"50\" cy=\"49\" r=\"37\" fill=\"#ffcc7b\" stroke=\"#303342\" stroke-width=\"2.5\"/><path d=\"M28 40 Q35 31 42 40 M58 40 Q65 31 72 40\" fill=\"none\" stroke=\"#303342\" stroke-width=\"3.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M27 57 Q50 63 73 57 Q69 77 50 78 Q31 77 27 57Z\" fill=\"#303342\" stroke=\"#303342\" stroke-width=\"3.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M31 59 Q50 63 69 59 Q67 65 64 66 H36 Q33 65 31 59Z\" fill=\"#fff\" stroke=\"none\" stroke-width=\"3.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"25\" cy=\"51\" r=\"5\" fill=\"#ef8e91\"/><circle cx=\"75\" cy=\"51\" r=\"5\" fill=\"#ef8e91\"/>"
  ],
  [
    "Překvapený",
    "<circle cx=\"50\" cy=\"49\" r=\"37\" fill=\"#ffdc8a\" stroke=\"#303342\" stroke-width=\"2.5\"/><ellipse cx=\"34\" cy=\"38\" rx=\"5\" ry=\"6\" fill=\"#303342\"/><ellipse cx=\"66\" cy=\"38\" rx=\"5\" ry=\"6\" fill=\"#303342\"/><ellipse cx=\"50\" cy=\"63\" rx=\"8\" ry=\"10\" fill=\"#303342\"/>"
  ],
  [
    "Se srdíčky",
    "<circle cx=\"50\" cy=\"49\" r=\"37\" fill=\"#ffb8cb\" stroke=\"#303342\" stroke-width=\"2.5\"/><path d=\"M34 45 C18 35 29 25 34 33 C39 25 50 35 34 45Z\" fill=\"#bc315c\" stroke=\"none\" stroke-width=\"3.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M66 45 C50 35 61 25 66 33 C71 25 82 35 66 45Z\" fill=\"#bc315c\" stroke=\"none\" stroke-width=\"3.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M33 59 Q50 76 67 59\" fill=\"none\" stroke=\"#303342\" stroke-width=\"3.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>"
  ],
  [
    "Sluneční brýle",
    "<circle cx=\"50\" cy=\"49\" r=\"37\" fill=\"#ffd373\" stroke=\"#303342\" stroke-width=\"2.5\"/><path d=\"M23 33 H45 V41 Q45 48 35 48 Q23 48 23 41Z M55 33 H77 V41 Q77 48 65 48 Q55 48 55 41Z M45 36 H55\" fill=\"#303342\" stroke=\"#303342\" stroke-width=\"3.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M28 37 l5 4 M60 37 l5 4\" fill=\"none\" stroke=\"#b8c5d6\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M33 59 Q50 76 67 59\" fill=\"none\" stroke=\"#303342\" stroke-width=\"3.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>"
  ],
  [
    "Spáč",
    "<circle cx=\"50\" cy=\"49\" r=\"37\" fill=\"#bedff8\" stroke=\"#303342\" stroke-width=\"2.5\"/><path d=\"M28 36 Q35 43 42 36 M58 36 Q65 43 72 36\" fill=\"none\" stroke=\"#303342\" stroke-width=\"3.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"50\" cy=\"62\" r=\"4\" fill=\"#303342\"/><path d=\"M68 26 h10 l-10 9 h10 M77 17 h9 l-9 7 h9\" fill=\"none\" stroke=\"#303342\" stroke-width=\"2.3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>"
  ],
  [
    "Zamračený",
    "<circle cx=\"50\" cy=\"49\" r=\"37\" fill=\"#ffa196\" stroke=\"#303342\" stroke-width=\"2.5\"/><path d=\"M29 32 L41 37 M59 37 L71 32\" fill=\"none\" stroke=\"#303342\" stroke-width=\"3.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><ellipse cx=\"35\" cy=\"38\" rx=\"3.8\" ry=\"4\" fill=\"#303342\"/><ellipse cx=\"65\" cy=\"38\" rx=\"3.8\" ry=\"4\" fill=\"#303342\"/><path d=\"M36 67 Q50 54 64 67\" fill=\"none\" stroke=\"#303342\" stroke-width=\"3.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>"
  ],
  [
    "S hvězdičkami",
    "<circle cx=\"50\" cy=\"49\" r=\"37\" fill=\"#fff09e\" stroke=\"#303342\" stroke-width=\"2.5\"/><path d=\"M34 28 l3 6 7 1 -5 5 1 7 -6 -3 -6 3 1 -7 -5 -5 7 -1 Z\" fill=\"#865b14\" stroke=\"none\" stroke-width=\"3.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M66 28 l3 6 7 1 -5 5 1 7 -6 -3 -6 3 1 -7 -5 -5 7 -1 Z\" fill=\"#865b14\" stroke=\"none\" stroke-width=\"3.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M33 57 Q50 62 67 57 Q65 75 50 75 Q35 75 33 57Z\" fill=\"#303342\" stroke=\"#303342\" stroke-width=\"3.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>"
  ],
  [
    "Plačící",
    "<circle cx=\"50\" cy=\"49\" r=\"37\" fill=\"#b8dff8\" stroke=\"#303342\" stroke-width=\"2.5\"/><path d=\"M28 36 Q35 43 42 36 M58 36 Q65 43 72 36\" fill=\"none\" stroke=\"#303342\" stroke-width=\"3.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M74 43 Q83 55 74 58 Q65 55 74 43Z\" fill=\"#47b7ef\" stroke=\"#126289\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M37 67 Q50 55 63 67\" fill=\"none\" stroke=\"#303342\" stroke-width=\"3.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>"
  ],
  [
    "S brýlemi",
    "<circle cx=\"50\" cy=\"49\" r=\"37\" fill=\"#c8eed2\" stroke=\"#303342\" stroke-width=\"2.5\"/><path d=\"M26 34 H44 V42 Q44 48 36 48 Q26 48 26 41Z M56 34 H74 V41 Q74 48 64 48 Q56 48 56 42Z M44 37 Q50 34 56 37\" fill=\"#f5fbff\" stroke=\"#303342\" stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><ellipse cx=\"35\" cy=\"38\" rx=\"2.4\" ry=\"3.1\" fill=\"#303342\"/><ellipse cx=\"65\" cy=\"38\" rx=\"2.4\" ry=\"3.1\" fill=\"#303342\"/><path d=\"M27 57 Q50 63 73 57 Q69 77 50 78 Q31 77 27 57Z\" fill=\"#303342\" stroke=\"#303342\" stroke-width=\"3.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M31 59 Q50 63 69 59 Q67 65 64 66 H36 Q33 65 31 59Z\" fill=\"#fff\" stroke=\"none\" stroke-width=\"3.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>"
  ],
  [
    "Andílek",
    "<circle cx=\"50\" cy=\"49\" r=\"37\" fill=\"#d8e6ff\" stroke=\"#303342\" stroke-width=\"2.5\"/><ellipse cx=\"35\" cy=\"38\" rx=\"4\" ry=\"5\" fill=\"#303342\"/><ellipse cx=\"65\" cy=\"38\" rx=\"4\" ry=\"5\" fill=\"#303342\"/><path d=\"M33 59 Q50 76 67 59\" fill=\"none\" stroke=\"#303342\" stroke-width=\"3.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><ellipse cx=\"50\" cy=\"12\" rx=\"22\" ry=\"5\" fill=\"#faf6d3\" stroke=\"#b37c16\" stroke-width=\"2.8\"/>"
  ],
  [
    "Šklebící se",
    "<circle cx=\"50\" cy=\"49\" r=\"37\" fill=\"#fbc1a5\" stroke=\"#303342\" stroke-width=\"2.5\"/><ellipse cx=\"35\" cy=\"38\" rx=\"4\" ry=\"5\" fill=\"#303342\"/><ellipse cx=\"65\" cy=\"38\" rx=\"4\" ry=\"5\" fill=\"#303342\"/><path d=\"M32 58 H68 Q71 65 65 69 H35 Q29 67 32 58Z\" fill=\"#fff\" stroke=\"#303342\" stroke-width=\"3.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M37 59 v8 M46 59 v9 M55 59 v9 M64 59 v8\" fill=\"none\" stroke=\"#303342\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>"
  ],
  [
    "Zamyšlený",
    "<circle cx=\"50\" cy=\"49\" r=\"37\" fill=\"#e9d4fa\" stroke=\"#303342\" stroke-width=\"2.5\"/><ellipse cx=\"35\" cy=\"38\" rx=\"4\" ry=\"5\" fill=\"#303342\"/><ellipse cx=\"65\" cy=\"38\" rx=\"4\" ry=\"5\" fill=\"#303342\"/><path d=\"M27 29 Q34 27 42 31 M58 28 Q65 21 73 28\" fill=\"none\" stroke=\"#303342\" stroke-width=\"2.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M40 64 Q50 58 61 63\" fill=\"none\" stroke=\"#303342\" stroke-width=\"3.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M64 74 Q63 66 68 67 L72 70 Q81 70 76 78 L69 81\" fill=\"#ffe7b0\" stroke=\"#303342\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>"
  ],
  [
    "Čertík",
    "<circle cx=\"50\" cy=\"49\" r=\"37\" fill=\"#d9b8ed\" stroke=\"#303342\" stroke-width=\"2.5\"/><path d=\"M25 29 Q13 20 21 10 Q22 17 35 22 M75 29 Q87 20 79 10 Q78 17 65 22\" fill=\"#c08adc\" stroke=\"#303342\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M29 32 L41 37 M59 37 L71 32\" fill=\"none\" stroke=\"#303342\" stroke-width=\"3.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><ellipse cx=\"35\" cy=\"38\" rx=\"3.8\" ry=\"4\" fill=\"#303342\"/><ellipse cx=\"65\" cy=\"38\" rx=\"3.8\" ry=\"4\" fill=\"#303342\"/><path d=\"M33 59 Q50 76 67 59\" fill=\"none\" stroke=\"#303342\" stroke-width=\"3.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>"
  ],
  [
    "Pískající",
    "<circle cx=\"50\" cy=\"49\" r=\"37\" fill=\"#fff0ad\" stroke=\"#303342\" stroke-width=\"2.5\"/><ellipse cx=\"35\" cy=\"38\" rx=\"4\" ry=\"5\" fill=\"#303342\"/><path d=\"M58 40 Q65 34 72 39\" fill=\"none\" stroke=\"#303342\" stroke-width=\"3.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M47 58 Q56 54 58 60 Q58 65 49 67 M69 57 q6 -5 10 0 M73 64 h8\" fill=\"none\" stroke=\"#303342\" stroke-width=\"2.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>"
  ],
  [
    "Šťastný",
    "<circle cx=\"50\" cy=\"49\" r=\"37\" fill=\"#fbc9de\" stroke=\"#303342\" stroke-width=\"2.5\"/><path d=\"M28 40 Q35 31 42 40 M58 40 Q65 31 72 40\" fill=\"none\" stroke=\"#303342\" stroke-width=\"3.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M33 57 Q50 62 67 57 Q65 75 50 75 Q35 75 33 57Z\" fill=\"#303342\" stroke=\"#303342\" stroke-width=\"3.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"25\" cy=\"51\" r=\"5\" fill=\"#ef8e91\"/><circle cx=\"75\" cy=\"51\" r=\"5\" fill=\"#ef8e91\"/><path d=\"M17 37 l-5 -3 M80 29 l6 -5 M83 61 l7 1 M19 60 l-6 2\" fill=\"none\" stroke=\"#a146bf\" stroke-width=\"2.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>"
  ],
  [
    "Šilhající",
    "<circle cx=\"50\" cy=\"49\" r=\"37\" fill=\"#c7efe6\" stroke=\"#303342\" stroke-width=\"2.5\"/><circle cx=\"36\" cy=\"38\" r=\"10\" fill=\"#fff\"/><circle cx=\"64\" cy=\"38\" r=\"10\" fill=\"#fff\"/><circle cx=\"41\" cy=\"40\" r=\"4\" fill=\"#303342\"/><circle cx=\"59\" cy=\"40\" r=\"4\" fill=\"#303342\"/><path d=\"M35 57 Q50 62 66 57 Q64 74 50 74 Q37 73 35 57Z\" fill=\"#303342\" stroke=\"#303342\" stroke-width=\"3.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M51 65 Q57 66 64 63 L63 74 Q61 81 55 79 Q49 78 51 65Z\" fill=\"#f46583\" stroke=\"#303342\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>"
  ],
  [
    "Mlčenlivý",
    "<circle cx=\"50\" cy=\"49\" r=\"37\" fill=\"#ddd3f3\" stroke=\"#303342\" stroke-width=\"2.5\"/><ellipse cx=\"35\" cy=\"38\" rx=\"4\" ry=\"5\" fill=\"#303342\"/><ellipse cx=\"65\" cy=\"38\" rx=\"4\" ry=\"5\" fill=\"#303342\"/><path d=\"M37 59 H63 M42 56 v6 M50 56 v6 M58 56 v6\" fill=\"none\" stroke=\"#303342\" stroke-width=\"2.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>"
  ],
  [
    "Strakatý",
    "<circle cx=\"50\" cy=\"49\" r=\"37\" fill=\"#ffe6ab\" stroke=\"#303342\" stroke-width=\"2.5\"/><ellipse cx=\"35\" cy=\"38\" rx=\"4\" ry=\"5\" fill=\"#303342\"/><ellipse cx=\"65\" cy=\"38\" rx=\"4\" ry=\"5\" fill=\"#303342\"/><path d=\"M27 29 Q34 27 42 31 M58 28 Q65 21 73 28\" fill=\"none\" stroke=\"#303342\" stroke-width=\"2.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M33 59 Q50 76 67 59\" fill=\"none\" stroke=\"#303342\" stroke-width=\"3.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"25\" cy=\"49\" r=\"1.8\" fill=\"#a55b47\"/><circle cx=\"31\" cy=\"51\" r=\"1.8\" fill=\"#a55b47\"/><circle cx=\"35\" cy=\"47\" r=\"1.8\" fill=\"#a55b47\"/><circle cx=\"65\" cy=\"46\" r=\"1.8\" fill=\"#a55b47\"/><circle cx=\"69\" cy=\"51\" r=\"1.8\" fill=\"#a55b47\"/><circle cx=\"75\" cy=\"49\" r=\"1.8\" fill=\"#a55b47\"/>"
  ]
];
