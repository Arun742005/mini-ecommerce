// import { Fragment } from "react/jsx-runtime";
// import ProductCard from "../components/ProductCard";
// import { useEffect, useState } from "react";
// import { useSearchParams } from "react-router-dom";

// export default function Home(){
//     const[products, setProducts] = useState([]);
//     const[searchParam , setSearchParam] = useSearchParams();

//     useEffect(() => {
//         fetch(process.env.REACT_APP_API_URL+'/products?'+ useSearchParams)
//         .then(res =>res.json())
//         .then(res => setProducts(res.products))
//     }, [searchParam])

//     return <Fragment>
//             <h1 id="products_heading">Latest Products</h1>

//             <section id="products" className="container mt-5">
//             <div className="row">
//                { products.map(product => <ProductCard product={product}/>)}
                
//             </div>
//             </section>

//     </Fragment>
// }
import { Fragment } from "react/jsx-runtime";
import ProductCard from "../components/ProductCard";
import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [searchParam] = useSearchParams(); // no need for setSearchParam if you don’t change it

  useEffect(() => {
    const query = searchParam.toString(); // Convert params to "keyword=oppo"
    const url = `${process.env.REACT_APP_API_URL}/products${query ? "?" + query : ""}`;

    fetch(url)
      .then((res) => res.json())
      .then((res) => setProducts(res.products))
      .catch((err) => console.error("Error fetching products:", err));
  }, [searchParam]);

  return (
    <Fragment>
      <h1 id="products_heading">Latest Products</h1>

      <section id="products" className="container mt-5">
        <div className="row">
          {products.length > 0 ? (
            products.map((product) => <ProductCard key={product._id} product={product} />)
          ) : (
            <h4 className="text-center mt-5">No products found.</h4>
          )}
        </div>
      </section>
    </Fragment>
  );
}
