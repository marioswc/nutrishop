import { Route, Routes } from "react-router";
import CatalogPages from "#/pages/CatalogPages.jsx";

function Main({ search }) {
  return (
    <main className="flex-1">
      <Routes>
        <Route path="/" element={<CatalogPages search={search} />} />
      </Routes>
    </main>
  );
}

export default Main;
