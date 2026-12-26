import { useState } from "react";
import { useSearchParams } from "react-router";
import Footer from "#/components/layout/Footer.jsx";
import Header from "#/components/layout/Header.jsx";
import Main from "#/components/layout/Main.jsx";

function App() {
  const [searchParams] = useSearchParams();
  const [search, setSearch] = useState(() => searchParams.get("name") || "");
  return (
    <div className="min-h-dvh flex flex-col">
      <Header search={search} onSearch={setSearch} />
      <Main search={search} />
      <Footer />
    </div>
  );
}

export default App;
