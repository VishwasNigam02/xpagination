function Pagination({ page, totalPages, onPageChange }) {
  // Keeps the page between 1 and the last page, so clicking Previous on the
  // first page or Next on the last page does nothing
  const goTo = (newPage) =>
    onPageChange(Math.min(Math.max(newPage, 1), totalPages));

  return (
    <nav className="pagination" aria-label="Pagination">
      <button type="button" onClick={() => goTo(page - 1)}>
        Previous
      </button>
      <span className="page-number" aria-live="polite">
        {page}
      </span>
      <button type="button" onClick={() => goTo(page + 1)}>
        Next
      </button>
    </nav>
  );
}

export default Pagination;
