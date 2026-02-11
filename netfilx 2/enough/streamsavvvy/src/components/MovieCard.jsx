import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { getImageUrl } from '../utils/api';
import { useWatchlist } from '../context/WatchlistContext';

const MovieCard = ({ movie, variant = 'poster' }) => {
  const { add, remove, isInWatchlist } = useWatchlist();
  const inWatchlist = isInWatchlist(movie.id);

  // Check if this is a custom movie with video URL
  const isCustomMovie = movie.video_url;

  const title = movie.title || movie.name;
  const releaseYear =
    movie.release_date?.slice(0, 4) || movie.first_air_date?.slice(0, 4) || 'Unknown';

  const normalizedMovie = {
    id: movie.id,
    title,
    name: movie.name,
    poster_path: movie.poster_path,
    backdrop_path: movie.backdrop_path,
    vote_average: movie.vote_average,
    release_date: movie.release_date,
    first_air_date: movie.first_air_date,
    media_type: movie.media_type || 'movie',
  };

  const handleWatchlist = () => {
    if (inWatchlist) {
      remove(movie.id);
    } else {
      add(normalizedMovie);
    }
  };

  const poster = movie.poster_path
    ? movie.poster_path.startsWith('http')
      ? movie.poster_path
      : getImageUrl(
        variant === 'backdrop' ? movie.backdrop_path : movie.poster_path,
        variant === 'backdrop' ? 'w780' : 'w500'
      )
    : 'https://via.placeholder.com/500x750?text=No+Image';

  const handleMovieClick = (e) => {
    // Custom movies will navigate to their details page via Link
  };

  return (
    <motion.article
      className={`movie-card movie-card--${variant}`}
      whileHover={{ scale: 1.05, y: -8 }}
      transition={{ type: 'spring', stiffness: 260, damping: 20 }}
    >
      <div className="movie-card__media">
        <Link to={isCustomMovie ? `/custom-movie/${movie.id}` : `/movie/${movie.id}`}>
          {poster ? (
            <img
              src={poster}
              alt={`${movie.title} poster`}
              loading="lazy"
              className="movie-card__image"
            />
          ) : (
            <div className="movie-card__placeholder">No image</div>
          )}
          {isCustomMovie && (
            <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-50 opacity-0 hover:opacity-100 transition-opacity">
              <div className="text-white text-4xl">▶️</div>
            </div>
          )}
        </Link>
        <motion.button
          className={`movie-card__watchlist ${inWatchlist ? 'movie-card__watchlist--active' : ''
            }`}
          onClick={handleWatchlist}
          whileTap={{ scale: 0.92 }}
        >
          {inWatchlist ? 'Remove from Watchlist' : 'Add to Watchlist'}
        </motion.button>
      </div>

      <div className="movie-card__info">
        <Link
          to={isCustomMovie ? `/custom-movie/${movie.id}` : `/${normalizedMovie.media_type === 'tv' ? 'tv' : 'movie'}/${movie.id}`}
          className="movie-card__title"
        >
          {title}
        </Link>
        <div className="movie-card__meta">
          <span className="movie-card__rating">
            ⭐ {movie.vote_average ? movie.vote_average.toFixed(1) : 'N/A'}
          </span>
          <span>{releaseYear}</span>
          {isCustomMovie && <span className="movie-card__badge">Custom</span>}
        </div>
      </div>

    </motion.article>
  );
};

export default MovieCard;


