
import { useEffect, useState } from "react";
import api from "../services/api";

export const useProducts = () => {
  const [products, setProducts] = useState([]);
  useEffect(() => {
    api.get("/products").then(r => setProducts(r.data)).catch(()=>{});
  }, []);
  return { products };
};
