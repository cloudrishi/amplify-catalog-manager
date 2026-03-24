import { Authenticator } from "@aws-amplify/ui-react";
import "@aws-amplify/ui-react/styles.css";
import { generateClient } from "aws-amplify/data";
import { useCallback, useEffect, useState } from "react";
import type { Schema } from "../amplify/data/resource";
import "./App.css";
import { SeedButton } from "./SeedButton";

let client: ReturnType<typeof generateClient<Schema>>;


function getClient() {
  if (!client) {
    client = generateClient<Schema>();
  }
  return client;
} 
// ─── Types ───────────────────────────────────────────────────────────────────
type CategoryType = Schema["Category"]["type"];
type ProductType = Schema["Product"]["type"];
type SKUType = Schema["SKU"]["type"];

interface Toast {
  id: number;
  message: string;
  type: "success" | "error";
}

// ─── useToast Hook ───────────────────────────────────────────────────────────
function useToast() {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const addToast = useCallback((message: string, type: "success" | "error") => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => setToasts((prev) => prev.filter((t) => t.id !== id)), 3000);
  }, []);

  const removeToast = useCallback((id: number) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  return { toasts, addToast, removeToast };
}

// ─── Toast Container ─────────────────────────────────────────────────────────
function ToastContainer({ toasts, onRemove }: { toasts: Toast[]; onRemove: (id: number) => void }) {
  return (
    <div className="toast-container">
      {toasts.map((toast) => (
        <div key={toast.id} className={`toast toast-${toast.type}`}>
          <span>{toast.type === "success" ? "✓" : "✗"}</span>
          <p>{toast.message}</p>
          <button className="toast-close" onClick={() => onRemove(toast.id)}>×</button>
        </div>
      ))}
    </div>
  );
}

// ─── Breadcrumb ──────────────────────────────────────────────────────────────
function Breadcrumb({
  selectedCategory,
  selectedProduct,
  onClickCategories,
  onClickProduct,
}: {
  selectedCategory: CategoryType | null;
  selectedProduct: ProductType | null;
  onClickCategories: () => void;
  onClickProduct: () => void;
}) {
  return (
    <nav className="breadcrumb">
      <button className={`crumb ${!selectedCategory ? "crumb-active" : ""}`} onClick={onClickCategories}>
        Categories
      </button>
      {selectedCategory && (
        <>
          <span className="crumb-sep">›</span>
          <button className={`crumb ${!selectedProduct ? "crumb-active" : ""}`} onClick={onClickProduct}>
            {selectedCategory.name}
          </button>
        </>
      )}
      {selectedProduct && (
        <>
          <span className="crumb-sep">›</span>
          <span className="crumb crumb-active">{selectedProduct.name}</span>
        </>
      )}
    </nav>
  );
}

