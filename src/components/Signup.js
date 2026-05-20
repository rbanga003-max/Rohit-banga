import React, { useState } from "react";

const Signup = ({ setShowSignup }) => {
  const [user, setUser] = useState({
    name: "",
    email: "",
    password: ""
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Signup Successful!");
    setShowSignup(false);
  };

  return (
    <div className="modal">
      <div className="modal-content">
        <h2>Sign Up</h2>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Name"
            required
            onChange={(e) =>
              setUser({ ...user, name: e.target.value })
            }
          />

          <input
            type="email"
            placeholder="Email"
            required
            onChange={(e) =>
              setUser({ ...user, email: e.target.value })
            }
          />

          <input
            type="password"
            placeholder="Password"
            required
            onChange={(e) =>
              setUser({ ...user, password: e.target.value })
            }
          />

          <button type="submit">Register</button>
        </form>

        <button onClick={() => setShowSignup(false)}>Close</button>
      </div>
    </div>
  );
};

export default Signup;