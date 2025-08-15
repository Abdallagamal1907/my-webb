import React, { useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import ProductsPage from './pages/ProductsPage';
import ProductDetailsPage from './pages/ProductDetailsPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import CartPage from './pages/CartPage';
import CheckoutPage from './pages/CheckoutPage';
import OrderConfirmationPage from './pages/OrderConfirmationPage';
import { CartProvider } from './context/CartContext';
import { Product, Customer } from './types/Product';

type Page = 'home' | 'products' | 'product-details' | 'about' | 'contact' | 'cart' | 'checkout' | 'order-confirmation';

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [customer, setCustomer] = useState<Customer | null>(null);

  const handleNavigate = (page: Page) => {
    setCurrentPage(page);
    if (page !== 'product-details') {
      setSelectedProduct(null);
    }
  };

  const handleViewProduct = (product: Product) => {
    setSelectedProduct(product);
    setCurrentPage('product-details');
  };

  const handleOrderComplete = (customerData: Customer) => {
    setCustomer(customerData);
    setCurrentPage('order-confirmation');
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage onViewProduct={handleViewProduct} onNavigate={handleNavigate} />;
      case 'products':
        return <ProductsPage onViewProduct={handleViewProduct} />;
      case 'product-details':
        return <ProductDetailsPage product={selectedProduct} onBack={() => handleNavigate('products')} />;
      case 'about':
        return <AboutPage />;
      case 'contact':
        return <ContactPage />;
      case 'cart':
        return <CartPage onBack={() => handleNavigate('home')} onCheckout={() => handleNavigate('checkout')} />;
      case 'checkout':
        return <CheckoutPage onBack={() => handleNavigate('cart')} onOrderComplete={handleOrderComplete} />;
      case 'order-confirmation':
        return <OrderConfirmationPage customer={customer!} onBackToHome={() => handleNavigate('home')} />;
      default:
        return <HomePage onViewProduct={handleViewProduct} onNavigate={handleNavigate} />;
    }
  };

  return (
    <CartProvider>
      <div className="min-h-screen bg-white">
        <Header currentPage={currentPage} onNavigate={handleNavigate} />
        <main>
          {renderPage()}
        </main>
        <Footer />
      </div>
    </CartProvider>
  );
}

export default App;