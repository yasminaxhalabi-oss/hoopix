import React, { useEffect, useState } from "react";
import axios from "axios";
import { Drawer, List, ListItem, ListItemText, IconButton, Typography, Box } from "@mui/material";
import CloseIcon from '@mui/icons-material/Close';

const FavoritesBar = ({ open, onClose }) => {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    if (open) fetchFavorites();
  }, [open]);

  const fetchFavorites = async () => {
    try {
      const res = await axios.get("http://localhost:8000/api/favorites", { withCredentials: true });
      setFavorites(res.data);
    } catch (err) {
      console.error("Error fetching favorites:", err);
    }
  };

  const removeFavorite = async (productId) => {
    try {
      await axios.delete(`http://localhost:8000/api/favorites/${productId}`, { withCredentials: true });
      setFavorites(favorites.filter(f => f.product_id !== productId));
    } catch (err) {
      console.error("Error removing favorite:", err);
    }
  };

  return (
    <Drawer anchor="right" open={open} onClose={onClose}>
      <Box sx={{ width: 300, padding: 2 }}>
        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 2 }}>
          <Typography variant="h6">Favorites ❤️</Typography>
          <IconButton onClick={onClose}><CloseIcon /></IconButton>
        </Box>
        <List>
          {favorites.length === 0 && <Typography>No favorites yet</Typography>}
          {favorites.map((fav) => (
            <ListItem key={fav.product_id} secondaryAction={
              <IconButton edge="end" onClick={() => removeFavorite(fav.product_id)}>
                <CloseIcon />
              </IconButton>
            }>
              {fav.product?.image && (
                <img src={fav.product.image} alt={fav.product.name} style={{ width: 40, height: 40, marginRight: 8, borderRadius: 4 }} />
              )}
              <ListItemText 
                primary={fav.product?.name || "Unknown product"} 
                secondary={`Price: ₪${fav.product?.price || "-"}`} 
              />
            </ListItem>
          ))}
        </List>
      </Box>
    </Drawer>
  );
};

export default FavoritesBar;

