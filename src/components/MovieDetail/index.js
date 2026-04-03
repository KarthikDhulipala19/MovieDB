import {useState, useEffect} from 'react'
import {useParams} from 'react-router-dom'
import Loader from 'react-loader-spinner'
import 'react-loader-spinner/dist/loader/css/react-spinner-loader.css'
import './index.css'

const MovieDetail = () => {
  const {id} = useParams()

  const [movieDetails, setMovieDetails] = useState({})
  const [castDetails, setCastDetails] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  console.log(castDetails)

  const API_KEY = '7ebb1f49a46cb1d1211d40ff1c85baaf'

  const getUpdatedDetails = item => ({
    id: item.id,
    imdbId: item.imdb_id,
    title: item.title,
    adult: item.adult,
    backdropPath: item.backdrop_path,
    budget: item.budget,
    genres: item.genres || [],
    homepage: item.homepage,
    overview: item.overview,
    popularity: item.popularity,
    releaseDate: item.release_date,
    runtime: item.runtime,
    status: item.status,
    tagLine: item.tagline,
    voteAverage: item.vote_average,
    voteCount: item.vote_count,
  })

  const fetchData = async () => {
    try {
      setIsLoading(true)

      const movieUrl = `https://api.themoviedb.org/3/movie/${id}?api_key=${API_KEY}&language=en-US`
      const castUrl = `https://api.themoviedb.org/3/movie/${id}/credits?api_key=${API_KEY}&language=en-US`
      const options = {
        method: 'GET',
      }

      const [movieRes, castRes] = await Promise.all([
        fetch(movieUrl, options),
        fetch(castUrl, options),
      ])

      const movieData = await movieRes.json()
      const castData = await castRes.json()

      setMovieDetails(getUpdatedDetails(movieData))
      setCastDetails(castData.cast || [])

      setIsLoading(false)
    } catch (error) {
      console.error(error)
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchData()
    // eslint-disable-next-line
  }, id)

  const renderLoaderView = () => (
    <div className="loading-container">
      <Loader type="Triangle" color="gold" height="50" width="50" />
    </div>
  )

  if (isLoading) {
    return renderLoaderView()
  }

  const {
    title,
    backdropPath,
    voteAverage,
    runtime,
    releaseDate,
    genres,
    overview,
  } = movieDetails

  return (
    <div className="movie-details-view-container">
      <div className="movie-details-content">
        <img
          src={`https://image.tmdb.org/t/p/w500${backdropPath}`}
          alt={title}
          className="movie-img"
        />

        <div className="movie-details">
          <h1 className="movie-heading">{title}</h1>

          <p className="ratings">Ratings : {voteAverage}</p>

          <p className="runtime">Runtime: {runtime} minutes</p>

          <p className="release-date">Release Date : {releaseDate}</p>

          <p className="overview">{overview}</p>

          <p className="genres-item">
            Genres :
            <span className="genres-span">
              {' '}
              {genres.map(item => item.name).join(', ')}
            </span>
          </p>
        </div>
      </div>
      <br />
      <h1 className="cast-head">Cast members</h1>

      <ul className="cast-details-container">
        {castDetails.map(eachItem => (
          <li key={eachItem.id} className="cast-members">
            <img
              src={`https://image.tmdb.org/t/p/w500${eachItem.profile_path}`}
              alt={eachItem.original_name}
              className="actor-photo"
            />
            <p className="actor-name">
              Original Name: {eachItem.original_name}
            </p>
            <p className="character-name">Character : {eachItem.character}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default MovieDetail
