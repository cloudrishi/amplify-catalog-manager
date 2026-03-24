// ─── Seed Data ───────────────────────────────────────────────────────────────
// Client is passed in from SeedButton (after Amplify.configure() has run)
//
// Total rows: 100
//   Categories:  8
//   Products:   30
//   SKUs:       62

import { generateClient } from 'aws-amplify/data';
import type { Schema } from '../amplify/data/resource';

type Client = ReturnType<typeof generateClient<Schema>>;

const categories = [
  { name: 'Electronics', description: 'Gadgets, devices, and tech accessories' },
  { name: 'Clothing', description: "Men's, women's, and unisex apparel" },
  { name: 'Home & Kitchen', description: 'Appliances, cookware, and décor' },
  { name: 'Sports', description: 'Equipment and gear for outdoor activities' },
  { name: 'Books', description: 'Fiction, non-fiction, and reference' },
  { name: 'Toys', description: "Games, puzzles, and children's toys" },
  { name: 'Automotive', description: 'Parts, accessories, and care products' },
  { name: 'Beauty', description: 'Skincare, haircare, and cosmetics' },
];

const products: { categoryIndex: number; name: string; description: string; basePrice: number }[] =
  [
    {
      categoryIndex: 0,
      name: 'Wireless Earbuds',
      description: 'Active noise cancelling, 30hr battery',
      basePrice: 149.99,
    },
    {
      categoryIndex: 0,
      name: 'Laptop Stand',
      description: 'Aluminum adjustable stand for 13-17 inch',
      basePrice: 49.99,
    },
    {
      categoryIndex: 0,
      name: 'Mechanical Keyboard',
      description: 'RGB backlit, hot-swappable switches',
      basePrice: 89.99,
    },
    {
      categoryIndex: 0,
      name: 'USB-C Hub',
      description: '7-in-1 hub with HDMI and PD charging',
      basePrice: 39.99,
    },
    {
      categoryIndex: 0,
      name: 'Webcam HD',
      description: '1080p autofocus with mic',
      basePrice: 69.99,
    },
    {
      categoryIndex: 0,
      name: 'Portable Charger',
      description: '20000mAh, fast charging, dual USB-A + C',
      basePrice: 34.99,
    },
    {
      categoryIndex: 1,
      name: 'Running Jacket',
      description: 'Lightweight, water-resistant, reflective',
      basePrice: 79.99,
    },
    {
      categoryIndex: 1,
      name: 'Cotton T-Shirt',
      description: 'Premium cotton, pre-shrunk, crew neck',
      basePrice: 24.99,
    },
    {
      categoryIndex: 1,
      name: 'Jogger Pants',
      description: 'Tapered fit, moisture-wicking blend',
      basePrice: 44.99,
    },
    {
      categoryIndex: 1,
      name: 'Winter Beanie',
      description: 'Knit, fleece-lined, one-size fits all',
      basePrice: 19.99,
    },
    {
      categoryIndex: 1,
      name: 'Leather Belt',
      description: 'Genuine leather, reversible, adjustable',
      basePrice: 34.99,
    },
    {
      categoryIndex: 2,
      name: 'French Press',
      description: 'Stainless steel, 12oz capacity',
      basePrice: 29.99,
    },
    {
      categoryIndex: 2,
      name: 'Cutting Board',
      description: 'Walnut end-grain, juice groove',
      basePrice: 54.99,
    },
    {
      categoryIndex: 2,
      name: 'Desk Lamp',
      description: 'LED, adjustable brightness & color temp',
      basePrice: 39.99,
    },
    {
      categoryIndex: 2,
      name: 'Throw Blanket',
      description: 'Sherpa fleece, 60x80 inch',
      basePrice: 44.99,
    },
    {
      categoryIndex: 3,
      name: 'Yoga Mat',
      description: 'Non-slip, 6mm thick, eco-friendly',
      basePrice: 32.99,
    },
    {
      categoryIndex: 3,
      name: 'Water Bottle',
      description: 'Insulated, keeps cold 24hr / hot 12hr',
      basePrice: 22.99,
    },
    {
      categoryIndex: 3,
      name: 'Hiking Backpack',
      description: '40L, waterproof, padded straps',
      basePrice: 74.99,
    },
    {
      categoryIndex: 3,
      name: 'Jump Rope',
      description: 'Speed rope, adjustable, foam handles',
      basePrice: 14.99,
    },
    {
      categoryIndex: 4,
      name: 'System Design Guide',
      description: 'Comprehensive guide for software engineers',
      basePrice: 44.99,
    },
    {
      categoryIndex: 4,
      name: 'AI & ML Handbook',
      description: 'Practical intro to machine learning',
      basePrice: 39.99,
    },
    {
      categoryIndex: 4,
      name: 'Clean Code',
      description: 'Writing maintainable, readable software',
      basePrice: 34.99,
    },
    {
      categoryIndex: 5,
      name: 'Building Blocks',
      description: '500-piece set, ages 6+',
      basePrice: 29.99,
    },
    {
      categoryIndex: 5,
      name: 'Board Game Classic',
      description: 'Strategy game, 2-4 players',
      basePrice: 24.99,
    },
    {
      categoryIndex: 5,
      name: 'Puzzle 1000pc',
      description: 'Landscape themed, double-sided',
      basePrice: 19.99,
    },
    {
      categoryIndex: 6,
      name: 'Car Dash Camera',
      description: '4K, GPS, night vision, loop recording',
      basePrice: 129.99,
    },
    {
      categoryIndex: 6,
      name: 'Tire Pressure Kit',
      description: 'Digital gauge, 4 caps, hose included',
      basePrice: 16.99,
    },
    {
      categoryIndex: 6,
      name: 'Car Vacuum',
      description: 'Cordless, handheld, HEPA filter',
      basePrice: 42.99,
    },
    {
      categoryIndex: 7,
      name: 'Vitamin C Serum',
      description: '20% concentration, hydrating, brightening',
      basePrice: 32.99,
    },
    {
      categoryIndex: 7,
      name: 'Hair Diffuser Brush',
      description: 'Ionic, ceramic plates, 3 heat settings',
      basePrice: 45.99,
    },
  ];

