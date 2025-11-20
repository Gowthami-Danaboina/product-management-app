export default function SearchBar({ search, setSearch }) {
  return (
    <input
      type="text"
      placeholder="Search product name..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      style={{ padding: 10, width: "100%", marginBottom: 20 }}
    />
  );
}
