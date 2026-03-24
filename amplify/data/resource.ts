import { type ClientSchema, a, defineData } from '@aws-amplify/backend';

const schema = a.schema({
  // ─── Category ───────────────────────────────────────────────
  // Top-level grouping (e.g. "Electronics", "Clothing")
  Category: a
    .model({
      name: a.string().required(),
      description: a.string(),
      products: a.hasMany('Product', 'categoryId'),
    })
    .authorization((allow) => [allow.authenticated()]),

  // ─── Product ────────────────────────────────────────────────
  // Belongs to a Category, has many SKUs
  // basePrice is the default price; SKUs can override it
  Product: a
    .model({
      name: a.string().required(),
      description: a.string(),
      basePrice: a.float().required(),
      categoryId: a.id().required(),
      category: a.belongsTo('Category', 'categoryId'),
      skus: a.hasMany('SKU', 'productId'),
    })
    .authorization((allow) => [allow.authenticated()]),

  // ─── SKU ────────────────────────────────────────────────────
  // Belongs to a Product
  // attributes: flexible JSON for variant details
  //   e.g. { "color": "Black", "storage": "512GB" }
  //   e.g. { "size": "10", "color": "Red" }
  SKU: a
    .model({
      name: a.string().required(),
      price: a.float(), // if null, inherits Product.basePrice
      stock: a.integer().default(0),
      attributes: a.json(), // flexible key-value pairs
      productId: a.id().required(),
      product: a.belongsTo('Product', 'productId'),
    })
    .authorization((allow) => [allow.authenticated()]),
});

export type Schema = ClientSchema<typeof schema>;

export const data = defineData({
  schema,
  authorizationModes: {
    defaultAuthorizationMode: 'userPool',
  },
});
