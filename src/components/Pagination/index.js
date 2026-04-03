import {useContext} from 'react'
import {BsArrowLeftCircleFill, BsArrowRightCircleFill} from 'react-icons/bs'
import SearchContext from '../../context/searchContext'
import './index.css'

const Pagination = () => {
  const {currentPage, changePage} = useContext(SearchContext)

  const onClickLeft = () => {
    if (currentPage > 1) {
      changePage(currentPage - 1)
    }
  }

  const onClickRight = () => {
    if (currentPage < 500) {
      changePage(currentPage + 1)
    }
  }

  return (
    <footer className="pagination-container">
      <button
        type="button"
        className="arrow-button"
        onClick={onClickLeft}
        disabled={currentPage === 1}
      >
        <BsArrowLeftCircleFill />
      </button>

      <div className="page-number-container">
        <p className="page-number">Page {currentPage}</p>
      </div>

      <button
        type="button"
        className="arrow-button"
        onClick={onClickRight}
        disabled={currentPage === 500}
      >
        <BsArrowRightCircleFill />
      </button>
    </footer>
  )
}

export default Pagination
