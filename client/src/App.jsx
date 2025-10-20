import React from 'react';
import ProductList from './components/ProductList';
import './App.css';

const App = () => {
  return (
    <div className="app-container">
      <h1> React + Express Product Viewer</h1>
      <ProductList />
    </div>
  );
};

export default App;
