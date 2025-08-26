export type Highlight = {
  name: string;
  img: string;        // ruta en /public
  price?: number;     // opcional (si no tienes el precio aún)
  tag?: string;       // opcional
};

export const menuHighlights: Highlight[] = [
  { name: "Ensalada de mariscos con germinados", img: "/platillo_1.png", tag: "Nuevo" },
  { name: "Kushiage de queso",                   img: "/platillo_4.png", tag: "Entrada" },
  { name: "Spring roll de camarón",              img: "/platillo_3.png", tag: "Entrada" },
  { name: "Roll spicy crab envuelto en lechuga", img: "/platillo_2.png", tag: "Popular" },
  { name: "Tataki de atún", img: "/platillo_6.png", tag: "Popular" },
  { name: "Ensalada de camarón con mango", img: "/platillo_5.png", tag: "Popular" },
  { name: "Combo/Tabla de sushi (degustación)", img: "/platillo_7.png", tag: "Popular" }
];

export type Branch = { city: string; state: string; address: string; phone?: string };
export const branches: Branch[] = [
  { city: "Mérida", state: "Yucatán", address: "Plaza Luz local 10, Monterreal", phone: "999-944-0202" },
  { city: "Cancún", state: "Quintana Roo", address: "Av. Huayacán 19, San Miguel 313" },
  { city: "Villahermosa", state: "Tabasco", address: "Plaza Mayorca, Perif. Carlos Pellicer" },
  { city: "CDMX", state: "Edo. Méx.", address: "Av. Carlos Hank González #120" },
];
