import React, { useContext } from "react";
import "../App.css";
import { Button, IconButton } from "@mui/material";
import FavoriteIcon from "@mui/icons-material/Favorite";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import { authContext } from "../AuthContext";

const ProductItem = ({ product, onEdit, onDelete, onAddToCart, onToggleFavorite }) => {
  const { user } = useContext(authContext);

  return (
    <div className="product-card">
      <img src={product.image} alt={product.name} />

      <div style={{ marginTop: "10px" }}>
        <h3>{product.name}</h3>
        <p>{product.description}</p>

        <div style={{ display: "flex", justifyContent: "space-between", marginTop: "6px" }}>
          <span style={{ fontWeight: "bold", color: "#ff7a00" }}>₪ {product.price}</span>
        </div>

        {product.sizes?.length > 0 && (
          <p style={{ marginTop: "4px", color: "#67e8f9", fontWeight: "500" }}>
            Sizes available: {product.sizes.join(", ")}
          </p>
        )}

        <Button size="small" variant="contained" sx={{ mt: 1, width: "100%" }} onClick={() => onAddToCart?.(product)}>
          Add to Cart 🛒
        </Button>

        <div style={{ display: "flex", gap: "8px", marginTop: "8px" }}>
          {user?.role === "admin" && (
            <>
              <Button size="small" variant="outlined" sx={{ flex: 1 }} onClick={() => onEdit(product)}>Edit</Button>
              <Button size="small" color="error" sx={{ flex: 1 }} onClick={() => onDelete(product.id)}>Delete</Button>
            </>
          )}

          <IconButton onClick={() => onToggleFavorite(product.id)}>
            {product.isFavorite ? <FavoriteIcon color="error" /> : <FavoriteBorderIcon style={{color: "white"}} />}
          </IconButton>
        </div>
      </div>
    </div>
  );
};

export default ProductItem;



