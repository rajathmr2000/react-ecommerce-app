import { useSelector, useDispatch } from 'react-redux';
import { useEffect } from 'react';
import { fetchProducts } from '../../redux/slices/productsSlice';
import LoadMoreButton from './LoadMoreButton';
import ProductCard from './ProductCard';

export default function ProductGrid() {
  const dispatch = useDispatch();
  const { items, status } = useSelector((state) => state.products);

  useEffect(() => {
    dispatch(fetchProducts({isPagination : false}));
  }, [dispatch]);

  if (status === 'loading') return <div>Loading products...</div>;
  if (status === 'failed') return <div>Failed to load products.</div>;
  if(status == "succeeded" &&  items?.products?.length == 0 ) return <div>No results found</div>
  return (
    <>
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 flex-1">
      {items?.products?.map((product) => (
        <ProductCard key={product.id} name={product.title} price={product.price} picture={product.image}/>
      ))}
    </div>
    <LoadMoreButton />
    </>
  );
}
