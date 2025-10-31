import React, { useEffect, useState } from "react";
import axios from "axios";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  LineChart,
  Line,
  ResponsiveContainer,
} from "recharts";
import "./Dashboard.css";

const Dashboard = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios
      .get("https://retail-insightbackend-2.onrender.com/api/products")
      .then((res) => setProducts(res.data))
      .catch((err) => console.error("Error fetching products:", err));
  }, []);

  const downloadPDF = () => {
    const doc = new jsPDF();
    doc.text("Retail Insight - Product Report", 14, 16);
    autoTable(doc, {
      startY: 25,
      head: [["Product", "Price (₹)", "Stock", "Sold"]],
      body: products.map((p) => [p.name, p.price, p.stock, p.sold]),
    });
    doc.save("RetailInsight_Report.pdf");
  };

  return (
    <div className="dashboard">
      <h1>Retail Insight Dashboard</h1>

      {/* 📄 PDF Download Button */}
      <button
        className="download-btn"
        onClick={downloadPDF}
        style={{ display: "inline-block", marginTop: "10px" }}
      >
        📄 Download PDF Report
      </button>

      <div className="chart-box">
        <h3>📊 Sales Overview</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={products}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="sold" fill="#82ca9d" name="Sold" />
            <Bar dataKey="stock" fill="#8884d8" name="Stock" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="chart-box">
        <h3>📈 Sales Trend</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={products}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="sold" stroke="#82ca9d" name="Sold" />
            <Line type="monotone" dataKey="stock" stroke="#8884d8" name="Stock" />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default Dashboard;







