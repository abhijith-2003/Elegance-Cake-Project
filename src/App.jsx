import React, { useState, useEffect } from 'react';
import Home from './pages/Home';
import SignInPage from './pages/SignInPage';
import SignUpPage from './pages/SignUpPage';
import OTPPage from './pages/OTPPage';
import FeaturedCakesPage from './pages/FeaturedCakesPage';
import CategoryPage from './pages/CategoryPage';
import ProductDetailPage from './pages/ProductDetailPage';
import AllCategoriesPage from './pages/AllCategoriesPage';

function App() {
  const [view, setView] = useState('home'); 
  const [history, setHistory] = useState([]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [view]);

  const navigate = (newView) => {
    setHistory(prev => [...prev, view]);
    setView(newView);
  };

  const goBack = () => {
    if (history.length > 0) {
      const prevView = history[history.length - 1];
      setHistory(prev => prev.slice(0, -1));
      setView(prevView);
    } else {
      setView('home');
    }
  };

  return (
    <div className="min-h-screen bg-[#FFFDF9]">
      {view === 'home' && <Home onNavigate={navigate} />}
      {view === 'signin' && <SignInPage onNavigate={navigate} />}
      {view === 'signup' && <SignUpPage onNavigate={navigate} />}
      {view === 'otp' && <OTPPage onNavigate={navigate} />}
      {view === 'featured' && <FeaturedCakesPage onNavigate={navigate} />}
      {view === 'category' && <CategoryPage onNavigate={navigate} goBack={goBack} />}
      {view === 'product-detail' && <ProductDetailPage onNavigate={navigate} goBack={goBack} />}
      {view === 'all-categories' && <AllCategoriesPage onNavigate={navigate} goBack={goBack} />}
    </div>
  );
}

export default App;