const skus: {
  productIndex: number;
  name: string;
  price: number | null;
  stock: number;
  attributes: Record<string, string> | null;
}[] = [
  { productIndex: 0, name: 'White', price: null, stock: 45, attributes: { Color: 'White' } },
  { productIndex: 0, name: 'Black', price: null, stock: 38, attributes: { Color: 'Black' } },
  {
    productIndex: 0,
    name: 'Midnight Blue',
    price: 159.99,
    stock: 20,
    attributes: { Color: 'Midnight Blue', Edition: 'Limited' },
  },
  {
    productIndex: 1,
    name: 'Silver',
    price: null,
    stock: 30,
    attributes: { Color: 'Silver', Material: 'Aluminum' },
  },
  {
    productIndex: 1,
    name: 'Rose Gold',
    price: 54.99,
    stock: 15,
    attributes: { Color: 'Rose Gold', Material: 'Aluminum' },
  },
  {
    productIndex: 2,
    name: 'Blue Switch Full',
    price: null,
    stock: 22,
    attributes: { Switch: 'Blue', Size: 'Full' },
  },
  {
    productIndex: 2,
    name: 'Red Switch TKL',
    price: 84.99,
    stock: 28,
    attributes: { Switch: 'Red', Size: 'TKL' },
  },
  {
    productIndex: 2,
    name: 'Brown Switch 75%',
    price: 79.99,
    stock: 18,
    attributes: { Switch: 'Brown', Size: '75%' },
  },
  { productIndex: 3, name: 'Standard', price: null, stock: 50, attributes: { Ports: '7-in-1' } },
  {
    productIndex: 3,
    name: 'Pro',
    price: 54.99,
    stock: 25,
    attributes: { Ports: '10-in-1', Feature: '4K HDMI' },
  },
  {
    productIndex: 4,
    name: 'With Ring Light',
    price: 89.99,
    stock: 18,
    attributes: { Feature: 'Ring Light', Resolution: '1080p' },
  },
  {
    productIndex: 4,
    name: 'Standard',
    price: null,
    stock: 32,
    attributes: { Resolution: '1080p' },
  },
  { productIndex: 5, name: 'Black', price: null, stock: 60, attributes: { Color: 'Black' } },
  { productIndex: 5, name: 'Blue', price: null, stock: 40, attributes: { Color: 'Blue' } },
  {
    productIndex: 6,
    name: 'Black-M',
    price: null,
    stock: 25,
    attributes: { Color: 'Black', Size: 'M' },
  },
  {
    productIndex: 6,
    name: 'Navy-L',
    price: null,
    stock: 20,
    attributes: { Color: 'Navy', Size: 'L' },
  },
  {
    productIndex: 6,
    name: 'Red-XL',
    price: 84.99,
    stock: 12,
    attributes: { Color: 'Red', Size: 'XL' },
  },
  {
    productIndex: 7,
    name: 'White-S',
    price: null,
    stock: 40,
    attributes: { Color: 'White', Size: 'S' },
  },
  {
    productIndex: 7,
    name: 'White-M',
    price: null,
    stock: 35,
    attributes: { Color: 'White', Size: 'M' },
  },
  {
    productIndex: 7,
    name: 'Black-L',
    price: null,
    stock: 30,
    attributes: { Color: 'Black', Size: 'L' },
  },
  {
    productIndex: 7,
    name: 'Gray-XL',
    price: null,
    stock: 22,
    attributes: { Color: 'Gray', Size: 'XL' },
  },
  {
    productIndex: 8,
    name: 'Black-32',
    price: null,
    stock: 28,
    attributes: { Color: 'Black', Waist: '32' },
  },
  {
    productIndex: 8,
    name: 'Gray-34',
    price: null,
    stock: 24,
    attributes: { Color: 'Gray', Waist: '34' },
  },
  {
    productIndex: 8,
    name: 'Navy-36',
    price: 47.99,
    stock: 15,
    attributes: { Color: 'Navy', Waist: '36' },
  },
  { productIndex: 9, name: 'Black', price: null, stock: 50, attributes: { Color: 'Black' } },
  { productIndex: 9, name: 'Burgundy', price: 21.99, stock: 30, attributes: { Color: 'Burgundy' } },
  {
    productIndex: 10,
    name: 'Black',
    price: null,
    stock: 35,
    attributes: { Color: 'Black', Buckle: 'Silver' },
  },
  {
    productIndex: 10,
    name: 'Brown',
    price: null,
    stock: 28,
    attributes: { Color: 'Brown', Buckle: 'Gold' },
  },
  { productIndex: 11, name: '12oz', price: null, stock: 40, attributes: { Size: '12oz' } },
  { productIndex: 11, name: '34oz', price: 38.99, stock: 22, attributes: { Size: '34oz' } },
  {
    productIndex: 12,
    name: 'Small 12x18',
    price: 39.99,
    stock: 30,
    attributes: { Size: '12x18', Wood: 'Walnut' },
  },
  {
    productIndex: 12,
    name: 'Large 18x24',
    price: null,
    stock: 20,
    attributes: { Size: '18x24', Wood: 'Walnut' },
  },
  { productIndex: 13, name: 'Black', price: null, stock: 25, attributes: { Color: 'Black' } },
  { productIndex: 13, name: 'White', price: null, stock: 20, attributes: { Color: 'White' } },
  { productIndex: 14, name: 'Cream', price: null, stock: 18, attributes: { Color: 'Cream' } },
  { productIndex: 14, name: 'Charcoal', price: null, stock: 22, attributes: { Color: 'Charcoal' } },
  {
    productIndex: 15,
    name: 'Purple',
    price: null,
    stock: 35,
    attributes: { Color: 'Purple', Thickness: '6mm' },
  },
  {
    productIndex: 15,
    name: 'Teal',
    price: null,
    stock: 30,
    attributes: { Color: 'Teal', Thickness: '6mm' },
  },
  {
    productIndex: 16,
    name: 'Black-24oz',
    price: null,
    stock: 45,
    attributes: { Color: 'Black', Size: '24oz' },
  },
  {
    productIndex: 16,
    name: 'Blue-32oz',
    price: 25.99,
    stock: 30,
    attributes: { Color: 'Blue', Size: '32oz' },
  },
  {
    productIndex: 16,
    name: 'Rose-24oz',
    price: null,
    stock: 28,
    attributes: { Color: 'Rose Gold', Size: '24oz' },
  },
  {
    productIndex: 17,
    name: 'Forest Green',
    price: null,
    stock: 15,
    attributes: { Color: 'Forest Green', Capacity: '40L' },
  },
  {
    productIndex: 17,
    name: 'Black',
    price: 79.99,
    stock: 18,
    attributes: { Color: 'Black', Capacity: '40L' },
  },
  {
    productIndex: 18,
    name: 'Standard',
    price: null,
    stock: 60,
    attributes: { Length: 'Adjustable' },
  },
  {
    productIndex: 19,
    name: 'Hardcover',
    price: null,
    stock: 50,
    attributes: { Format: 'Hardcover' },
  },
  {
    productIndex: 20,
    name: 'Paperback',
    price: 32.99,
    stock: 40,
    attributes: { Format: 'Paperback' },
  },
  {
    productIndex: 20,
    name: 'Hardcover',
    price: null,
    stock: 25,
    attributes: { Format: 'Hardcover' },
  },
  {
    productIndex: 21,
    name: 'Paperback',
    price: null,
    stock: 55,
    attributes: { Format: 'Paperback' },
  },
  {
    productIndex: 22,
    name: 'Classic Set',
    price: null,
    stock: 30,
    attributes: { Theme: 'Classic', Pieces: '500' },
  },
  {
    productIndex: 22,
    name: 'City Set',
    price: 34.99,
    stock: 20,
    attributes: { Theme: 'City', Pieces: '500' },
  },
  {
    productIndex: 23,
    name: 'Standard Edition',
    price: null,
    stock: 35,
    attributes: { Players: '2-4' },
  },
  {
    productIndex: 24,
    name: 'Landscape A',
    price: null,
    stock: 25,
    attributes: { Theme: 'Mountains' },
  },
  { productIndex: 24, name: 'Landscape B', price: null, stock: 22, attributes: { Theme: 'Ocean' } },
  { productIndex: 25, name: 'Single', price: null, stock: 20, attributes: { Config: 'Single' } },
  {
    productIndex: 25,
    name: 'Dual Front+Rear',
    price: 189.99,
    stock: 12,
    attributes: { Config: 'Dual', Feature: 'Front+Rear' },
  },
  {
    productIndex: 26,
    name: 'Standard Kit',
    price: null,
    stock: 80,
    attributes: { Included: 'Gauge, Caps, Hose' },
  },
  { productIndex: 27, name: 'Standard', price: null, stock: 28, attributes: { Type: 'Cordless' } },
  {
    productIndex: 28,
    name: '1oz',
    price: null,
    stock: 45,
    attributes: { Size: '1oz', Concentration: '20%' },
  },
  {
    productIndex: 28,
    name: '2oz',
    price: 49.99,
    stock: 25,
    attributes: { Size: '2oz', Concentration: '20%' },
  },
  {
    productIndex: 29,
    name: 'Rose Gold',
    price: null,
    stock: 32,
    attributes: { Color: 'Rose Gold', HeatSettings: '3' },
  },
];

