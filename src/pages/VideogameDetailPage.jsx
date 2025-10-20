import axios from "axios";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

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

  return (
    <>
      <div className="row">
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
          <h2>{videogame.name}</h2>
          <span>{videogame.description}</span>
          <br />
          {videogame.platforms?.map((plat) => (
            <span key={plat.id} className="badge text-bg-secondary me-2">
              {plat.name}
            </span>
          ))}
          <h3>Developer: {videogame.developer}</h3>
          <h4>{videogame.price}€</h4>
        </div>
      </div>
    </>
  );
}
