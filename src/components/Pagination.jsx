export default function Pagination ({currentPage, setCurrentPage, totalPage}) {
    return(
        <div>
        <button
         onClick={() => setCurrentPage((p)=> p - 1)}
         disabled ={ currentPage === 1 }
        >
          Prev
        </button>
        <span>Page { currentPage }</span>
        <button
         onClick={() => setCurrentPage((p)=> p + 1)}
         disabled = { currentPage === totalPage}
        >
          Next
        </button>
      </div>
    )
}