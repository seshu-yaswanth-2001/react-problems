import { useMemo, useCallback, memo } from "react";

const Pagination = memo((props) => {
  const { currentPage, setCurrentPage, totalPages } = props;

  const handlePrev = useCallback(() => {
    setCurrentPage((prev) => Math.max(1, prev - 1));
  }, [setCurrentPage]);

  const handleNext = useCallback(() => {
    setCurrentPage((prev) => Math.min(totalPages, prev + 1));
  }, [setCurrentPage, totalPages]);

  const handlePageClick = useCallback(
    (page) => {
      setCurrentPage(page);
    },
    [setCurrentPage]
  );

  // Window-based pagination: show max 7 page buttons at a time
  const pageButtons = useMemo(() => {
    if (totalPages <= 7) {
      // Show all pages if total is 7 or less
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }

    const buttons = [];
    const maxVisible = 7;
    let startPage = Math.max(1, currentPage - Math.floor(maxVisible / 2));
    let endPage = Math.min(totalPages, startPage + maxVisible - 1);

    // Adjust start if we're near the end
    if (endPage - startPage < maxVisible - 1) {
      startPage = Math.max(1, endPage - maxVisible + 1);
    }

    // Add first page and ellipsis if needed
    if (startPage > 1) {
      buttons.push(1);
      if (startPage > 2) {
        buttons.push("ellipsis-start");
      }
    }

    // Add visible pages
    for (let i = startPage; i <= endPage; i++) {
      buttons.push(i);
    }

    // Add last page and ellipsis if needed
    if (endPage < totalPages) {
      if (endPage < totalPages - 1) {
        buttons.push("ellipsis-end");
      }
      buttons.push(totalPages);
    }

    return buttons;
  }, [currentPage, totalPages]);

  return (
    <div className="pagination-container">
      <button disabled={currentPage === 1} onClick={handlePrev}>
        Prev
      </button>
      {pageButtons.map((page, index) => {
        if (page === "ellipsis-start" || page === "ellipsis-end") {
          return (
            <span key={`ellipsis-${index}`} className="pagination-ellipsis">
              ...
            </span>
          );
        }
        return (
          <button
            className={currentPage === page ? "active" : ""}
            key={page}
            onClick={() => handlePageClick(page)}
          >
            {page}
          </button>
        );
      })}
      <button
        disabled={currentPage === totalPages || totalPages === 0}
        onClick={handleNext}
      >
        Next
      </button>
    </div>
  );
});

Pagination.displayName = "Pagination";

export default Pagination;
