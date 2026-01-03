import './Product.css';
import { useEffect, useState } from 'react';
import ProductCarousel from '../../Components/ProductCarousel/ProductCarousel';
import axios from 'axios';
import { useParams, useNavigate } from "react-router-dom";


function Product({ addToCart }) {
  const [product, setProduct] = useState({});
  const { id } = useParams();
  const navigate = useNavigate();
  
const handleAddToCart = () => {
  console.log("addToCart:", addToCart); // debug
  addToCart(product);
  navigate("/MyCart");
};

  useEffect(() => {
    async function productDetails() {
      try {
        const res = await axios.get(
          `https://dummyjson.com/products/${id}`
        );
        setProduct(res.data);
      } catch (error) {
        console.error(error);
      }
    }
    productDetails();
  }, [id]);

 



return(
    <>
    <div className='ProductPage d-flex'>
  <div className='productImagesDiv halfDiv d-flex justify-content-center align-items-center'>
   {/* <ProductCarousel images={product.images}/> */}
   <ProductCarousel images={product.images || []} />


  </div>
  <div className='productInfoDiv halfDiv d-flex  align-items-start'>
    <div className=' d-flex flex-column row-gap-3 p-4'>
        <h1>{product.title}</h1>
        <h3>Price:${product.price}</h3>
        <h5>Category:{product.category}</h5>
        <p>{product.description}</p>
        <button className='btn btn-primary btn-lg w-25'
        onClick={handleAddToCart}>
          Add To Cart
        </button>
    </div>
    
  </div>
    </div>
    </>
)
}
export default Product;