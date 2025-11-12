/**
 * Full Stack Code: Express Backend + React Frontend (Axios)
 * 
 * 👉 Instructions:
 * 1. Create a folder and run:
 *      npm init -y
 *      npm install express cors axios react react-dom
 * 2. Save this file as `server.js`
 * 3. Run backend:
 *      node server.js
 * 4. Open http://localhost:3000 in browser (React UI)
 */

const express = require("express");
const path = require("path");
const fs = require("fs");
const app = express();
const PORT = 5000;
const FRONTEND_PORT = 3000;
const cors = require("cors");

// ✅ Enable CORS
app.use(cors());
app.use(express.json());

// ✅ Step 1: Create API route (returns list of products)
app.get("/api/products", (req, res) => {
  const products = [
    { id: 1, name: "Laptop", price: 75000 },
    { id: 2, name: "Mouse", price: 1500 },
    { id: 3, name: "Keyboard", price: 2500 },
  ];
  res.json(products);
});

// ✅ Step 2: Serve simple React Frontend (written in pure HTML + React + Axios)
app.get("/", (req, res) => {
  const html = `
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>React + Express + Axios Example</title>
    <script src="https://unpkg.com/react@18/umd/react.development.js"></script>
    <script src="https://unpkg.com/react-dom@18/umd/react-dom.development.js"></script>
    <script src="https://unpkg.com/axios/dist/axios.min.js"></script>
    <script src="https://unpkg.com/@babel/standalone/babel.min.js"></script>
    <style>
      body { font-family: Arial; padding: 20px; background: #f5f5f5; }
      h1 { color: #333; }
      .card { background: white; padding: 10px 15px; margin: 10px 0; border-radius: 10px; box-shadow: 0 2px 6px rgba(0,0,0,0.1); }
    </style>
  </head>
  <body>
    <div id="root"></div>
    <script type="text/babel">
      const { useState, useEffect } = React;

      function App() {
        const [products, setProducts] = useState([]);
        const [loading, setLoading] = useState(true);
        const [error, setError] = useState(null);

        useEffect(() => {
          axios.get("http://localhost:${PORT}/api/products")
            .then(response => {
              setProducts(response.data);
              setLoading(false);
            })
            .catch(err => {
              setError("Error fetching products");
              setLoading(false);
            });
        }, []);

        if (loading) return <h3>Loading...</h3>;
        if (error) return <h3 style={{color:'red'}}>{error}</h3>;

        return (
          <div>
            <h1>🛍️ Product List (Fetched from Express API)</h1>
            {products.map(p => (
              <div key={p.id} className="card">
                <strong>{p.name}</strong> - ₹{p.price}
              </div>
            ))}
          </div>
        );
      }

      const root = ReactDOM.createRoot(document.getElementById("root"));
      root.render(<App />);
    </script>
  </body>
</html>`;
  res.send(html);
});

// ✅ Step 3: Start the backend
app.listen(PORT, () => {
  console.log(`✅ Express API running on http://localhost:${PORT}`);
  console.log(`💻 Open http://localhost:${PORT} to view the React frontend`);
});
