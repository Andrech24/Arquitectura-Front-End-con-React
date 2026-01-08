import { useEffect, useState } from "react";

export default function ProductCatalog() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulación de consumo de API
    setTimeout(() => {
      setProducts([
        { id: 1, name: "Laptop", price: 1200 },
        { id: 2, name: "Mouse", price: 25 },
        { id: 3, name: "Teclado", price: 45 },
      ]);
      setLoading(false);
    }, 1000);
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Catálogo de Productos</h1>

      {loading && <p>Cargando información...</p>}

      {!loading && products.length === 0 && (
        <p>No hay productos disponibles</p>
      )}

      {!loading && products.length > 0 && (
        <ul>
          {products.map((product) => (
            <li key={product.id}>
              {product.name} - ${product.price}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
