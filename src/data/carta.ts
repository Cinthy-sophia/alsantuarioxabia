export type Allergen =
  | 'altramuces'
  | 'sulfitos'
  | 'sesamo'
  | 'mostaza'
  | 'frutos-cascara'
  | 'lacteos'
  | 'apio'
  | 'soja'
  | 'cacahuetes'
  | 'crustaceos'
  | 'pescado'
  | 'huevos'
  | 'gluten'
  | 'moluscos';

export const allergenLabels: Record<Allergen, { es: string; en: string }> = {
  altramuces: { es: 'Altramuces', en: 'Lupins' },
  sulfitos: { es: 'Sulfitos', en: 'Sulfites' },
  sesamo: { es: 'Sésamo', en: 'Sesame' },
  mostaza: { es: 'Mostaza', en: 'Mustard' },
  'frutos-cascara': { es: 'Frutos de cáscara', en: 'Shell fruits' },
  lacteos: { es: 'Lácteos', en: 'Dairy' },
  apio: { es: 'Apio', en: 'Celery' },
  soja: { es: 'Soja', en: 'Soy' },
  cacahuetes: { es: 'Cacahuetes', en: 'Peanuts' },
  crustaceos: { es: 'Crustáceos', en: 'Crustaceans' },
  pescado: { es: 'Pescado', en: 'Fish' },
  huevos: { es: 'Huevos', en: 'Eggs' },
  gluten: { es: 'Gluten', en: 'Gluten' },
  moluscos: { es: 'Moluscos', en: 'Mollusks' },
};

export interface Dish {
  name: { es: string; en: string };
  description: { es: string; en: string };
  price: { es: string; en: string };
  allergens: Allergen[];
}

export interface DishGroupItem {
  name: { es: string; en: string };
  price: { es: string; en: string };
  allergens: Allergen[];
}

export interface DishGroup {
  title: { es: string; en: string };
  items: DishGroupItem[];
}

export interface CartaCategory {
  id: string;
  title: { es: string; en: string };
  dishes: Dish[];
  groupsTitle?: { es: string; en: string };
  groups?: DishGroup[];
}

