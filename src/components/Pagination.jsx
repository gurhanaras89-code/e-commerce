import {
  getCurrentProductPage,
  getProductPageCount,
  getProductPageOffset,
} from "../utils/productPagination";

function Pagination({ total, limit, offset, onPageChange }) {
  const pageCount = getProductPageCount(total, limit);
  if (pageCount <= 1) return null;

  const currentPage = getCurrentProductPage(offset, limit);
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
        onClick={() => onPageChange(getProductPageOffset(currentPage - 1, limit))}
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
          onClick={() => onPageChange(getProductPageOffset(page, limit))}
        >
          {page}
        </button>
      ))}
      <button
        type="button"
        disabled={currentPage === pageCount}
        aria-label="Next page"
        onClick={() => onPageChange(getProductPageOffset(currentPage + 1, limit))}
      >
        Next
      </button>
      <button
        type="button"
        disabled={currentPage === pageCount}
        onClick={() => onPageChange(getProductPageOffset(pageCount, limit))}
      >
        Last
      </button>
    </nav>
  );
}

export default Pagination;
