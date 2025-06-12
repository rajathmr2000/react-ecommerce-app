import React from 'react';
import { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchProducts, setPage } from '../../redux/slices/productsSlice';
import LoadMoreButton from './LoadMoreButton';
import ProductCard from './ProductCard';
import SectionLoader from '../SectionLoader';

export default React.memo(function ProductGrid() {
  const dispatch = useDispatch();
  const { items, status } = useSelector((state) => state.products);

  useEffect(() => {
    if (!items || items?.length == 0) {
      setPage(1);
      dispatch(fetchProducts({ isPagination: false }));
    }
  }, [dispatch, items]);


  if (status === 'failed')
    return <div>Failed to load products.</div>

  if (status == "succeeded" && items?.products?.length == 0)
    return <div>No results found</div>

  
  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 flex-1">
        {items?.products?.map((product) => (
          <ProductCard
            key={product.id} 
            name={product.title} 
            price={product.price} 
            picture={product.image} 
            id={product.id} />
        ))}
        {
          status == "loading" ? <SectionLoader /> : null
        }
      </div>
      <LoadMoreButton />
    </>
  );
}) 
