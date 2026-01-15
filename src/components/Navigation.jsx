import { NavLink } from "react-router-dom";
import "./Navigation.css";
import { useContext, useState } from "react";
import { authContext } from "../AuthContext";

function Navigation({ onSearch }) {
  const { user, setUser } = useContext(authContext);
  const [query, setQuery] = useState(""); 
  const handleLogout = async () => {
    try {
      await fetch("http://localhost:8000/api/auth/logout", {
        method: "POST",
        credentials: "include",
      });
      setUser(null);
    } catch (err) {
      console.error("Logout failed", err);
    }
  };

  const handleSearch = () => {
    onSearch(query); 
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleSearch(); 
    }
  };

  return (
    <nav className="navbar">
      <div className="navbar-logo">Hoopix🏀</div>

      <div className="navbar-links">
        <NavLink to="/" className="nav-link">
          All Products
        </NavLink>

        <NavLink to="/create" className="nav-link primary">
          Create New Product
        </NavLink>

        {!user && (
          <>
            <NavLink to="/login" className="nav-link">
              Login
            </NavLink>

            <NavLink to="/signup" className="nav-link outline">
              Sign Up
            </NavLink>
          </>
        )}
              {user && (
              <NavLink to="/profile" className="nav-link">
               Profile
              </NavLink>  
        )}


        {user && (
          <>
            <h4 style={{ margin: "0 10px" }}>Hello {user.first_name}</h4>

            <button className="nav-link logout" onClick={handleLogout}>
              Log Out
            </button>
          </>
        )}


        <input
          type="text"
          placeholder="Search products..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyPress={handleKeyPress} // Enter triggers search
          style={{
            padding: "6px 10px",
            borderRadius: "8px",
            marginLeft: "10px",
            border: "1px solid #67e8f9",
            backgroundColor: "#020617",
            color: "white",
          }}
        />
        <button
          onClick={handleSearch}
          style={{
            padding: "6px 12px",
            marginLeft: "4px",
            borderRadius: "8px",
            backgroundColor: "#ff7a00",
            color: "black",
            cursor: "pointer",
            fontWeight: "bold",
            border: "none",
          }}
        >
          Search
        </button>
      </div>
    </nav>
  );
}

export default Navigation;


