import React from 'react'
import Header from '../components/product/Header';
import FiltersSidebar from '../components/product/FiltersSidebar';
import ProductGrid from '../components/product/ProductGrid';
import SortDropdown from '../components/product/SortDropdown';
import LoadMoreButton from '../components/product/LoadMoreButton';

export default function ProductsPage() {
  return (
    <main className="min-h-screen">
      <Header />
      <div className="flex flex-col lg:flex-row gap-6">
        <FiltersSidebar />
        <div className="flex-1">
          <SortDropdown />
          <ProductGrid />
        </div>
      </div>
    </main>
  );
}
