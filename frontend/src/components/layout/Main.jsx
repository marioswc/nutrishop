import { Route, Routes } from "react-router";
import CartPages from "#/pages/CartPages.jsx";
import CatalogPages from "#/pages/CatalogPages.jsx";
import NotFoundPage from "#/pages/NotFoundPage.jsx";
import ProductPages from "#/pages/ProductPages.jsx";

function Main({ search }) {
  return (
    <main className="flex-1 flex flex-col">
      <Routes>
        <Route path="/" element={<CatalogPages search={search} />} />
        <Route path="/cart" element={<CartPages />} />
        <Route path="/products/:id" element={<ProductPages />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </main>
  );
}

export default Main;
