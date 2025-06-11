// slices/productsSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';
import { SORTING_WAY } from '../../components/product/SortDropdown';

const sortSearchMap = {
  ASC : "aesc",
  DEC : "desc",
  POP : "pop"
}
export const fetchProducts = createAsyncThunk(
  'products/fetchProducts',
  async ( {isPagination = false }, { getState, rejectWithValue }) => {
    try {
      const { filters, items = [] } = getState().products;

      const params = new URLSearchParams();

      if (filters.category && filters.category.length > 0) {
        params.append('category', filters.category.join(','));
      }

      if (filters.minPrice !== null) params.append('minPrice', filters.minPrice);
      if (filters.maxPrice !== null) params.append('maxPrice', filters.maxPrice);
      if (filters.minRating !== null) params.append('minRating', filters.minRating);
      if (filters.limit) params.append('limit', filters.limit);
      if (filters.page) params.append('page', filters.page);
      if(filters.sortingWay) params.append('sort', sortSearchMap[filters.sortingWay])

      const url = `https://fake-ecommerce-app-api.onrender.com/products?${params?.toString()}`;

      const response = await axios.get(url);
      let result = [];

      //sorting logic may have to move from here
      if(response.data && response.data.products) {
        //Rating sort
        result = response.data.products;

        if(filters.minRating) {
            result = result.filter((product)=> product.rating >= filters.minRating); 
        }

        // sorting based options selected
        if(filters.sortingWay) {
            switch(filters.sortingWay) {
                case SORTING_WAY.ASC : 
                      result = result.sort((product1, product2) => product1.price - product2.price);
                      break;
                case SORTING_WAY.DEC: 
                      result = result.sort((product1, product2) => product2.price - product1.price);
                      break;
                case SORTING_WAY.POP:
                     result =  result.sort((product1, product2) => product2.rating - product1.rating);
                     break;
            }
        }
      }

      console.log(filters.page)
      console.log(result)
      response.data = {
        products : result,
        isPagination
      }
      return response.data;
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  }
);

const productsSlice = createSlice({
  name: 'products',
  initialState: {
    items: [],
    status: 'idle',
    error: null,
    filters: {
      category: [],
      minPrice: null,
      maxPrice: null,
      minRating: null,
      limit: 10,
      page: 1,
      sortingWay : SORTING_WAY.ASC
    },
  },
  reducers: {
    setCategory(state, action) {
      state.filters.category = action.payload; // expects array: ['smartphones', 'laptops']
    },
    setPriceRange(state, action) {
      const { min, max } = action.payload;
      state.filters.minPrice = min;
      state.filters.maxPrice = max;
    },
    setMinRating(state, action) {
      state.filters.minRating = action.payload;
    },
    setLimit(state, action) {
      state.filters.limit = action.payload;
    },
    setPage(state, action) {
      state.filters.page =  action.payload;
    },
    setSortingWay(state,action) {
        state.filters.sortingWay = action.payload;
    },
    clearFilters(state) {
      state.filters = {
        category: [],
        minPrice: null,
        maxPrice: null,
        minRating: null,
        limit: 10,
        page: 1,
        sortingWay : SORTING_WAY.ASC
      };
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.status = 'succeeded';
        if (action.payload.isPagination) {
          state.items = {
            ...state.items,
            products: [...(state.items.products || []), ...action.payload.products]
          };
        } else {
          state.items = {
            products: action.payload.products
          };
        }
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload;
      });
  },
});

export const {
  setCategory,
  setPriceRange,
  setMinRating,
  setLimit,
  setPage,
  clearFilters,
  setSortingWay,
  setExtraProduct
} = productsSlice.actions;

export default productsSlice.reducer;