// ─── Seed Function ───────────────────────────────────────────────────────────
// client is passed in from SeedButton AFTER Amplify.configure() has run
export async function seedData(client: Client) {
  console.log('🚀 Starting seed...');

  // 1. Categories
  const createdCategories: { id: string; index: number }[] = [];
  for (let i = 0; i < categories.length; i++) {
    const { data, errors } = await client.models.Category.create(categories[i]);
    if (errors) {
      console.error('Category errors:', categories[i].name, JSON.stringify(errors));
      continue;
    }
    if (!data) {
      console.error(`  ✗ Category create returned null: ${categories[i].name}`);
      continue;
    }
    createdCategories.push({ id: data.id, index: i });
    console.log(`  ✓ Category: ${categories[i].name}`);
  }

  // 2. Products
  const createdProducts: { id: string; index: number }[] = [];
  for (let i = 0; i < products.length; i++) {
    const p = products[i];
    const cat = createdCategories.find((c) => c.index === p.categoryIndex);
    if (!cat) {
      console.error(`  ✗ No category for product ${p.name}`);
      continue;
    }
    const { data, errors } = await client.models.Product.create({
      name: p.name,
      description: p.description,
      basePrice: p.basePrice,
      categoryId: cat.id,
    });
    if (errors) {
      console.error('Product errors:', p.name, JSON.stringify(errors));
      continue;
    }
    if (!data) {
      console.error(`  ✗ Product create returned null: ${p.name}`);
      continue;
    }
    createdProducts.push({ id: data.id, index: i });
    console.log(`  ✓ Product: ${p.name}`);
  }

  // 3. SKUs
  for (const sku of skus) {
    const prod = createdProducts.find((p) => p.index === sku.productIndex);
    if (!prod) {
      console.error(`  ✗ No product for SKU ${sku.name}`);
      continue;
    }
    const { data: skuData, errors: skuErrors } = await client.models.SKU.create({
      name: sku.name,
      price: sku.price ?? undefined,
      stock: sku.stock,
      attributes: sku.attributes ? JSON.stringify(sku.attributes) : undefined,
      productId: prod.id,
    });
    if (skuErrors) {
      console.error('SKU errors:', sku.name, JSON.stringify(skuErrors));
    }
    if (!skuData) {
      console.error('SKU data null:', sku.name, 'productId:', prod.id);
    }
    console.log(`  ✓ SKU: ${sku.name} → ${products[sku.productIndex].name}`);
  }

  console.log('✅ Seed complete!');
  console.log(
    `   Categories: ${categories.length} | Products: ${products.length} | SKUs: ${skus.length} | Total: ${categories.length + products.length + skus.length}`
  );
}
