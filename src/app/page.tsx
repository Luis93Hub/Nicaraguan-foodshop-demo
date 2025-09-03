import { StoreProvider } from '../context/StoreContext';

import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Category from '@/components/Category';
import Products from '@/components/Products';
import Footer from '@/components/Footer';

export default function FoodShop() {
  return (
    <StoreProvider>
      <main className='min-h-screen bg-gray-50'>
        { /* Header */}
        <Header />

        { /* */}
        <Hero />

        { /* Category */}
        <Category />

        { /* Products */}
        <Products />

        { /* Footer */ }
        <Footer />
      </main>
    </StoreProvider>
  );
}
