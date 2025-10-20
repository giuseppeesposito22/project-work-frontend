import { Outlet } from "react-router-dom";
import NavbarComponent from "../../components/NavbarComponent";

export default function DefaultLayout() {
  return (
    <>
      <header>
        <NavbarComponent />
      </header>

      <main>
        <Outlet />
      </main>
    </>
  );
}
