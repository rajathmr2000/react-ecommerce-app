import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import ProductDetails from '../components/product/ProductDetails';
import axiosInstance from '../api/axiosInstance';

export default function ProductDetailsPage() {
  const { productId } = useParams();
  const { items } = useSelector((state) => state.products);
  let [product,setProduct] = useState(items?.products?.find(p => p.id == productId ))

  useEffect(()=>{
     async function fetchData() {
      if(!product && productId) {
        let productFromApi = await axiosInstance.get(`/products/${productId}`)
        setProduct(productFromApi)
      }
     }
     fetchData()
  },[product])


  if(!product){
    return <div>Product not found</div>;
  }

  return (
    <ProductDetails product={product}/>
  )
}


