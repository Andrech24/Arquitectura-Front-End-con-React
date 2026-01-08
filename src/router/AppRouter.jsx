
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { lazy, Suspense } from "react";
import Loader from "../components/Loader";

const Products = lazy(()=>import("../views/ProductCatalog"));
const Profile = lazy(()=>import("../views/CustomerProfile"));

export default function AppRouter(){
  return (
    <BrowserRouter>
      <Suspense fallback={<Loader/>}>
        <Routes>
          <Route path="/" element={<Products/>}/>
          <Route path="/profile" element={<Profile/>}/>
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
