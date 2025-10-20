import { BrowserRouter, NavLink, Route, Routes } from "react-router-dom";
import DefaultLayout from "./assets/layouts/DefaultLayout";
import NavbarComponent from "./components/NavbarComponent";
import HomePage from "./pages/HomePage";
import VideogamesPage from "./pages/VideogamesPage";
import PlatformPage from "./pages/PlatformsPage";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route element={<DefaultLayout />}>
            <Route path="/" element={<HomePage></HomePage>} />
            <Route path="/videogames" element={<VideogamesPage />} />
            <Route path="/platforms" element={<PlatformPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