// ─── Categories View ─────────────────────────────────────────────────────────
function CategoriesView({
  categories,
  onSelect,
  addToast,
  onRefresh,
}: {
  categories: CategoryType[];
  onSelect: (cat: CategoryType) => void;
  addToast: (msg: string, type: "success" | "error") => void;
  onRefresh: () => void;
}) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [nameError, setNameError] = useState("");

  const validate = () => {
    if (!name.trim()) { setNameError("Category name is required"); return false; }
    setNameError("");
    return true;
  };

  const resetForm = () => { setName(""); setDescription(""); setEditingId(null); setNameError(""); };

  const handleSave = async () => {
    if (!validate()) return;
    setSubmitting(true);
    try {
      if (editingId) {
        await getClient().models.Category.update({ id: editingId, name: name.trim(), description: description.trim() || undefined });
        addToast(`Category "${name}" updated`, "success");
      } else {
        await getClient().models.Category.create({ name: name.trim(), description: description.trim() || undefined });
        addToast(`Category "${name}" created`, "success");
      }
      resetForm();
      onRefresh();
    } catch (err) {
      console.error(err);
      addToast(editingId ? "Failed to update category" : "Failed to create category", "error");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id: string, n: string) => {
    if (!window.confirm(`Delete "${n}"? Products in this category will also be affected.`)) return;
    try {
      await getClient().models.Category.delete({ id });
      addToast(`Category "${n}" deleted`, "success");
      onRefresh();
    } catch (err) {
      console.error(err);
      addToast("Failed to delete category", "error");
    }
  };

  return (
    <div>
      <div className="form-card">
        <h3>{editingId ? "Edit Category" : "Add Category"}</h3>
        <div className="form-group">
          <input placeholder="Name *" value={name} onChange={(e) => setName(e.target.value)} className={nameError ? "input-error" : ""} />
          {nameError && <span className="error-text">{nameError}</span>}
        </div>
        <div className="form-group">
          <input placeholder="Description" value={description} onChange={(e) => setDescription(e.target.value)} />
        </div>
        <div className="form-buttons">
          <button className="btn-primary" onClick={handleSave} disabled={submitting}>
            {submitting ? "Saving..." : editingId ? "Update" : "Add Category"}
          </button>
          {editingId && <button className="btn-secondary" onClick={resetForm}>Cancel</button>}
        </div>
      </div>

      <div className="card-grid">
        {categories.length === 0 ? (
          <p className="empty-text">No categories yet. Add one above.</p>
        ) : (
          categories.map((cat) => (
            <div key={cat.id} className="catalog-card">
              <div className="catalog-card-body" onClick={() => onSelect(cat)}>
                <h4>{cat.name}</h4>
                {cat.description && <p className="card-desc">{cat.description}</p>}
                <span className="card-drill">View Products →</span>
              </div>
              <div className="card-actions">
                <button className="btn-edit" onClick={() => { setEditingId(cat.id); setName(cat.name || ""); setDescription(cat.description || ""); setNameError(""); }}>Edit</button>
                <button className="btn-delete" onClick={() => handleDelete(cat.id, cat.name || "")}>Delete</button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

// ─── Products View ───────────────────────────────────────────────────────────
function ProductsView({
  categoryId,
  onSelect,
  addToast,
}: {
  categoryId: string;
  onSelect: (product: ProductType) => void;
  addToast: (msg: string, type: "success" | "error") => void;
}) {
  const [products, setProducts] = useState<ProductType[]>([]);
  const [loading, setLoading] = useState(true);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [basePrice, setBasePrice] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState<{ name?: string; basePrice?: string }>({});

  const fetchProducts = useCallback(async () => {
    try {
      const { data } = await getClient().models.Product.list({ filter: { categoryId: { eq: categoryId } } });
      setProducts(data);
    } catch (err) {
      console.error(err);
      addToast("Failed to load products", "error");
    } finally {
      setLoading(false);
    }
  }, [categoryId, addToast]);

  useEffect(() => { fetchProducts(); }, [fetchProducts]);

  const validate = () => {
    const e: { name?: string; basePrice?: string } = {};
    if (!name.trim()) e.name = "Product name is required";
    if (!basePrice) e.basePrice = "Base price is required";
    else if (isNaN(parseFloat(basePrice)) || parseFloat(basePrice) < 0) e.basePrice = "Must be a positive number";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const resetForm = () => { setName(""); setDescription(""); setBasePrice(""); setEditingId(null); setErrors({}); };

  const handleSave = async () => {
    if (!validate()) return;
    setSubmitting(true);
    try {
      if (editingId) {
        await getClient().models.Product.update({ id: editingId, name: name.trim(), description: description.trim() || undefined, basePrice: parseFloat(basePrice) });
        addToast(`Product "${name}" updated`, "success");
      } else {
        await getClient().models.Product.create({ name: name.trim(), description: description.trim() || undefined, basePrice: parseFloat(basePrice), categoryId });
        addToast(`Product "${name}" created`, "success");
      }
      resetForm();
      fetchProducts();
    } catch (err) {
      console.error(err);
      addToast(editingId ? "Failed to update product" : "Failed to create product", "error");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id: string, n: string) => {
    if (!window.confirm(`Delete "${n}"? Its SKUs will also be affected.`)) return;
    try {
      await getClient().models.Product.delete({ id });
      addToast(`Product "${n}" deleted`, "success");
      fetchProducts();
    } catch (err) {
      console.error(err);
      addToast("Failed to delete product", "error");
    }
  };

  if (loading) return <div className="loading">Loading products...</div>;

  return (
    <div>
      <div className="form-card">
        <h3>{editingId ? "Edit Product" : "Add Product"}</h3>
        <div className="form-group">
          <input placeholder="Name *" value={name} onChange={(e) => setName(e.target.value)} className={errors.name ? "input-error" : ""} />
          {errors.name && <span className="error-text">{errors.name}</span>}
        </div>
        <div className="form-group">
          <input placeholder="Description" value={description} onChange={(e) => setDescription(e.target.value)} />
        </div>
        <div className="form-group">
          <input placeholder="Base Price *" type="number" step="0.01" min="0" value={basePrice} onChange={(e) => setBasePrice(e.target.value)} className={errors.basePrice ? "input-error" : ""} />
          {errors.basePrice && <span className="error-text">{errors.basePrice}</span>}
        </div>
        <div className="form-buttons">
          <button className="btn-primary" onClick={handleSave} disabled={submitting}>
            {submitting ? "Saving..." : editingId ? "Update" : "Add Product"}
          </button>
          {editingId && <button className="btn-secondary" onClick={resetForm}>Cancel</button>}
        </div>
      </div>

      <div className="card-grid">
        {products.length === 0 ? (
          <p className="empty-text">No products in this category. Add one above.</p>
        ) : (
          products.map((product) => (
            <div key={product.id} className="catalog-card">
              <div className="catalog-card-body" onClick={() => onSelect(product)}>
                <h4>{product.name}</h4>
                <p className="card-price">Base Price: ${product.basePrice?.toFixed(2)}</p>
                {product.description && <p className="card-desc">{product.description}</p>}
                <span className="card-drill">View SKUs →</span>
              </div>
              <div className="card-actions">
                <button className="btn-edit" onClick={() => { setEditingId(product.id); setName(product.name || ""); setDescription(product.description || ""); setBasePrice(product.basePrice?.toString() || ""); setErrors({}); }}>Edit</button>
                <button className="btn-delete" onClick={() => handleDelete(product.id, product.name || "")}>Delete</button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

// ─── SKUs View ───────────────────────────────────────────────────────────────
function SKUsView({
  product,
  addToast,
}: {
  product: ProductType;
  addToast: (msg: string, type: "success" | "error") => void;
}) {
  const [skus, setSkus] = useState<SKUType[]>([]);
  const [loading, setLoading] = useState(true);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("0");
  const [attributes, setAttributes] = useState<Record<string, string>>({});
  const [attrKey, setAttrKey] = useState("");
  const [attrValue, setAttrValue] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState<{ name?: string; stock?: string }>({});

  const fetchSKUs = useCallback(async () => {
    try {
      const { data } = await getClient().models.SKU.list({ filter: { productId: { eq: product.id } } });
      setSkus(data);
    } catch (err) {
      console.error(err);
      addToast("Failed to load SKUs", "error");
    } finally {
      setLoading(false);
    }
  }, [product.id, addToast]);

  useEffect(() => { fetchSKUs(); }, [fetchSKUs]);

  const validate = () => {
    const e: { name?: string; stock?: string } = {};
    if (!name.trim()) e.name = "SKU name is required";
    if (stock && (isNaN(parseInt(stock)) || parseInt(stock) < 0)) e.stock = "Must be non-negative";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const resetForm = () => { setName(""); setPrice(""); setStock("0"); setAttributes({}); setAttrKey(""); setAttrValue(""); setEditingId(null); setErrors({}); };

  const addAttr = () => {
    if (!attrKey.trim() || !attrValue.trim()) return;
    setAttributes((prev) => ({ ...prev, [attrKey.trim()]: attrValue.trim() }));
    setAttrKey("");
    setAttrValue("");
  };

  const removeAttr = (key: string) => {
    setAttributes((prev) => { const u = { ...prev }; delete u[key]; return u; });
  };

  const handleSave = async () => {
    if (!validate()) return;
    setSubmitting(true);
    try {
      const payload = {
        name: name.trim(),
        price: price ? parseFloat(price) : undefined,
        stock: parseInt(stock) || 0,
        attributes: Object.keys(attributes).length > 0 ? attributes : undefined,
      };
      if (editingId) {
        await getClient().models.SKU.update({ id: editingId, ...payload });
        addToast(`SKU "${name}" updated`, "success");
      } else {
        await getClient().models.SKU.create({ ...payload, productId: product.id });
        addToast(`SKU "${name}" created`, "success");
      }
      resetForm();
      fetchSKUs();
    } catch (err) {
      console.error(err);
      addToast(editingId ? "Failed to update SKU" : "Failed to create SKU", "error");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id: string, n: string) => {
    if (!window.confirm(`Delete SKU "${n}"?`)) return;
    try {
      await getClient().models.SKU.delete({ id });
      addToast(`SKU "${n}" deleted`, "success");
      fetchSKUs();
    } catch (err) {
      console.error(err);
      addToast("Failed to delete SKU", "error");
    }
  };

  const effectivePrice = (sku: SKUType) => sku.price ?? product.basePrice ?? 0;

  if (loading) return <div className="loading">Loading SKUs...</div>;

  return (
    <div>
      <div className="form-card">
        <h3>{editingId ? "Edit SKU" : "Add SKU"}</h3>
        <div className="form-group">
          <input placeholder="SKU Name *" value={name} onChange={(e) => setName(e.target.value)} className={errors.name ? "input-error" : ""} />
          {errors.name && <span className="error-text">{errors.name}</span>}
        </div>
        <div className="form-group">
          <input placeholder={`Price (default: $${product.basePrice?.toFixed(2)})`} type="number" step="0.01" min="0" value={price} onChange={(e) => setPrice(e.target.value)} />
        </div>
        <div className="form-group">
          <input placeholder="Stock" type="number" min="0" value={stock} onChange={(e) => setStock(e.target.value)} className={errors.stock ? "input-error" : ""} />
          {errors.stock && <span className="error-text">{errors.stock}</span>}
        </div>

        {/* Attributes */}
        <div className="form-group">
          <label className="attr-label">Attributes (e.g. Color, Size)</label>
          <div className="attr-input-row">
            <input placeholder="Key" value={attrKey} onChange={(e) => setAttrKey(e.target.value)} className="attr-input-key" />
            <input placeholder="Value" value={attrValue} onChange={(e) => setAttrValue(e.target.value)} className="attr-input-value" />
            <button className="btn-attr-add" onClick={addAttr}>+</button>
          </div>
          {Object.keys(attributes).length > 0 && (
            <div className="attr-tags">
              {Object.entries(attributes).map(([k, v]) => (
                <span key={k} className="attr-tag">
                  <strong>{k}:</strong> {v}
                  <button className="attr-tag-remove" onClick={() => removeAttr(k)}>×</button>
                </span>
              ))}
            </div>
          )}
        </div>

        <div className="form-buttons">
          <button className="btn-primary" onClick={handleSave} disabled={submitting}>
            {submitting ? "Saving..." : editingId ? "Update" : "Add SKU"}
          </button>
          {editingId && <button className="btn-secondary" onClick={resetForm}>Cancel</button>}
        </div>
      </div>

      <div className="card-grid">
        {skus.length === 0 ? (
          <p className="empty-text">No SKUs yet. Add one above.</p>
        ) : (
          skus.map((sku) => (
            <div key={sku.id} className="catalog-card sku-card">
              <div className="sku-card-body">
                <h4>{sku.name}</h4>
                <p className="card-price">
                  ${effectivePrice(sku).toFixed(2)}
                  {!sku.price && <span className="price-inherited"> (base)</span>}
                </p>
                <p className="sku-stock">Stock: {sku.stock}</p>
                {sku.attributes && typeof sku.attributes === 'string' && (
                  <div className="attr-tags">
                    {Object.entries(JSON.parse(sku.attributes)).map(([k, v]) => (
                      <span key={k} className="attr-badge"><strong>{k}:</strong> {String(v)}</span>
                    ))}
                  </div>
                )}
              </div>
              <div className="card-actions">
                <button className="btn-edit" onClick={() => { setEditingId(sku.id); setName(sku.name || ""); setPrice(sku.price?.toString() || ""); setStock(sku.stock?.toString() || "0"); setAttributes((sku.attributes as Record<string, string>) || {}); setErrors({}); }}>Edit</button>
                <button className="btn-delete" onClick={() => handleDelete(sku.id, sku.name || "")}>Delete</button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

// ─── Catalog (top-level state manager) ───────────────────────────────────────
function Catalog() {
  const [categories, setCategories] = useState<CategoryType[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<CategoryType | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<ProductType | null>(null);
  const [loading, setLoading] = useState(true);
  const { toasts, addToast, removeToast } = useToast();

  const fetchCategories = useCallback(async () => {
    try {
      const { data } = await getClient().models.Category.list();
      setCategories(data);
    } catch (err) {
      console.error(err);
      addToast("Failed to load categories", "error");
    } finally {
      setLoading(false);
    }
  }, [addToast]);

  useEffect(() => { fetchCategories(); }, [fetchCategories]);

  const goToCategories = () => { setSelectedCategory(null); setSelectedProduct(null); fetchCategories(); };
  const goToProducts = () => { setSelectedProduct(null); };

  if (loading) return <div className="loading">Loading...</div>;

  return (
    <div className="catalog">
      <ToastContainer toasts={toasts} onRemove={removeToast} />
      <Breadcrumb
        selectedCategory={selectedCategory}
        selectedProduct={selectedProduct}
        onClickCategories={goToCategories}
        onClickProduct={goToProducts}
      />

      {!selectedCategory && (
        <CategoriesView categories={categories} onSelect={setSelectedCategory} addToast={addToast} onRefresh={fetchCategories} />
      )}
      {selectedCategory && !selectedProduct && (
        <ProductsView categoryId={selectedCategory.id} onSelect={setSelectedProduct} addToast={addToast} />
      )}
      {selectedCategory && selectedProduct && (
        <SKUsView product={selectedProduct} addToast={addToast} />
      )}
    </div>
  );
}

// ─── App ─────────────────────────────────────────────────────────────────────
// --- insert <SeedButton /> after <h1> to import data and test SKU creation ---
function App() {
  return (
    <Authenticator>
      {({ signOut }) => (
        <div className="app">
          <header>
            <h1>RP Serverless App</h1>
            <SeedButton />

            <button className="signout-btn" onClick={signOut}>Sign Out</button>
          </header>
          <Catalog />
        </div>
      )}
    </Authenticator>
  );
}

export default App;
