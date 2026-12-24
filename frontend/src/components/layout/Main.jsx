import CatalogPages from "#/pages/CatalogPages.jsx";

function Main({ search }) {
  return (
    <main className="flex-1">
      <CatalogPages search={search} />
    </main>
  );
}

export default Main;
