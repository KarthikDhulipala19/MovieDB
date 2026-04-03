import {useHistory} from 'react-router-dom'
import './index.css'

const MovieCard = props => {
  const {movieCard} = props
  const {id, title, posterPath, voteAverage} = movieCard

  const history = useHistory()

  const handleMovieClick = () => {
    history.push(`/movie/${id}`)
  }

  return (
    <li className="movie-card-container">
      <img
        src={`https://image.tmdb.org/t/p/w500${posterPath}`}
        alt={title}
        className="movie-poster"
      />
      <div className="title-container">
        <h1 className="title">{title}</h1>
        <p className="rating">{voteAverage}</p>
      </div>
      <div>
        <button
          type="button"
          className="view-details-btn"
          onClick={handleMovieClick}
        >
          View Details
        </button>
      </div>
    </li>
  )
}

export default MovieCard
