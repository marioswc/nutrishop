import { useState } from "react";
import { useLocation, useNavigate, useSearchParams } from "react-router";
import Footer from "#/components/layout/Footer.jsx";
import Header from "#/components/layout/Header.jsx";
import Main from "#/components/layout/Main.jsx";

function App() {
  const [searchParams] = useSearchParams();
  const location = useLocation();
  const navigate = useNavigate();
  const [search, setSearch] = useState(() => searchParams.get("name") || "");

  function handleSearch(value) {
    setSearch(value);
    const trimmed = value.trim();
    if (location.pathname !== "/" && trimmed) {
      navigate(`/?name=${encodeURIComponent(trimmed)}`);
    }
  }

  return (
    <div className="min-h-dvh flex flex-col">
      <Header search={search} onSearch={handleSearch} />
      <Main search={search} />
      <Footer />
    </div>
  );
}

export default App;
