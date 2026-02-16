import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import AnimeDetail from "./pages/AnimeDetail";

function App() {
  return (
    <BrowserRouter>
      <header style={{ padding: 16, borderBottom: "1px solid #ccc" }}>
        <Link to="/" style={{ textDecoration: "none", fontWeight: "bold" }}>
          Jikan Lab
        </Link>
      </header>

      <main style={{ padding: 16 }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/anime/:id" element={<AnimeDetail />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}

export default App;
