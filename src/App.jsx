import { useState } from 'react';
import './App.css';
import { Routes, Route } from 'react-router-dom';
import Navigation from "./components/Navigation";
import Products from './components/products';
import CreateProduct from "./components/CreateProduct";
import Signup from "./components/Signup";
import Login from "./components/login";

function App() {
  const [searchQuery, setSearchQuery] = useState(""); 

  return (
    <div>
      <Navigation onSearch={(q) => setSearchQuery(q)} />

      <Routes>
        <Route 
          path="/" 
          element={<Products searchQuery={searchQuery} />} 
        />

        <Route path="create" element={<CreateProduct />} />
        <Route path="signup" element={<Signup />} />
        <Route path="login" element={<Login />} />
        
      </Routes>
    </div>
  );
}

export default App;