export const carta: CartaCategory[] = [
  {
    id: 'entrantes-frios',
    title: { es: 'Entrantes fríos', en: 'Cold starters' },
    dishes: [
      {
        name: { es: 'Sashimi de lecha', en: 'Lecha sashimi' },
        description: {
          es: 'Marinado con infusión de naranja, jengibre y maracuyá',
          en: 'Marinated with an orange, ginger and passion fruit infusion',
        },
        price: { es: '19 €', en: '19 €' },
        allergens: ['pescado', 'apio'],
      },
      {
        name: { es: 'Espencat "de las Planas"', en: 'Espencat "de las Planas"' },
        description: {
          es: 'Con capellán',
          en: 'With capellán',
        },
        price: { es: '17 €', en: '17 €' },
        allergens: ['pescado', 'sulfitos'],
      },
      {
        name: { es: 'Mi-cuit, foie de pato', en: 'Mi-cuit duck foie gras' },
        description: {
          es: 'Reducción de moscatel Chipiona y granada con perlas de manzana',
          en: 'Chipiona Moscatel reduction, pomegranate and apple pearls',
        },
        price: { es: '29 €', en: '29 €' },
        allergens: ['sulfitos', 'mostaza', 'lacteos', 'gluten'],
      },
      {
        name: { es: 'Anguila ahumada', en: 'Smoked eel' },
        description: {
          es: 'Ajo blanco y calabaza',
          en: 'Ajo blanco and pumpkin',
        },
        price: { es: '28 €', en: '28 €' },
        allergens: ['gluten', 'frutos-cascara', 'pescado', 'soja'],
      },
      {
        name: { es: "Anchoas 'OO'", en: "'OO' anchovies" },
        description: {
          es: 'Pimientos del piquillo, aceitunas, cebollas tiernas y vitet',
          en: 'Piquillo peppers, olives, spring onions and vitet',
        },
        price: { es: '18 €', en: '18 €' },
        allergens: ['frutos-cascara', 'pescado', 'sulfitos'],
      },
    ],
  },
  {
    id: 'entrantes-calientes',
    title: { es: 'Entrantes calientes', en: 'Hot starters' },
    dishes: [
      {
        name: { es: 'Vieiras', en: 'Scallops' },
        description: {
          es: 'Dashi ibérico, judías y curry rojo',
          en: 'Iberian dashi, white beans and red curry',
        },
        price: { es: '28 €', en: '28 €' },
        allergens: ['lacteos', 'pescado', 'moluscos'],
      },
      {
        name: { es: 'Saam de pollo', en: 'Chicken saam' },
        description: {
          es: 'Marinado en bourbon y mayonesa de jalapeño (4 unidades)',
          en: 'Bourbon-marinated chicken, jalapeño mayonnaise (4 pieces)',
        },
        price: { es: '16,50 €', en: '16,50 €' },
        allergens: ['sulfitos', 'huevos'],
      },
      {
        name: { es: 'Chopitos', en: 'Chopitos' },
        description: {
          es: 'Guisantes en crema, lardo y castañas',
          en: 'Pea cream, Italian lardo and chestnuts',
        },
        price: { es: '18 €', en: '18 €' },
        allergens: ['sulfitos', 'moluscos', 'crustaceos'],
      },
      {
        name: { es: 'Pulpo crujiente', en: 'Crispy octopus' },
        description: {
          es: 'Panceta, cremoso de boniato y reducción de ave',
          en: 'Bacon, sweet potato purée and chicken jus',
        },
        price: { es: '24,50 €', en: '24,50 €' },
        allergens: ['gluten', 'apio', 'moluscos', 'soja'],
      },
    ],
  },
  {
    id: 'pastas',
    title: { es: 'Nuestras pastas caseras', en: 'Homemade pasta' },
    dishes: [
      {
        name: { es: 'Pappardella', en: 'Pappardella' },
        description: {
          es: 'Rellena de calabaza, amaretto y reducción balsámica',
          en: 'Filled with pumpkin, amaretto and a balsamic reduction',
        },
        price: { es: '24 €', en: '24 €' },
        allergens: ['gluten', 'lacteos', 'huevos', 'sulfitos', 'mostaza'],
      },
      {
        name: { es: 'Tagliatelle', en: 'Tagliatelle' },
        description: {
          es: 'Con ragú de pato y salsa parmesano',
          en: 'With duck ragù and parmesan sauce',
        },
        price: { es: '25 €', en: '25 €' },
        allergens: ['gluten', 'huevos', 'lacteos', 'apio', 'sulfitos'],
      },
    ],
  },
  {
    id: 'principales',
    title: { es: 'Principales', en: 'Main courses' },
    dishes: [
      {
        name: { es: 'Cordero', en: 'Lamb' },
        description: {
          es: 'Parmentier de patata y alcachofa crujiente',
          en: 'Potato parmentier and crispy artichoke',
        },
        price: { es: '39 €', en: '39 €' },
        allergens: ['lacteos', 'apio'],
      },
      {
        name: { es: 'Garbanzos', en: 'Chickpeas' },
        description: {
          es: 'Guiso de Pedrosillanos y cigalas nº0 (4 unidades)',
          en: 'Pedrosillanos chickpea stew and nº0 langoustines (4 pieces)',
        },
        price: { es: '28 €', en: '28 €' },
        allergens: ['apio', 'sulfitos', 'crustaceos', 'frutos-cascara'],
      },
      {
        name: { es: 'Pescado "Lonja de Xàbia"', en: 'Fish from "Lonja de Xàbia"' },
        description: {
          es: 'Con salsa de brócolis tiernos y emulsión de anchoa',
          en: 'With tenderstem broccoli sauce and anchovy emulsion',
        },
        price: { es: 'S/M', en: 'MP' },
        allergens: ['pescado', 'sulfitos', 'lacteos'],
      },
    ],
  },
  {
    id: 'postres',
    title: { es: 'Postres', en: 'Desserts' },
    dishes: [
      {
        name: { es: 'Tiramisú', en: 'Tiramisú' },
        description: { es: 'En cafetera', en: 'In a coffee pot' },
        price: { es: '10 €', en: '10 €' },
        allergens: ['gluten', 'lacteos', 'huevos'],
      },
      {
        name: { es: 'Tatin de manzana diferente', en: 'Apple tatin with a twist' },
        description: { es: '', en: '' },
        price: { es: '11,50 €', en: '11,50 €' },
        allergens: ['gluten', 'lacteos', 'frutos-cascara'],
      },
      {
        name: { es: 'Tarta casera de queso "Espadán"', en: 'Homemade "Espadán" cheesecake' },
        description: {
          es: 'Bizcocho de fartons y mousse de ruibarbo',
          en: 'Fartons sponge cake and rhubarb mousse',
        },
        price: { es: '12 €', en: '12 €' },
        allergens: ['gluten', 'lacteos'],
      },
      {
        name: { es: 'Coulant de chocolate y limón', en: 'Chocolate and lemon coulant' },
        description: { es: '', en: '' },
        price: { es: '11 €', en: '11 €' },
        allergens: ['gluten', 'lacteos', 'frutos-cascara', 'huevos'],
      },
      {
        name: { es: 'Tabla de quesos', en: 'Cheese board' },
        description: {
          es: 'Servilleta: Lluçanès (Barcelona), leche de cabra pasteurizada.\nExtramuros: Almedíjar (Castellón), leche de oveja, madurado 5 meses.\nInesencia: Elda (Alicante), leche de cabra, moldeado a mano.\nValdeón: Valle de Valdeón (León), leche vaca y cabra, azul envuelto en hoja de arce.',
          en: "Servilleta: Lluçanès (Barcelona), pasteurized goat's milk.\nExtramuros: Almedíjar (Castellón), sheep's milk, aged 5 months.\nInesencia: Elda (Alicante), goat's milk, hand-molded.\nValdeón: Valle de Valdeón (León), cow's and goat's milk, blue cheese wrapped in maple leaf.",
        },
        price: { es: '23 €', en: '23 €' },
        allergens: ['lacteos'],
      },
    ],
    groupsTitle: { es: 'Helados artesanales', en: 'Artisan ice creams' },
    groups: [
      {
        title: { es: 'Gelatissim', en: 'Gelatissim' },
        items: [
          {
            name: { es: 'Chocolate de Perú', en: 'Peruvian chocolate' },
            price: { es: '6,50 €', en: '6,50 €' },
            allergens: ['soja', 'lacteos'],
          },
          {
            name: { es: 'Vainilla de Madagascar', en: 'Madagascar vanilla' },
            price: { es: '6,50 €', en: '6,50 €' },
            allergens: ['lacteos', 'huevos'],
          },
          {
            name: { es: 'Romero y limón (sorbete)', en: 'Rosemary and lemon (sorbet)' },
            price: { es: '6,50 €', en: '6,50 €' },
            allergens: [],
          },
        ],
      },
      {
        title: { es: 'SAÓ (Xàbia)', en: 'SAÓ (Xàbia)' },
        items: [
          {
            name: { es: 'Algarroba', en: 'Carob' },
            price: { es: '8,50 €', en: '8,50 €' },
            allergens: ['lacteos', 'gluten', 'frutos-cascara'],
          },
          {
            name: { es: 'Pino y miel', en: 'Pine and honey' },
            price: { es: '8,50 €', en: '8,50 €' },
            allergens: ['lacteos'],
          },
          {
            name: { es: 'Mango', en: 'Mango' },
            price: { es: '8 €', en: '8 €' },
            allergens: [],
          },
        ],
      },
    ],
  },
];
