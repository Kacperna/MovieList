import Nawigacja from "../komponenty/Nawigacja";
import KartaFilmu from "../komponenty/KartaFilmu";
import { Link } from "react-router-dom";

function Biblioteka() {
  const biblioteka = JSON.parse(localStorage.getItem("biblioteka")) || [];

  return (
    <div>
      <Nawigacja />
      <main>
        <h1>Moja biblioteka</h1>
        {biblioteka.length === 0 ? (
          <p>Twoja biblioteka jest pusta.</p>
        ) : (
          <div className="lista-filmow">
            {biblioteka.map((film) => (
            <Link key={film.id} to={`/film/${film.id}`}>
              <KartaFilmu
                tytul={film.title}
                rok={film.release_date}
                plakat={film.poster_path}
                ocena={film.vote_average}
              />
            </Link>
          ))}
          </div>
        )}
      </main>
    </div>
  );
}

export default Biblioteka;