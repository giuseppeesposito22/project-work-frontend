import axios from "axios";
import { useEffect, useState } from "react";
import CardComponent from "../components/CardComponent";
import VideogameCompareComponent from "../components/VideogameCompareComponent";

export default function VideogamesPage() {
  const [videogames, setVideogames] = useState([]);
  const [videogamesToComapare, setVideogamesToCompare] = useState([]);

  const fetchVideogames = () => {
    axios.get("http://localhost:8080/api/videogames").then((res) => {
      console.log(res.data);
      setVideogames(res.data);
    });
  };

  const handleAddVideogameToCompare = (id) => {
    if (videogamesToComapare.length >= 2) return;
    if (videogamesToComapare.some((vg) => vg.id === id)) return;
    axios.get(`http://localhost:8080/api/videogames/${id}`).then((res) => {
      const vg = res.data.videogame;
      console.log(videogamesToComapare);
      setVideogamesToCompare((prev) => [...prev, vg]);
    });
  };

  const handleRemoveVideogame = (id) => {
    setVideogamesToCompare((prev) => prev.filter((vg) => vg.id != id));
  };

  useEffect(() => fetchVideogames(), []);

  return (
    <>
      {videogamesToComapare.length > 0 && (
        <div className="row border border-dark p-3">
          <div className="col-12">
            <h3 className="text-center mb-5">Confronta Videogiochi</h3>
          </div>
          {videogamesToComapare.map((vg) => (
            <VideogameCompareComponent
              key={vg.id}
              videogame={vg}
              handleRemove={handleRemoveVideogame}
            />
          ))}
        </div>
      )}
      <div className="row row-cols-3">
        {videogames.map((videogame) => (
          <CardComponent
            key={videogame.id}
            videogame={videogame}
            handleAddVideogameToCompare={handleAddVideogameToCompare}
            disabled={videogamesToComapare.length === 2}
          />
        ))}
      </div>
    </>
  );
}
