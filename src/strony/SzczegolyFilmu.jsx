import { useEffect, useState } from "react";
import Nawigacja from "../komponenty/Nawigacja";
import { useParams } from "react-router-dom";

function SzczegolyFilmu() {
const { id } = useParams();
const [film, setFilm] = useState(null);
const [czyJestWBibliotece, setCzyJestWBibliotece] = useState(false);

useEffect(() => {
  async function pobierzFilm() {
    const odpowiedz = await fetch(
      `https://api.themoviedb.org/3/movie/${id}?api_key=f9a55302b46d70d1e2d34a892e59c5e5&language=pl-PL`
    );
    const dane = await odpowiedz.json();
    const biblioteka = JSON.parse(localStorage.getItem("biblioteka")) || [];
    const istnieje = biblioteka.some(
      (pozycja) => pozycja.id === dane.id
    );

    setCzyJestWBibliotece(istnieje);
    setFilm(dane);
  }

  pobierzFilm();
}, [id]);

function dodajDoBiblioteki() {
  const biblioteka = JSON.parse(localStorage.getItem("biblioteka")) || [];

  const istnieje = biblioteka.find(
    (pozycja) => pozycja.id === film.id
  );

  if (istnieje) {
    alert("Ten film jest już w bibliotece!");
    return;
  }

  biblioteka.push(film);

  localStorage.setItem("biblioteka", JSON.stringify(biblioteka));

  setCzyJestWBibliotece(true);

  alert("Dodano film do biblioteki!");
}

function usunZBiblioteki() {
  const biblioteka = JSON.parse(localStorage.getItem("biblioteka")) || [];

  const nowaBiblioteka = biblioteka.filter(
    (pozycja) => pozycja.id !== film.id
  );

  localStorage.setItem("biblioteka", JSON.stringify(nowaBiblioteka));

  setCzyJestWBibliotece(false);

  alert("Usunięto film z biblioteki!");
}

  return (
    <div>
      <Nawigacja />
      {film === null ? (
        <p>Ładowanie filmu...</p>
      ) : (
        <main className="szczegoly-filmu">
          <div className="informacje-filmu">
            <img
              src={`https://image.tmdb.org/t/p/w500${film.poster_path}`}

            />
            <div>
              <h1>{film.title}</h1>
              <p>Data premiery: {film.release_date}</p>
              <p>Ocena: ★ {film.vote_average.toFixed(1)}</p>
              <p>Gatunki: {film.genres.map((gatunek) => gatunek.name).join(", ")}</p>
            </div>
          </div>

          <div className="opis-filmu">
            <h2>Opis filmu</h2>
            <p>{film.overview}</p>
          </div>

          {czyJestWBibliotece ? (
            <button onClick={usunZBiblioteki}>
              Usuń z biblioteki
            </button>
          ) : (
            <button onClick={dodajDoBiblioteki}>
              Dodaj do biblioteki
            </button>
          )}
        </main>
      )}
    </div>
  );
}

export default SzczegolyFilmu;