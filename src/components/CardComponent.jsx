import { Link } from "react-router-dom";

export default function CardComponent({
  videogame,
  handleAddVideogameToCompare,
  disabled,
}) {
  return (
    <>
      <div className="col d-flex justify-content-center my-3">
        <div className="card" style={{ width: "18rem", height: "520px" }}>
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
            <h5 className="card-title text-center">{videogame.name}</h5>

            <div className="d-flex justify-content-between mt-3">
              <Link
                to={`/videogame/${videogame.id}`}
                className="btn btn-primary btn-sm"
              >
                Vai ai dettagli
              </Link>
              <button
                className="btn btn-secondary btn-sm"
                onClick={() => handleAddVideogameToCompare(videogame.id)}
                disabled={disabled}
              >
                Confronta
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
