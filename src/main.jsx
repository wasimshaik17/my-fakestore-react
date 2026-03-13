import React from "react";
import { createRoot } from "react-dom/client";
import FakeStoreProducts from "./FakeStoreProducts";

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <FakeStoreProducts />
  </React.StrictMode>
);