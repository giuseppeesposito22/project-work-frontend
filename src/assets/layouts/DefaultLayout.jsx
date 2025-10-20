import { Outlet } from "react-router-dom";
import NavbarComponent from "../../components/NavbarComponent";

export default function DefaultLayout() {
  return (
    <>
      <header>
        <NavbarComponent />
      </header>

      <main>
        <div className="container my-5">
          <Outlet />
        </div>
      </main>
    </>
  );
}
