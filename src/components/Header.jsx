export default function Header({ view, setView }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 20 }}>
      <h2>Product Dashboard</h2>
      <div>
        <button onClick={() => setView("list")} style={{ marginRight: 10 }}>
          List View
        </button>
        <button onClick={() => setView("grid")}>
          Card View
        </button>
      </div>
    </div>
  );
}
