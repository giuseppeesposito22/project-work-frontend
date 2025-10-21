export default function VideogameCompareComponent({ videogame, handleRemove }) {
  return (
    <>
      <div className="col-6 d-flex justify-content-center">
        <div className="card" style={{ width: "18rem", height: "500px" }}>
          <img
            src={`http://localhost:8080/img/${videogame.img}`}
            style={{
              height: "350px",
              objectFit: "cover",
              objectPosition: "top",
            }}
            className="card-img-top"
            alt="..."
          />
          <div className="card-body">
            <h5 className="card-title">{videogame.name}</h5>
            <span className="fw-bold">{videogame.price}€</span>
            <br />
            {videogame.platforms?.map((plat) => (
              <span key={plat.id} className="badge text-bg-primary me-1">
                {plat.name}
              </span>
            ))}
            <div className="d-flex justify-content-center mt-3">
              <button
                className="btn btn-danger btn-sm"
                onClick={() => handleRemove(videogame.id)}
              >
                Rimuovi
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
