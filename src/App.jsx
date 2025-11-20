import { useEffect, useMemo, useState } from "react";
import "./styles.css";

import Header from "./components/Header.jsx";
import SearchBar from "./components/SearchBar.jsx";
import ProductTable from "./components/ProductTable.jsx";
import ProductGrid from "./components/ProductGrid.jsx";
import ProductForm from "./components/ProductForm.jsx";
import Pagination from "./components/Pagination.jsx";
import useDebounce from "./hooks/useDebounce.js";

import productsData from "./data/products.json";

export default function App() {
  const [products, setProducts] = useState(productsData);
  const [view, setView] = useState("list");
  const [search, setSearch] = useState("");
  const [editingProduct, setEditingProduct] = useState(null);

  const debouncedSearch = useDebounce(search, 500);

  //  Filter products
  const filteredProducts = useMemo(() => {
    return products.filter((p) =>
      p.name.toLowerCase().includes(debouncedSearch.toLowerCase())
    );
  }, [debouncedSearch, products]);

  //  Pagination
  const itemsPerPage = 6;
  const [page, setPage] = useState(1);

  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);

  const paginatedProducts = filteredProducts.slice(
    (page - 1) * itemsPerPage,
    page * itemsPerPage
  );

  //  Save (Add/Edit)
  const saveProduct = (form) => {
    if (form.id) {
      setProducts(products.map((p) => (p.id === form.id ? form : p)));
    } else {
      form.id = Date.now();
      setProducts([form, ...products]);
    }
    setEditingProduct(null);
  };

  return (
    <div style={{ padding: 20, maxWidth: 1000, margin: "auto" }}>
      <Header view={view} setView={setView} />

      <ProductForm saveProduct={saveProduct} editingProduct={editingProduct} />

      <SearchBar search={search} setSearch={setSearch} />

      {view === "list" ? (
        <ProductTable products={paginatedProducts} onEdit={setEditingProduct} />
      ) : (
        <ProductGrid products={paginatedProducts} onEdit={setEditingProduct} />
      )}

      <Pagination currentPage={page} totalPages={totalPages} setPage={setPage} />
    </div>
  );
}
