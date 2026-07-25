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
          es: 'Marinado con infusión de naranja y jengibre',
          en: 'Marinated with orange and ginger infusion',
        },
        price: { es: '18 €', en: '18 €' },
        allergens: ['pescado', 'apio'],
      },
      {
        name: { es: 'Tomate valenciano', en: 'Valencian tomato' },
        description: {
          es: 'Capellán, colatura y raimet de pastor',
          en: 'Capellán, colatura dressing and "raimet de pastor"',
        },
        price: { es: '15 €', en: '15 €' },
        allergens: ['pescado', 'sulfitos'],
      },
      {
        name: { es: 'Espencat "de las Planas"', en: 'Espencat "de las Planas"' },
        description: {
          es: 'Y bacalao ahumado',
          en: 'And smoked cod',
        },
        price: { es: '16,50 €', en: '16,50 €' },
        allergens: ['pescado', 'sulfitos'],
      },
      {
        name: { es: 'Tartar de atún', en: 'Tuna tartare' },
        description: {
          es: 'Lomo rojo "Balfegó" 120 grs, quinoa negra, yuzu y salicornia',
          en: 'Red loin "Balfegó" 120g, black quinoa, yuzu and samphire',
        },
        price: { es: '30 €', en: '30 €' },
        allergens: ['pescado', 'sulfitos', 'mostaza', 'sesamo', 'soja'],
      },
      {
        name: { es: 'Carpaccio de carabinero', en: 'Carabinero carpaccio' },
        description: {
          es: 'Con emulsión de gamba y harissa',
          en: 'With prawn emulsion and harissa',
        },
        price: { es: '32 €', en: '32 €' },
        allergens: ['pescado', 'sulfitos', 'apio', 'huevos'],
      },
      {
        name: { es: 'Escabeche de codorniz', en: 'Quail escabeche' },
        description: {
          es: 'Pimiento rojo asado y yema marinada',
          en: 'Roasted red pepper and marinated egg yolk',
        },
        price: { es: '19 €', en: '19 €' },
        allergens: ['sulfitos', 'apio', 'huevos', 'moluscos'],
      },
      {
        name: { es: 'Cigala', en: 'Langoustine' },
        description: {
          es: 'Ajo blanco y puerro confitado',
          en: '"Ajo blanco" and confit leek',
        },
        price: { es: '21 €', en: '21 €' },
        allergens: ['crustaceos', 'gluten', 'frutos-cascara'],
      },
    ],
  },
  {
    id: 'entrantes-calientes',
    title: { es: 'Entrantes calientes', en: 'Hot starters' },
    dishes: [
      {
        name: { es: 'Pollo marinado en bourbon', en: 'Marinated chicken in bourbon' },
        description: {
          es: 'Mayonesa de jalapeño (4 unidades)',
          en: 'Jalapeño mayonnaise (4 pcs)',
        },
        price: { es: '16,50 €', en: '16,50 €' },
        allergens: ['sulfitos', 'huevos'],
      },
      {
        name: { es: 'Vieiras', en: 'Scallops' },
        description: {
          es: 'Dashi ibérico, judía y curry rojo',
          en: 'Iberian dashi, beans and red curry',
        },
        price: { es: '28 €', en: '28 €' },
        allergens: ['lacteos', 'pescado', 'moluscos'],
      },
      {
        name: { es: 'Gambón N°1', en: 'Jumbo prawn n°1' },
        description: {
          es: 'Kataifi y salsa agridulce (3 unidades)',
          en: 'Kataifi & sweet and sour sauce (3 pcs)',
        },
        price: { es: '17 €', en: '17 €' },
        allergens: ['crustaceos', 'gluten', 'sulfitos'],
      },
    ],
  },
  {
    id: 'pastas',
    title: { es: 'Nuestras pastas caseras', en: 'Homemade pasta' },
    dishes: [
      {
        name: { es: 'Gnocchetti', en: 'Gnocchetti' },
        description: {
          es: 'De patata con pisto de almendra y gamba blanca',
          en: 'Made with potato, almond "pisto" and white prawn',
        },
        price: { es: '24 €', en: '24 €' },
        allergens: ['gluten', 'lacteos', 'huevos', 'crustaceos', 'frutos-cascara'],
      },
      {
        name: { es: 'Tagliatelle', en: 'Tagliatelle' },
        description: {
          es: 'Con ragú de pato y su fondo',
          en: 'With duck ragù and duck gravy',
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
        name: { es: 'Pescado "Lonja de Xàbia"', en: 'Fish from the "Lonja de Xàbia"' },
        description: {
          es: 'Cremoso de boniato con cebollitas "borettane"',
          en: 'With sweet potato cream and "borettane" onions',
        },
        price: { es: '32 € – 39 € según pieza', en: '32 € – 39 € depending on the catch' },
        allergens: ['pescado', 'lacteos'],
      },
      {
        name: { es: 'Solomillo de novilla VTO', en: 'Beef tenderloin VTO' },
        description: {
          es: 'Con milhoja de patata, chimichurri y demi-glace',
          en: 'With potato mille-feuille, chimichurri and demi-glace',
        },
        price: { es: '39 €', en: '39 €' },
        allergens: ['lacteos', 'apio', 'sulfitos'],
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
        name: { es: 'Piña "colada"', en: 'Pineapple "colada"' },
        description: {
          es: 'Cremoso de chocolate blanco, salsa mou al ron',
          en: 'Creamy white chocolate, rum mou sauce',
        },
        price: { es: '12 €', en: '12 €' },
        allergens: ['gluten', 'lacteos', 'sulfitos', 'frutos-cascara'],
      },
      {
        name: { es: 'Tarta casera de queso "Espadán"', en: 'Homemade "Espadán" cheesecake' },
        description: {
          es: 'Bizcocho de fartons y mousse de ruibarbo',
          en: 'Fartons sponge cake and rhubarb mousse',
        },
        price: { es: '11,50 €', en: '11,50 €' },
        allergens: ['gluten', 'lacteos'],
      },
      {
        name: { es: 'Tabla de quesos', en: 'Cheese board' },
        description: {
          es: 'Inesencia: Alicante, Elda. Leche de cabra moldeado a mano.\nMahón: Menorca, leche de vaca madurado 3 meses.\nMajorero: Fuerteventura, leche de cabra majorera y cubierta de gofio, madurado 2 meses.\nExtramuros: Castellón, Almedijar. Leche de oveja madurado 5 meses.',
          en: "Inesencia: Alicante, Elda. Hand-moulded goat's milk cheese.\nMahón: Menorca, cow's milk cheese, aged 3 months.\nMajorero: Fuerteventura, Majorera goat's milk cheese coated with gofio, aged 2 months.\nExtramuros: Castellón, Almedijar. Sheep's milk cheese, aged 5 months.",
        },
        price: { es: '23 €', en: '23 €' },
        allergens: ['lacteos'],
      },
    ],
    groups: [
      {
        title: { es: 'Helado artesanal', en: 'Artisan ice cream' },
        items: [
          {
            name: { es: 'Chocolate de Perú', en: 'Peruvian chocolate' },
            price: { es: '6,50 €', en: '6.50 €' },
            allergens: ['soja', 'lacteos'],
          },
          {
            name: { es: 'Vainilla de Madagascar', en: 'Madagascar vanilla' },
            price: { es: '6,50 €', en: '6.50 €' },
            allergens: ['lacteos', 'huevos'],
          },
          {
            name: { es: 'Café blanco', en: 'White coffee' },
            price: { es: '6,50 €', en: '6.50 €' },
            allergens: ['lacteos'],
          },
          {
            name: { es: 'Garrofó', en: 'Garrofó' },
            price: { es: '7,50 €', en: '7.50 €' },
            allergens: ['lacteos', 'gluten', 'frutos-cascara'],
          },
        ],
      },
      {
        title: { es: 'Sorbete artesanal', en: 'Artisan sorbet' },
        items: [
          {
            name: { es: 'Romero y limón', en: 'Rosemary and lemon' },
            price: { es: '6,50 €', en: '6.50 €' },
            allergens: [],
          },
          {
            name: { es: 'Manzana verde', en: 'Green apple' },
            price: { es: '6,50 €', en: '6.50 €' },
            allergens: [],
          },
        ],
      },
    ],
  },
];
