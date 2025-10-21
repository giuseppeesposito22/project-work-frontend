export default function VideogameCompareComponent({ videogame, handleRemove }) {
  const getPlatformBadgeClass = (platformName) => {
    const platform = platformName.toLowerCase();

    if (platform.includes("playstation") || platform.includes("ps")) {
      return "badge text-bg-primary me-1";
    } else if (platform.includes("xbox")) {
      return "badge text-bg-success me-1";
    } else if (platform.includes("nintendo") || platform.includes("switch")) {
      return "badge text-bg-danger me-1";
    } else if (platform.includes("pc") || platform.includes("windows"))
      return "badge text-bg-dark me-1";
  };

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
              position: "relative",
            }}
            className="card-img-top"
            alt="..."
          />
          <div className="card-body">
            <h5 className="card-title">{videogame.name}</h5>
            <span className="fw-bold">{videogame.price}€</span>
            <br />
            {videogame.platforms?.map((plat) => (
              <span key={plat.id} className={getPlatformBadgeClass(plat.name)}>
                {plat.name}
              </span>
            ))}
            <div className="d-flex justify-content-center mt-3">
              <button
                className="btn btn-danger btn-sm"
                style={{ position: "absolute", top: 0, right: 0 }}
                onClick={() => handleRemove(videogame.id)}
              >
                X
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
