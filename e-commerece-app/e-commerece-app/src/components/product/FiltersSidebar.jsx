import { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { useSelector } from 'react-redux';
import { setCategory, setPriceRange, setMinRating, clearFilters, fetchProducts, setPage } from '../../redux/slices/productsSlice';
import { fetchCategories } from '../../redux/slices/categoriesSlice';
import SectionLoader from '../SectionLoader';

export default function FiltersSidebar() {
  const dispatch = useDispatch();
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [selectedCategory, setSeleectedCategory] = useState(useSelector((state) => state.products.filters.category) || []);
  const categories = useSelector((state) => state.categories.items);
  const status = useSelector((state) => state.categories.status);
  const [selectedRating, setSelectedRating] = useState(useSelector((state) => state.products.filters.minRating) || "");

  const applyCategory = (category) => {
    let updatedCategory = []
    if (selectedCategory.includes(category)) {
      updatedCategory = selectedCategory?.filter((cat) => cat != category);
    } else {
      updatedCategory = [...selectedCategory, category];
    }
    setSeleectedCategory(updatedCategory);
    dispatch(setCategory(updatedCategory));
    dispatch(setPage(1))
    dispatch(fetchProducts({ isPagination: false }));
  };

  const applyPrice = () => {
    dispatch(setPriceRange({
      min: minPrice ? parseFloat(minPrice) : null,
      max: maxPrice ? parseFloat(maxPrice) : null,
    }));
    dispatch(setPage(1))
    dispatch(fetchProducts({ isPagination: false }));
  };

  const applyRating = (rating) => {
    setSelectedRating(rating);
    dispatch(setMinRating(rating));
    dispatch(setPage(1))
    dispatch(fetchProducts({ isPagination: false }));
  };

  const resetFilters = () => {
    dispatch(clearFilters());
    dispatch(setPage(1))
    dispatch(fetchProducts({ isPagination: false }));
    setSeleectedCategory([]);
    setSelectedRating('')
    setMinPrice('');
    setMaxPrice('');
  };

  const isChecked = (cat) => {
    return selectedCategory?.includes(cat)
  }

  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchCategories());
    }
  }, [dispatch, status]);

  return (
    <aside className="w-full max-w-xs pr-6">
      <div className="flex space-x-6 items-center mb-4">
        <h2 className="text-lg font-semibold">Filters</h2>
        <button onClick={resetFilters} className="text-sm text-gray-500 hover:underline underline">Clear filters</button>
      </div>

      <div className="mb-4">
        <h3 className="text-sm font-medium mb-2">Categories</h3>
        {status == "loading" ? <SectionLoader /> :
          <>
            {categories.map((cat, idx) => (
              <label key={idx} className="block text-sm mb-1 cursor-pointer">
                <input type="checkbox" name="category" className="mr-2" checked={isChecked(cat)} onChange={() => applyCategory(cat)} />
                {cat}
              </label>
            ))}
          </>
        }
      </div>

      <div className="mb-4">
        <h3 className="text-sm font-medium mb-2">Price Range</h3>
        <div className="flex gap-2 mb-2">
          <input
            type="number"
            placeholder="Min"
            value={minPrice}
            onChange={(e) => setMinPrice(e.target.value)}
            className="w-1/2 border px-2 py-1 text-sm rounded"
          />
          <input
            type="number"
            placeholder="Max"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
            className="w-1/2 border px-2 py-1 text-sm rounded"
          />
        </div>
        <button onClick={applyPrice} className="text-sm text-blue-600 hover:underline">Apply</button>
      </div>

      <div>
        <h3 className="text-sm font-medium mb-2">Customer Rating</h3>
        {[4, 3].map((rating) => (
          <label key={rating} className="block text-sm mb-1 cursor-pointer">
            <input type="radio" name="rating" className="mr-2" checked={selectedRating == rating} onChange={() => applyRating(rating)} />
            ⭐ {rating}★ & above
          </label>
        ))}
      </div>
    </aside>
  );
}
