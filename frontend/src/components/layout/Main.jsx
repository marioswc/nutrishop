import { Route, Routes } from "react-router";
import CartPages from "#/pages/CartPages.jsx";
import CatalogPages from "#/pages/CatalogPages.jsx";

function Main({ search }) {
  return (
    <main className="flex-1 flex flex-col">
      <Routes>
        <Route path="/" element={<CatalogPages search={search} />} />
        <Route path="/cart" element={<CartPages />} />
      </Routes>
    </main>
  );
}

export default Main;
