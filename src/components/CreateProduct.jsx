import { useEffect, useState } from "react";
import axios from "axios";
import { TextField, Button, MenuItem } from "@mui/material";
import "../App.css";

const CreateProduct = (props) => {
  const product = props.product || {};

  const [name, setName] = useState(product.name || "");
  const [description, setDescription] = useState(product.description || "");
  const [image, setImage] = useState(product.image || "");
  const [quantity, setQuantity] = useState(product.quantity || 0);
  const [price, setPrice] = useState(product.price || 0);
  const [category, setCategory] = useState(product.category || "");
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    async function getCategories() {
      const result = await axios.get("http://localhost:8000/api/categories");
      const cats = result.data;
      setCategories(cats);
      if (cats.length > 0 && !product.category) setCategory(cats[0].id);
    }
    getCategories();
  }, [product.category]);

  const sendData = async (e) => {
    e.preventDefault();
    try {
      const payload = { name, description, quantity, price, category, image };
      if (product.id) {
        await axios.put(`http://localhost:8000/api/products/${product.id}`, payload,{withCredentials: true});
      } else {
        await axios.post("http://localhost:8000/api/products", payload, {withCredentials: true});
      }
      props.onEditSuccess?.();
    } catch (err) {
      console.log(err);
    }
  };

  const handleFileChange = async (event) => {
    const file = event.target.files[0];
    const formData = new FormData();
    formData.append("image_file", file);
    const result = await axios.post(
      "http://localhost:8000/api/products/upload-image",
      formData
    );
    setImage(result.data);
  };

  return (
    <div className="create-container">
      <div className="create-card fade-in">
        <h2>{product.id ? "Edit Product" : "Create New Product"}</h2>
        <p className="create-subtitle">Fill in the product details below</p>
        <form onSubmit={sendData} className="create-form">
          <TextField
            label="Product Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            fullWidth
            variant="outlined"
          />

          <TextField
            label="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            fullWidth
            multiline
            rows={3}
            variant="outlined"
          />

          <TextField
            label="Quantity"
            type="number"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            fullWidth
            variant="outlined"
          />

          <TextField
            label="Price"
            type="number"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            fullWidth
            variant="outlined"
          />

          <TextField
            select
            label="Category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            fullWidth
            variant="outlined"
          >
            {categories.map((c) => (
              <MenuItem key={c.id} value={c.id}>
                {c.name}
              </MenuItem>
            ))}
          </TextField>

          <input
            type="file"
            onChange={handleFileChange}
            className="file-input"
          />

          <Button type="submit" className="btn-primary">
            {product.id ? "Update Product" : "Save Product"}
          </Button>
        </form>
      </div>
    </div>
  );
};

export default CreateProduct;


