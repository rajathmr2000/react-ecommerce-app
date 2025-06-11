import React from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts, setPage } from '../../redux/slices/productsSlice';
export default function LoadMoreButton() {
  const dispatch = useDispatch();
  
  const onLoadMoreClick = () => {
    console.log("clicked")
    dispatch(setPage())
    dispatch(fetchProducts({isPagination : true}));
  }
  return (
    <div className="flex justify-center mt-6">
      <button className="border px-6 py-2 text-sm rounded hover:bg-gray-100" onClick={onLoadMoreClick}>
        Load more products
      </button>
    </div>
  );
}

