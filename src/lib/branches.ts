// lib/branches.ts
export type Branch = { label: string; mapUrl: string };
export type BranchGroup = { group: string; items: Branch[] };

export const BRANCH_GROUPS: BranchGroup[] = [
  {
    group: "Mérida, Yucatán",
    items: [
      { label: "Ubicación 1", mapUrl: "https://maps.app.goo.gl/X3TW3P28QEdc7kGu5" },
      { label: "Ubicación 2", mapUrl: "https://maps.app.goo.gl/zwca88jWpmcWMds66" },
      { label: "Ubicación 3", mapUrl: "https://maps.app.goo.gl/gDdd6wqZsYvmWXrN8" },
      { label: "Ubicación 4", mapUrl: "https://maps.app.goo.gl/eKzvVDLMuyt6Wrzy7" },
    ],
  },
  {
    group: "Tapachula, Chiapas",
    items: [
      { label: "Ubicación 1", mapUrl: "https://maps.app.goo.gl/m5BL9cZfgDaUh7Y5A" },
      { label: "Ubicación 2", mapUrl: "https://maps.app.goo.gl/PR3wRBXqNtRBh7oW7" },
      { label: "Ubicación 3", mapUrl: "https://maps.app.goo.gl/M8BbVi6d3y2RuPcG6" },
    ],
  },
  {
    group: "Tabasco",
    items: [
      { label: "Ubicación 1", mapUrl: "https://maps.app.goo.gl/eu9ZPkgkWaQJFxjS7" },
      { label: "Ubicación 2", mapUrl: "https://maps.app.goo.gl/fPLEiu9PR9sKqfmh8" },
    ],
  },
  {
    group: "Veracruz",
    items: [
      { label: "Ubicación", mapUrl: "https://maps.app.goo.gl/7MxWVGurTc415Syb9" },
    ],
  },
  {
    group: "Quintana Roo",
    items: [
      { label: "Ubicación 1", mapUrl: "https://maps.app.goo.gl/cxMudE1Y9Qq3p4YFA" },
      { label: "Ubicación 2", mapUrl: "https://maps.app.goo.gl/43xKV6wYs8FwJiGD6" },
    ],
  },
];
