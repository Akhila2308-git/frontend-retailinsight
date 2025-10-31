import React, { useEffect, useState } from "react";
import axios from "axios";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import "./Dashboard.css";

const Dashboard = () => {
  const [products, setProducts] = useState([]);

  // Fetch products from backend
  useEffect(() => {
    axios
      .get("https://retail-insightbackend-2.onrender.com/api/products")
      .then((res) => setProducts(res.data))
      .catch((err) => console.error("Error fetching products:", err));
  }, []);

  // Download PDF report
  const downloadPDF = () => {
    const doc = new jsPDF();
    doc.text("Retail Insight - Product Report", 14, 15);
    autoTable(doc, {
      head: [["Product", "Price (₹)", "Stock", "Sold"]],
      body: products.map((p) => [p.name, p.price, p.stock, p.sold]),
    });
    doc.save("Retail_Insight_Report.pdf");
  };

  return (
    <div className="dashboard">
      <h2>📊 Retail Insight Dashboard</h2>

      {/* PDF Download Button */}
      <button className="download-btn" onClick={downloadPDF}>
        📄 Download PDF Report
      </button>

      {/* Product List Display */}
      {products.length === 0 ? (
        <p>Loading product data...</p>
      ) : (
        <div className="chart-box">
          {products.map((p) => (
            <div key={p._id} className="product-card">
              <strong>{p.name}</strong> — ₹{p.price} | Stock: {p.stock} | Sold:{" "}
              {p.sold}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Dashboard;










