function Pagination({ total, limit, offset, onPageChange }) {
  const pageCount = Math.ceil(total / limit);
  if (pageCount <= 1) return null;

  const currentPage = Math.floor(offset / limit) + 1;
  const firstPage = Math.max(1, Math.min(currentPage - 2, pageCount - 4));
  const lastPage = Math.min(pageCount, firstPage + 4);
  const pages = Array.from({ length: lastPage - firstPage + 1 }, (_, index) => firstPage + index);

  return (
    <nav className="pagination" aria-label="Product pages">
      <button type="button" disabled={currentPage === 1} onClick={() => onPageChange(0)}>
        First
      </button>
      <button
        type="button"
        disabled={currentPage === 1}
        aria-label="Previous page"
        onClick={() => onPageChange((currentPage - 2) * limit)}
      >
        Previous
      </button>
      {pages.map((page) => (
        <button
          type="button"
          key={page}
          className={page === currentPage ? "current" : ""}
          aria-current={page === currentPage ? "page" : undefined}
          aria-label={`Page ${page}`}
          onClick={() => onPageChange((page - 1) * limit)}
        >
          {page}
        </button>
      ))}
      <button
        type="button"
        disabled={currentPage === pageCount}
        aria-label="Next page"
        onClick={() => onPageChange(currentPage * limit)}
      >
        Next
      </button>
      <button
        type="button"
        disabled={currentPage === pageCount}
        onClick={() => onPageChange((pageCount - 1) * limit)}
      >
        Last
      </button>
    </nav>
  );
}

export default Pagination;
