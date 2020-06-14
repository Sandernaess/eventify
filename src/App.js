import React from 'react';
import Header from './components/Header'
import Main from './components/Main'; 
import Nav from './components/Nav'; 
import Preview from "./components/Preview"; 
import Footer from "./components/Footer"; 
import './App.css';

function App() {
  return (
    <div>
      <Nav />
      <Header />
      <Main />
      <Preview />
      <Footer />
    </div>
  );
}

export default App;
