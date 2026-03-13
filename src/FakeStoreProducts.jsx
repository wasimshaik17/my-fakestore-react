import React, { useState, useEffect } from "react";
import axios from "axios";

function FakeStoreProducts() {

  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios.get("https://fakestoreapi.com/products")
      .then((response) => {
        setProducts(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);

  return (
    <div>
      <h1>Products</h1>

      {products.map(product => (
        <div key={product.id}>
          <h3>{product.title}</h3>
          <p>Price: ${product.price}</p>
          <img src={product.image} width="100" />
        </div>
      ))}

    </div>
  );
}

export default FakeStoreProducts;