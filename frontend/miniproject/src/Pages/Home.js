import { useState, useEffect } from 'react';
import ProductCard from '../Components/ProductCard'; // no curly braces
import { useSearchParams } from 'react-router-dom';

export default function Home  (){
  const [products, setProducts] = useState([]);
  const[searchParams,setSearchParams]=useSearchParams()
useEffect(() => {  
  fetch(process.env.REACT_APP_API_URL + '/products?'+searchParams)  
    .then(res => res.json())
    .then(res => {
      console.log("API Response:", res);   // full response
      console.log("Products:", res.products); // array of products
      setProducts(res.products);
    });
}, [searchParams]);

  return (
    <>
      {/* Products */}
      <h1 id="products_heading">Latest products</h1>

      <section id="products" className="container mt-5">
        <div className="row">
          {products.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      </section>
    </>
  );
};
