import { NavLink } from "react-router-dom";

export default function NavbarComponent() {
  return (
    <>
      <nav class="navbar navbar-expand-lg bg-body-tertiary">
        <div class="container-fluid">
          <NavLink className="navbar-brand" to="/">
            GameHub
          </NavLink>
          <button
            class="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNavAltMarkup"
            aria-controls="navbarNavAltMarkup"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span class="navbar-toggler-icon"></span>
          </button>
          <div class="collapse navbar-collapse" id="navbarNavAltMarkup">
            <div class="navbar-nav">
              <NavLink className="nav-link" to="/videogames">
                Videogames
              </NavLink>
              <NavLink className="nav-link" to="/platforms">
                Platforms
              </NavLink>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
}
