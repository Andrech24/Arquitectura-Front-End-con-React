import { useEffect, useState } from "react";

export default function CustomerProfile() {
  const [customer, setCustomer] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulación de API
    setTimeout(() => {
      setCustomer({
        name: "Juan Pérez",
        email: "juan@email.com",
      });
      setLoading(false);
    }, 1000);
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Perfil del Cliente</h1>

      {loading && <p>Cargando información...</p>}

      {!loading && customer && (
        <div>
          <p><strong>Nombre:</strong> {customer.name}</p>
          <p><strong>Email:</strong> {customer.email}</p>
        </div>
      )}
    </div>
  );
}
