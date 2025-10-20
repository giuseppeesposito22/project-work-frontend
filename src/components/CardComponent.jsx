import { Link } from "react-router-dom";

export default function CardComponent({ videogame }) {
  return (
    <>
      <div className="col my-3">
        <div key={videogame.id} className="card" style={{ width: "18rem" }}>
          <img
            src={`http://localhost:8080/img/${videogame.img}`}
            className="card-img-top"
            alt="..."
          />
          <div className="card-body">
            <h5 className="card-title">{videogame.title}</h5>

            <Link to={`/videogame/${videogame.id}`} className="btn btn-primary">
              Vai ai dettagli
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
