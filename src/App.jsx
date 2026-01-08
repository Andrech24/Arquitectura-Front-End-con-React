import { BrowserRouter, Routes, Route } from "react-router-dom";
import ProductCatalog from "./views/ProductCatalog";
import CustomerProfile from "./views/CustomerProfile";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<ProductCatalog />} />
        <Route path="/profile" element={<CustomerProfile />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
