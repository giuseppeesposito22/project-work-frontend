import axios from "axios";
import { useEffect, useState } from "react";
import CardComponent from "../components/CardComponent";

export default function VideogamesPage() {
  const [videogames, setVideogames] = useState([]);

  const fetchVideogames = () => {
    axios.get("http://localhost:8080/api/videogames").then((res) => {
      console.log(res.data);
      setVideogames(res.data);
    });
  };

  useEffect(() => fetchVideogames(), []);

  return (
    <>
      <div className="row row-cols-3">
        {videogames.map((videogame) => (
          <CardComponent key={videogame.id} videogame={videogame} />
        ))}
      </div>
    </>
  );
}
