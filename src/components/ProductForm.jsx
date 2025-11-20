import { useEffect, useState } from "react";

export default function ProductForm({ saveProduct, editingProduct }) {
  const initialState = {
    id: "",
    name: "",
    price: "",
    category: "",
    stock: "",
    description: ""
  };

  const [form, setForm] = useState(initialState);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (editingProduct) {
      setForm(editingProduct);
    }
  }, [editingProduct]);

  const validate = () => {
    const errorObj = {};
    if (!form.name.trim()) errorObj.name = "Name is required";
    if (!form.price || isNaN(form.price)) errorObj.price = "Valid price required";
    if (!form.category.trim()) errorObj.category = "Category is required";

    setErrors(errorObj);
    return Object.keys(errorObj).length === 0;
  };

  const submitForm = (e) => {
    e.preventDefault();
    if (!validate()) return;

    saveProduct(form);
    setForm(initialState);
  };

  return (
    <form onSubmit={submitForm} style={{ marginBottom: 20 }}>
      <h3>{form.id ? "Edit Product" : "Add Product"}</h3>

      <input
        placeholder="Name"
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
      />
      {errors.name && <p style={{ color: "red" }}>{errors.name}</p>}

      <input
        placeholder="Price"
        value={form.price}
        onChange={(e) => setForm({ ...form, price: e.target.value })}
      />
      {errors.price && <p style={{ color: "red" }}>{errors.price}</p>}

      <input
        placeholder="Category"
        value={form.category}
        onChange={(e) => setForm({ ...form, category: e.target.value })}
      />
      {errors.category && <p style={{ color: "red" }}>{errors.category}</p>}

      <input
        placeholder="Stock"
        value={form.stock}
        onChange={(e) => setForm({ ...form, stock: e.target.value })}
      />

      <textarea
        placeholder="Description"
        value={form.description}
        onChange={(e) => setForm({ ...form, description: e.target.value })}
      />

      <button type="submit">
        {form.id ? "Update" : "Add"}
      </button>
    </form>
  );
}
