import { useState } from "react";
import Footer from "#/components/layout/Footer.jsx";
import Header from "#/components/layout/Header.jsx";
import Main from "#/components/layout/Main.jsx";

function App() {
  const [search, setSearch] = useState("");
  return (
    <div className="min-h-dvh flex flex-col">
      <Header search={search} onSearch={setSearch} />
      <Main search={search} />
      <Footer />
    </div>
  );
}

export default App;
