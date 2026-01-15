import React, { useState, useEffect, useContext } from "react";
import axios from "axios";
import CreateProduct from "./CreateProduct";
import FavoritesBar from "./FavoritesBar";
import Modal from "@mui/material/Modal";
import Box from "@mui/material/Box";
import Pagination from "@mui/material/Pagination";
import Button from "@mui/material/Button";
import { authContext } from "../AuthContext"; 
import ProductItem from "./Productitem";
import "../App.css";

function Products({ searchQuery }) {
  const { user } = useContext(authContext);
  const [products, setProducts] = useState([]);
  const [editedProduct, setEditedProduct] = useState(null);
  const [refetchData, setRefetchData] = useState(false);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [page, setPage] = useState(1);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [layout, setLayout] = useState("grid");
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem("cart");
    return savedCart ? JSON.parse(savedCart) : [];
  });
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [shippingInfo, setShippingInfo] = useState({ name: "", address: "", phone: "" });


  const [favoritesOpen, setFavoritesOpen] = useState(false);


  useEffect(() => {
    async function getProducts() {
      let url = `http://localhost:8000/api/products?page=${page}`;
      if (selectedCategory) url += `&category=${selectedCategory}`;
      if(searchQuery) url+=`&search=${searchQuery}`
      const res = await axios.get(url, { withCredentials: true });
      setProducts(res.data);
    }
    getProducts();
  }, [page, selectedCategory, refetchData, searchQuery]);


  useEffect(() => {
    async function getCategories() {
      const res = await axios.get("http://localhost:8000/api/categories");
      setCategories(res.data);
    }
    getCategories();
  }, []);


  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  const toggleFavorite = async (productId) => {
    try {
      await axios.post(`http://localhost:8000/api/favorites/${productId}`, {}, { withCredentials: true });
      setRefetchData(!refetchData);
    } catch {
      await axios.delete(`http://localhost:8000/api/favorites/${productId}`, { withCredentials: true });
      setRefetchData(!refetchData);
    }
  };

  const handleEditClick = (product) => setEditedProduct(product);
  const handleDelete = async (id) => {
    await axios.delete(`http://localhost:8000/api/products/${id}`);
    setProducts(products.filter((p) => p.id !== id));
  };
  const handlePageChange = (e, value) => setPage(value);
  const handleCategoryClick = (id) => {
    setSelectedCategory(id);
    setIsSidebarOpen(false);
  };

  const handleAddToCart = (product) => {
    const exists = cart.find(p => p.id === product.id && p.selectedSize === product.selectedSize);
    if (exists) {
      setCart(prev =>
        prev.map(p =>
          p.id === product.id && p.selectedSize === product.selectedSize
            ? { ...p, quantity: (p.quantity || 1) + 1 }
            : p
        )
      );
    } else {
      setCart(prev => [...prev, { ...product, quantity: 1 }]);
    }
  };

  const changeQuantity = (item, delta) => {
    setCart(prev =>
      prev.map(p =>
        p.id === item.id && p.selectedSize === item.selectedSize
          ? { ...p, quantity: Math.max(1, (p.quantity || 1) + delta) }
          : p
      )
    );
  };

  const removeFromCart = (item) => {
    setCart(prev => prev.filter(p => !(p.id === item.id && p.selectedSize === item.selectedSize)));
  };

  const totalPrice = cart.reduce((sum, item) => sum + item.price * (item.quantity || 1), 0);

  const handleConfirmCheckout = () => {
    console.log("Order confirmed!", { cart, shippingInfo });
    alert("Order placed successfully!");
    setCart([]);
    localStorage.removeItem("cart");
    setCheckoutOpen(false);
    setIsCartOpen(false);
  };

  const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes((searchQuery || "").toLowerCase())
  );

  return (
    <div className="products-page">
      <h1 className="page-title">Product List</h1>


      <div className="products-controls">
        <Button variant="outlined" onClick={() => setIsSidebarOpen(!isSidebarOpen)}>☰ Categories</Button>
        <Button variant="contained" onClick={() => setLayout(layout === "grid" ? "list" : "grid")}>
          {layout === "grid" ? "Show List" : "Show Grid"}
        </Button>
        <Button variant="contained" onClick={() => setIsCartOpen(true)}>
          🛒 Cart ({cart.length})
        </Button>
        <Button variant="contained" onClick={() => setFavoritesOpen(true)}>❤️ Favorites</Button>
      </div>


      {isSidebarOpen && (
        <div className="sidebar">
          <h3>Categories</h3>
          {categories.map((c) => (
            <Button
              key={c.id}
              variant="outlined"
              sx={{ margin: "5px", color: "white", borderColor: "white" }}
              onClick={() => handleCategoryClick(c.id)}
            >
              {c.name}
            </Button>
          ))}
        </div>
      )}


      <div className={`products-grid ${layout}`}>
        {filteredProducts.map((p) => (
          <ProductItem
            key={p.id}
            product={p}
            onEdit={handleEditClick}
            onDelete={handleDelete}
            onAddToCart={handleAddToCart}
            onToggleFavorite={toggleFavorite}
            user={user}
          />
        ))}
      </div>


      <Pagination
        count={10}
        page={page}
        onChange={handlePageChange}
        sx={{ marginTop: 3, display: "flex", justifyContent: "center", "& .MuiPaginationItem-root": { color: "white" } }}
      />


      <Modal open={!!editedProduct} onClose={() => setEditedProduct(null)}>
        <Box sx={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)", width: 400, bgcolor: "white", borderRadius: "20px", p: 4 }}>
          <CreateProduct product={editedProduct} onEditSuccess={() => setRefetchData(!refetchData)} />
        </Box>
      </Modal>


      <Modal open={isCartOpen} onClose={() => setIsCartOpen(false)}>
        <Box sx={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)", width: 400, bgcolor: "#020617", color: "white", borderRadius: "20px", p: 3 }}>
          <h2 style={{ textAlign: "center", marginBottom: "20px" }}>🛒 Your Cart</h2>
          {cart.length === 0 ? <p style={{ textAlign: "center" }}>Cart is empty</p> :
            cart.map((item, i) => (
              <div key={i} style={{ display: "flex", gap: "12px", alignItems: "center", marginBottom: "12px" }}>
                <img src={item.image} alt={item.name} style={{ width: 50, height: 50, borderRadius: 8 }} />
                <div style={{ flex: 1 }}>
                  <strong>{item.name}</strong>
                  <div>₪ {item.price} x {item.quantity}</div>
                  {item.selectedSize && <div>Size: {item.selectedSize}</div>}
                  <div style={{ display: "flex", gap: "6px", marginTop: "4px" }}>
                    <button onClick={() => changeQuantity(item, -1)}>-</button>
                    <button onClick={() => changeQuantity(item, 1)}>+</button>
                    <button onClick={() => removeFromCart(item)}>Remove</button>
                  </div>
                </div>
              </div>
            ))
          }
          <h3>Total: ₪ {totalPrice}</h3>
          <Button variant="contained" fullWidth sx={{ mt: 2 }} onClick={() => setCheckoutOpen(true)}>Checkout</Button>
          <Button variant="contained" fullWidth sx={{ mt: 1 }} onClick={() => setIsCartOpen(false)}>Close</Button>
        </Box>
      </Modal>


      <Modal open={checkoutOpen} onClose={() => setCheckoutOpen(false)}>
        <Box sx={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)", width: 400, bgcolor: "white", color: "black", borderRadius: "20px", p: 3 }}>
          <h3>Shipping Information</h3>
          <input type="text" placeholder="Full Name" value={shippingInfo.name} onChange={e => setShippingInfo({...shippingInfo, name: e.target.value})} style={{ width: "100%", marginBottom: "10px" }} />
          <input type="text" placeholder="Address" value={shippingInfo.address} onChange={e => setShippingInfo({...shippingInfo, address: e.target.value})} style={{ width: "100%", marginBottom: "10px" }} />
          <input type="text" placeholder="Phone" value={shippingInfo.phone} onChange={e => setShippingInfo({...shippingInfo, phone: e.target.value})} style={{ width: "100%", marginBottom: "10px" }} />
          <Button variant="contained" fullWidth onClick={handleConfirmCheckout}>Confirm Order</Button>
        </Box>
      </Modal>
      <FavoritesBar open={favoritesOpen} onClose={() => setFavoritesOpen(false)} />
    </div>
  );
}

export default Products;




