import KartaFilmu from "../komponenty/KartaFilmu";
import Nawigacja from "../komponenty/Nawigacja";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function StronaGlowna() {
  const [szukanyFilm, setSzukanyFilm] = useState("");
  const [wyniki, setWyniki] = useState([]);


useEffect(() => {
  async function pobierzFilmy() {
    if (szukanyFilm === "") {
      setWyniki([]);
      return;
    }

    const odpowiedz = await fetch(
      `https://api.themoviedb.org/3/search/movie?api_key=f9a55302b46d70d1e2d34a892e59c5e5&query=${encodeURIComponent(szukanyFilm)}&language=pl-PL`
    );

    const dane = await odpowiedz.json();

    setWyniki(dane.results);
  }

  pobierzFilmy();
}, [szukanyFilm]);


  return (
    <div>
      <Nawigacja />

      <main>
        <section className="powitanie">
          <h1>Znajdź swój następny film.</h1>
          <p>Wyszukaj film, sprawdź jego szczegóły i odkryj coś nowego.</p>

          <input
            type="text"
            placeholder="Wpisz tytuł filmu..."
            value={szukanyFilm}
            onChange={(e) => setSzukanyFilm(e.target.value)}
          />
        </section>

        {szukanyFilm !== "" && (
          <section className="sekcja-filmow">
            <h2>Wyniki wyszukiwania</h2>
            {wyniki.length === 0 ? (
              <p>Nie znaleziono filmów.</p>
            ) : (
              <div className="lista-filmow">
                {wyniki.map((film) => (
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
          </section>
        )}
      </main>

      <footer>MovieList - Autor Kacper Narodowiec</footer>
    </div>
  );
}

export default StronaGlowna;