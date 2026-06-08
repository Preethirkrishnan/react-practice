const Pagination = ({ page, totalPages, onPageChange }) => {
  console.log(totalPages, "Total Pages");

  return (
    <>
      {[...Array(totalPages)].map((_, index) => (
          <button
            key={index}
            disabled={page === index + 1}
            onClick={() => onPageChange(index + 1)}
          >
            {index + 1}
          </button>
        )
      )}
    </>
  );
};

export default Pagination;
