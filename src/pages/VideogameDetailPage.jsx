import axios from "axios";
import { useEffect, useState } from "react";
import { Navigate, useParams } from "react-router-dom";

export default function VideogameDetailPage() {
  const { id } = useParams();

  const [videogame, setVideogame] = useState({});

  const fetchVideogame = () => {
    axios.get(`http://localhost:8080/api/videogames/${id}`).then((res) => {
      console.log(res.data.videogame);
      setVideogame(res.data.videogame);
    });
  };

  useEffect(() => fetchVideogame(), []);

  const getPlatformBadgeClass = (platformName) => {
    const platform = platformName.toLowerCase();

    if (platform.includes("playstation") || platform.includes("ps")) {
      return "badge text-bg-primary mx-1";
    } else if (platform.includes("xbox")) {
      return "badge text-bg-success mx-1";
    } else if (platform.includes("nintendo") || platform.includes("switch")) {
      return "badge text-bg-danger mx-1";
    } else if (platform.includes("pc") || platform.includes("windows"))
      return "badge text-bg-dark mx-1";
  };

  return (
    <>
      <div className="row">
        {videogame && videogame.name ? (
          <>
            <h2 className="fw-bold my-2">{videogame.name}</h2>
            <div className="col-6">
              <div>
                <img
                  src={`http://localhost:8080/img/${videogame.img}`}
                  alt=""
                  className="w-75"
                />
              </div>
            </div>
            <div className="col-6 ">
              <span class="fw-bold">Piattaforme:</span>
              {videogame.platforms?.map((plat) => (
                <span
                  key={plat.id}
                  className={getPlatformBadgeClass(plat.name)}
                >
                  {plat.name}
                </span>
              ))}
              <div className="my-3">
                <span>{videogame.description}</span>
              </div>

              <div className="my-3">
                <span className="fw-bold">Developer: </span>
                <span>{videogame.developer}</span>
              </div>
              <div class="release-date">
                <span class="fw-bold">Uscita: </span>
                <span>{new Date(videogame.releaseDate).getFullYear()}</span>
              </div>
              <div className="price my-3">
                <span className="fw-bold fs-2">€{videogame.price}</span>
              </div>
            </div>
          </>
        ) : (
          <h1>Videogame not found</h1>
        )}
      </div>
    </>
  );
}
