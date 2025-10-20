import { BrowserRouter, NavLink, Route, Routes } from "react-router-dom";
import DefaultLayout from "./assets/layouts/DefaultLayout";
import HomePage from "./pages/HomePage";
import VideogamesPage from "./pages/VideogamesPage";
import PlatformPage from "./pages/PlatformsPage";
import VideogameDetailPage from "./pages/VideogameDetailPage";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route element={<DefaultLayout />}>
            <Route path="/" element={<HomePage></HomePage>} />
            <Route path="/videogames" element={<VideogamesPage />} />
            <Route path="/platforms" element={<PlatformPage />} />
            <Route path="/videogame/:id" element={<VideogameDetailPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
