import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import BlogGrid from './components/BlogGrid';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';

function App() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  return (
    <div className="min-h-screen bg-black text-white">
      <Header />
      <Hero />
      <div id="blog-content">
        <BlogGrid 
          selectedCategory={selectedCategory} 
          onCategoryChange={setSelectedCategory} 
        />
      </div>
      <Newsletter />
      <Footer />
    </div>
  );
}

export default App;