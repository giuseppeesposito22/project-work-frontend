import { BrowserRouter, NavLink, Route, Routes } from "react-router-dom";
import DefaultLayout from "./assets/layouts/DefaultLayout";
import HomePage from "./pages/HomePage";
import VideogamesPage from "./pages/VideogamesPage";
import VideogameDetailPage from "./pages/VideogameDetailPage";
import NotFoundPage from "./pages/NotFoundPage";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route element={<DefaultLayout />}>
            <Route path="/" element={<HomePage></HomePage>} />
            <Route path="/videogames" element={<VideogamesPage />} />
            <Route path="/videogame/:id" element={<VideogameDetailPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
