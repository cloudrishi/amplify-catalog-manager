import { generateClient } from "aws-amplify/data";
import { useState } from "react";
import type { Schema } from "../amplify/data/resource";
import { seedData } from "./seedData";

function getClient() {
  return generateClient<Schema>();
}

export function SeedButton() {
  const [seeding, setSeeding] = useState(false);
  const [done, setDone] = useState(false);

  const handleSeed = async () => {
    setSeeding(true);
    try {
      const client = getClient();
      await seedData(client);
      setDone(true);
    } catch (err) {
      console.error("Seed failed:", err);
      alert("Seed failed — check console");
    } finally {
      setSeeding(false);
    }
  };

  // ── Quick SKU test button ──
  const handleTestSKU = async () => {
    const client = getClient();
    try {
      // Get first product
      const { data: products } = await client.models.Product.list();
      console.log("Products found:", products.length);
      if (products.length === 0) { console.error("No products exist"); return; }

      const productId = products[0].id;
      console.log("Using productId:", productId);

      // Try creating one SKU
      const { data, errors }  = await client.models.SKU.create({
        name: "Test SKU Manual",
        stock: 5,
        productId: productId,
        attributes: JSON.stringify({ Color: "Black", Size:"M" }),
      });
      if (errors) {
        console.error('SKU errors:', productId, JSON.stringify(errors));
        
      }
      if (!data) {
        console.error('SKU data null:', productId, 'productId:', productId);
      }
    
      console.log("SKU create result:", JSON.stringify(data, null, 2));
    } catch (err) {
      console.error("Test SKU failed:", err);
    }
  };

  if (done) return (
    <div style={{ display: "flex", gap: "8px" }}>
      <span style={{ color: "#1a7a4a", fontWeight: 600, fontSize: "0.85rem" }}>✓ Seeded</span>
      <button onClick={handleTestSKU} style={{ background: "#146eb4", color: "#fff", border: "none", padding: "6px 12px", borderRadius: "6px", cursor: "pointer", fontSize: "0.8rem" }}>
        Test SKU
      </button>
    </div>
  );

  return (
    <div style={{ display: "flex", gap: "8px" }}>
      <button
        onClick={handleSeed}
        disabled={seeding}
        style={{ background: seeding ? "#aaa" : "#ff9900", color: "#fff", border: "none", padding: "8px 16px", borderRadius: "6px", cursor: seeding ? "not-allowed" : "pointer", fontWeight: 600, fontSize: "0.85rem" }}
      >
        {seeding ? "Seeding..." : "🌱 Seed Data"}
      </button>
      <button onClick={handleTestSKU} style={{ background: "#146eb4", color: "#fff", border: "none", padding: "6px 12px", borderRadius: "6px", cursor: "pointer", fontSize: "0.8rem" }}>
        Test SKU
      </button>
    </div>
  );
}