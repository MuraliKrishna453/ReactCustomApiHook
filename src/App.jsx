import './App.css';
import React from 'react';
import usePaginatedFetch from './hooks/usePaginationFetch';
import ProductList from './components/ProductList';
import SearchBar from './components/SearchBar';

function App() {
  const { data, loading, setSearch, setPage, currentPage, prevPage, nextPage, totalPages} = usePaginatedFetch("https://dummyjson.com/products");
  return (
    <div className="app">
      <h1>Product List</h1>
      <SearchBar onSearch={setSearch} resetPage={setPage} />
      <ProductList data={data} loading={loading} />


      <div className='pagination'>
        <button onClick={prevPage} disabled={currentPage === 1}>Prev Page</button>
        <button onClick={nextPage} disabled={currentPage === totalPages}>NextPage</button>
      </div>
    </div>
  );
}

export default App;
