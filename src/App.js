import {useState, useEffect} from 'react'
import {Switch, Route, useLocation} from 'react-router-dom'

import Header from './components/Header'
import RouteComponent from './components/RouteComponent'
import MovieDetail from './components/MovieDetail'

import SearchContext from './context/searchContext'
import './App.css'

const App = () => {
  const [currentPage, setCurrentPage] = useState(1)
  const [searchInput, changeSearchInputValue] = useState('')

  const location = useLocation()

  const changeSearchInput = value => changeSearchInputValue(value)

  const changePage = page => {
    setCurrentPage(page)
  }

  useEffect(() => {
    setCurrentPage(1)
  }, [location.pathname])

  return (
    <SearchContext.Provider
      value={{
        currentPage,
        changePage,
        searchInput,
        changeSearchInput,
      }}
    >
      <Header />
      <Switch>
        <Route exact path="/" component={RouteComponent} />
        <Route exact path="/popular" component={RouteComponent} />
        <Route exact path="/top-rated" component={RouteComponent} />
        <Route exact path="/upcoming" component={RouteComponent} />
        <Route exact path="/movie/:id" component={MovieDetail} />
        <Route exact path="/search" component={RouteComponent} />
      </Switch>
    </SearchContext.Provider>
  )
}

export default App
