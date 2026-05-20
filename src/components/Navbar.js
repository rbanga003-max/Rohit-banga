import React, { useState } from "react";

const Navbar = ({ cartCount, setSearch }) => {
  const [input, setInput] = useState("");

  const handleSearch = () => {
    setSearch(input);
  };

  return (
    <div className="navbar">
      <h2>🛒 My Shop</h2>

      <div>
        <input
          type="text"
          placeholder="Search product..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button onClick={handleSearch}>Search</button>
      </div>

      <h3>Cart: {cartCount}</h3>
    </div>
  );
};

export default Navbar;