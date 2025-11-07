import React from "react";
import { useParams } from "react-router-dom";

export default function ProductPage() {
  const { id } = useParams(); // Get product ID from URL 

  return (
    <div className="container mt-5">
    </div>
  );
}
