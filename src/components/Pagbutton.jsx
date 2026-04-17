function Pagination({ page, setPage, maxPage }) {
  return (
    <div>
      <button
        onClick={() => setPage(prev => prev - 1)}
        disabled={page === 1}
      >
        Prev
      </button>

      <span> Page: {page} </span>

      <button
        onClick={() => setPage(prev => prev + 1)}
        disabled={page === maxPage}
      >
        Next
      </button>
    </div>
  )
}

export default Pagination