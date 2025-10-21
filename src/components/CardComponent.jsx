import { Link } from "react-router-dom";

export default function CardComponent({ videogame }) {
  return (
    <>
      <div className="col my-3">
        <div className="card" style={{ width: "18rem", height: "500px" }}>
          <img
            src={`http://localhost:8080/img/${videogame.img}`}
            className="card-img-top"
            style={{
              height: "400px",
              objectFit: "cover",
              objectPosition: "center",
            }}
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
