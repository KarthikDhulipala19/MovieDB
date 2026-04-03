import {useContext} from 'react'
import {useHistory} from 'react-router-dom'
import SearchContext from '../../context/searchContext'

import './index.css'

const Header = () => {
  const {searchInput, changeSearchInput} = useContext(SearchContext)
  const history = useHistory()

  const onClickPopular = () => {
    history.push('/popular')
  }

  const onClickTopRated = () => {
    history.push('/top-rated')
  }

  const onClickUpcoming = () => {
    history.push('/upcoming')
  }

  const handleSearch = () => {
    changeSearchInput(searchInput)
    history.push('/search')
  }

  return (
    <nav>
      <div className="navbar-container">
        <div className="navigation-content-container">
          <h1 className="movieDB-heading">movieDB</h1>
          <ul className="nav-list-container">
            <li className="nav-list-item">
              <button
                type="button"
                className="nav-btn"
                onClick={onClickPopular}
              >
                <h1> Popular</h1>
              </button>
            </li>
            <li className="nav-list-item">
              <button
                type="button"
                className="nav-btn"
                onClick={onClickTopRated}
              >
                <h1>Top Rated</h1>
              </button>
            </li>
            <li className="nav-list-item">
              <button
                type="button"
                className="nav-btn"
                onClick={onClickUpcoming}
              >
                <h1>Upcoming</h1>
              </button>
            </li>
          </ul>
        </div>
        <div className="movie-input-container">
          <input
            type="search"
            className="movie-search-container"
            id="movieInput"
            placeholder="Enter the movie name to search"
            onChange={event => changeSearchInput(event.target.value)}
            value={searchInput}
          />
          <button type="button" className="search-btn" onClick={handleSearch}>
            Search
          </button>
        </div>
      </div>
    </nav>
  )
}
export default Header
