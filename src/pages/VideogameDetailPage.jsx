import { useParams } from "react-router-dom";

export default function VideogameDetailPage() {
  const { id } = useParams();
  return (
    <>
      <h1>Pagina dettaglio videogame {id}</h1>
    </>
  );
}
