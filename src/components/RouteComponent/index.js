import {useState, useEffect, useContext} from 'react'
import {useLocation} from 'react-router-dom'
import Loader from 'react-loader-spinner'
import 'react-loader-spinner/dist/loader/css/react-spinner-loader.css'

import SearchContext from '../../context/searchContext'
import MovieCard from '../MovieCard'
import Pagination from '../Pagination'

import './index.css'

const RouteComponent = () => {
  const API_KEY = '7ebb1f49a46cb1d1211d40ff1c85baaf'
  const {currentPage, changePage} = useContext(SearchContext)
  const {searchInput, changeSearchInput} = useContext(SearchContext)

  const [isLoading, setIsLoading] = useState(true)
  const [movieContent, setMovieContent] = useState({
    results: [],
    totalPages: 0,
    totalResults: 0,
  })

  const getPopularMoviesURL = `https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}&language=en-US&page=${currentPage}`

  const topRatedMoviesURL = `https://api.themoviedb.org/3/movie/top_rated?api_key=${API_KEY}&language=en-US&page=${currentPage}`

  const upcomingMoviesURL = `https://api.themoviedb.org/3/movie/upcoming?api_key=${API_KEY}&language=en-US&page=${currentPage}`

  const searchMoviesURL = `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&language=en-US&query=${searchInput}&page=${currentPage}`

  const location = useLocation()

  const getUpdatedData = responseData => ({
    totalPages: responseData.total_pages,
    totalResults: responseData.total_results,
    results: responseData.results.map(eachItem => ({
      id: eachItem.id,
      title: eachItem.title,
      posterPath: eachItem.poster_path,
      voteAverage: eachItem.vote_average,
    })),
  })

  const getRouteType = () => {
    const path = location.pathname

    if (path === '/' || path === '/popular') return 'popular'
    if (path === '/top-rated') return 'top-rated'
    if (path === '/upcoming') return 'upcoming'
    if (path === '/search') return 'search'

    return 'popular'
  }

  const getApiUrl = () => {
    const route = getRouteType()

    switch (route) {
      case 'popular':
        return getPopularMoviesURL

      case 'top-rated':
        return topRatedMoviesURL

      case 'upcoming':
        return upcomingMoviesURL
      case 'search':
        return searchMoviesURL

      default:
        return getPopularMoviesURL
    }
  }

  const getMovieDataAPICall = async () => {
    try {
      const url = getApiUrl()
      const options = {
        method: 'GET',
      }

      setIsLoading(true)

      const response = await fetch(url, options)
      const data = await response.json()

      const updatedData = getUpdatedData(data)
      setMovieContent(updatedData)
    } catch (error) {
      console.log(error)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    getMovieDataAPICall()
    // eslint-disable-next-line
  }, [currentPage, searchInput, location.pathname])

  useEffect(() => {
    changePage(1)
    changeSearchInput('')
    // eslint-disable-next-line
  }, [location.pathname])

  const renderLoaderView = () => (
    <div className="loading-container">
      <Loader type="Triangle" color="gold" height="50" width="50" />
    </div>
  )

  if (isLoading) {
    return renderLoaderView()
  }

  return (
    <>
      <div className="popular-page-container">
        <ul className="popular-content-container">
          {movieContent.results.map(eachItem => (
            <MovieCard key={eachItem.id} movieCard={eachItem} />
          ))}
        </ul>
      </div>

      <Pagination />
    </>
  )
}

export default RouteComponent
