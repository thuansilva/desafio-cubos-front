import React from "react";
import "./styles.css"; // Importando o arquivo CSS
import Header from "../../componentes/header";

// --- Ícones SVG ---

const LogoIcon = () => (
  <svg
    width="32"
    height="32"
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <rect width="32" height="32" rx="8" fill="white" />
    <rect x="6" y="6" width="20" height="20" rx="4" fill="#A855F7" />
  </svg>
);

const FilterIcon = () => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M10 18H14V16H10V18ZM3 6V8H21V6H3ZM6 13H18V11H6V13Z" fill="white" />
  </svg>
);

// --- Dados Mockados (Simulação de dados de filmes) ---

const mockMovies = [
  {
    id: 1,
    title: "Bumblebee",
    rating: 67,
    imageUrl: "https://placehold.co/200x300/1a1a1a/ffffff?text=Bumblebee",
  },
  {
    id: 2,
    title: "Capitã Marvel",
    rating: 75,
    imageUrl: "https://placehold.co/200x300/1a1a1a/ffffff?text=Capitã+Marvel",
  },
  {
    id: 3,
    title: "Alita: Anjo de Combate",
    rating: 82,
    imageUrl: "https://placehold.co/200x300/1a1a1a/ffffff?text=Alita",
  },
  {
    id: 4,
    title: "Como Treinar o seu Dragão 3",
    rating: 88,
    imageUrl: "https://placehold.co/200x300/1a1a1a/ffffff?text=Dragão+3",
  },
  {
    id: 5,
    title: "Aquaman",
    rating: 70,
    imageUrl: "https://placehold.co/200x300/1a1a1a/ffffff?text=Aquaman",
  },
  {
    id: 6,
    title: "O Menino que Queria Ser Rei",
    rating: 65,
    imageUrl: "https://placehold.co/200x300/1a1a1a/ffffff?text=O+Menino",
  },
  {
    id: 7,
    title: "Megarromântico",
    rating: 58,
    imageUrl: "https://placehold.co/200x300/1a1a1a/ffffff?text=Megarromântico",
  },
  {
    id: 8,
    title: "Uma Nova Chance",
    rating: 62,
    imageUrl: "https://placehold.co/200x300/1a1a1a/ffffff?text=Uma+Nova+Chance",
  },
  {
    id: 9,
    title: "Homem-Aranha no Aranhaverso",
    rating: 97,
    imageUrl: "https://placehold.co/200x300/1a1a1a/ffffff?text=Aranhaverso",
  },
  {
    id: 10,
    title: "Máquinas Mortais",
    rating: 55,
    imageUrl:
      "https://placehold.co/200x300/1a1a1a/ffffff?text=Máquinas+Mortais",
  },
];

const RatingCircle = ({ rating }) => {
  const size = 60;
  const strokeWidth = 5;
  const center = size / 2;
  const radius = center - strokeWidth;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (rating / 100) * circumference;

  return (
    <div className="movie-rating-circle">
      <svg className="rating-svg" width={size} height={size}>
        <circle
          className="rating-circle-bg"
          cx={center}
          cy={center}
          r={radius}
          strokeWidth={strokeWidth}
        />
        <circle
          className="rating-circle-progress"
          cx={center}
          cy={center}
          r={radius}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
        />
        <text x="50%" y="50%" className="movie-rating-text">
          {rating}%
        </text>
      </svg>
    </div>
  );
};

const MovieCard = ({ movie }) => (
  <div className="movie-card">
    <img
      src={movie.imageUrl}
      alt={`Pôster do filme ${movie.title}`}
      className="movie-poster"
      onError={(e) => {
        e.target.onerror = null;
        e.target.src = "https://placehold.co/200x300/1a1a1a/ff0000?text=Erro!";
      }}
    />
    <RatingCircle rating={movie.rating} />
    <div className="movie-info">
      <h3 className="movie-title">{movie.title.toUpperCase()}</h3>
    </div>
  </div>
);

const Pagination = () => (
  <nav className="pagination">
    <button className="pagination-arrow" disabled>
      &lt;
    </button>
    <button className="pagination-number active">1</button>
    <button className="pagination-number">2</button>
    <button className="pagination-number">3</button>
    <button className="pagination-number">4</button>
    <button className="pagination-number">5</button>
    <button className="pagination-arrow">&gt;</button>
  </nav>
);

// --- Componente Principal da Página ---

export default function MovieList() {
  return (
    <div
      className="movie-list-page"
      style={{ backgroundImage: "url('/background.png')" }}
    >
      <Header />

      <main className="container ">
        <div className="filter-bar">
          <input
            type="text"
            placeholder="Pesquisar por filme"
            className="search-input"
          />
          <div className="filter-buttons">
            <button className="filter-button">
              <FilterIcon />
              Filtros
            </button>
            <button className="add-movie-button">Adicionar Filme</button>
          </div>
        </div>
        <div className="main-movies">
          <div className="movie-grid">
            {mockMovies.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        </div>
      </main>
      <Pagination />
      <footer className="footer">
        <div className="container footer-content">
          2025 © Todos os direitos reservados a{" "}
          <span className="footer-highlight">Cubos Movies</span>
        </div>
      </footer>
      {/* <Footer /> */}
    </div>
  );
}
