export default function Pagination({ currentPage, totalPages, setPage }) {
  return (
    <div style={{ marginTop: 20 }}>
      <button disabled={currentPage === 1} onClick={() => setPage(currentPage - 1)}>
        Prev
      </button>

      {Array.from({ length: totalPages }, (_, i) => (
        <button
          key={i}
          onClick={() => setPage(i + 1)}
          style={{ marginLeft: 5 }}
        >
          {i + 1}
        </button>
      ))}

      <button disabled={currentPage === totalPages} onClick={() => setPage(currentPage + 1)}>
        Next
      </button>
    </div>
  );
}
