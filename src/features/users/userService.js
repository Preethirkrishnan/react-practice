import axios from "axios";
import { useState } from "react";

const API_URL = "https://jsonplaceholder.typicode.com/users";

export const fetchUsersApi = async () => {
  const { data } = await axios.get(API_URL);
  return data;
};

{
  products: [
    {
      id: 1,
      name: "item 1",
      image: "image.url",
      rating: 4.3,
      price: { amount: 20, currency: $ },
    },
  ];
}

const [products, setProducts] = useState([]);
const [loading, setLoading] = useState(false);
const [error, setError] = useState("");

fetch("api/products")
  .then((res) => res)
  .then((data) => {
    const data = data.json();
    setProducts(data);
  });

return (
  <>
    {products.products.map((p) => (
      <div>
        <h1>{p.name}</h1>
        <img src={p.image} />
        <p>{p.rating}</p>
        <div>{p.price.amount}</div>
      </div>
    ))}
  </>
);
