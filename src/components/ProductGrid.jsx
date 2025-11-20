export default function ProductGrid({ products, onEdit }) {
  return (
    <div style={{
      display: "grid",
      gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
      gap: "20px"
    }}>
      {products.map((p) => (
        <div key={p.id} style={{ border: "1px solid #ccc", padding: 15, borderRadius: 10 }}>
          <h3>{p.name}</h3>
          <p><b>Price:</b> ₹{p.price}</p>
          <p><b>Category:</b> {p.category}</p>
          <p><b>Stock:</b> {p.stock}</p>
          <p><b>Description:</b> {p.description}</p>

          <button onClick={() => onEdit(p)}>Edit</button>
        </div>
      ))}
    </div>
  );
}
