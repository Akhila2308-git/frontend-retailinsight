import React, { useEffect, useState } from "react";
import axios from "axios";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import "./Dashboard.css";

const API = axios.create({
  baseURL: "https://retail-insightbackend-2.onrender.com", // your backend link
});

const Dashboard = () => {
  const [products, setProducts] = useState([]);

  // Fetch data from backend
  useEffect(() => {
    API.get("/api/products")
      .then((res) => setProducts(res.data))
      .catch((err) => console.error("Error fetching products:", err));
  }, []);

  // ✅ Generate PDF Report
  const generatePDF = () => {
    const doc = new jsPDF();
    doc.setFontSize(18);
    doc.text("Retail Insight Report", 14, 20);
    doc.setFontSize(12);
    doc.text(`Generated on: ${new Date().toLocaleString()}`, 14, 30);

    const tableColumn = ["Product Name", "Price (₹)", "Stock", "Sold"];
    const tableRows = [];

    products.forEach((p) => {
      tableRows.push([p.name, p.price, p.stock, p.sold]);
    });

    autoTable(doc, {
      startY: 40,
      head: [tableColumn],
      body: tableRows,
    });

    doc.save("Retail_Insight_Report.pdf");
  };

  return (
    <div className="dashboard-container">
      <h1 className="dashboard-title">Retail Insight Dashboard</h1>

      {/* ✅ PDF Button at the top */}
      <button className="pdf-button" onClick={generatePDF}>
        📄 Download PDF Report
      </button>

      {/* Charts Section */}
      <div className="charts-container">
        {products.length > 0 ? (
          <div className="products-list">
            {products.map((p) => (
              <div className="product-card" key={p._id}>
                <h3>{p.name}</h3>
                <p>💰 Price: ₹{p.price}</p>
                <p>📦 Stock: {p.stock}</p>
                <p>🛒 Sold: {p.sold}</p>
              </div>
            ))}
          </div>
        ) : (
          <p className="loading">Loading products...</p>
        )}
      </div>
    </div>
  );
};

export default Dashboard;









