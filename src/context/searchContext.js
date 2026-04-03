import React from 'react'

const SearchContext = React.createContext({
  searchInput: '',
  changeSearchInput: () => {},
  currentPage: 1,
  changePage: () => {},
})

export default SearchContext
