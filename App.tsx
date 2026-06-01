import React, { useState } from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';

// Components
import Header from './components/Header';
import Footer from './components/Footer';
import WelcomePage from './components/pages/WelcomePage';

// Pages
import HomePage from './components/pages/HomePage';
import FarmersPage from './components/pages/FarmersPage';
import DronePartnerPage from './components/pages/DronePartnerPage';
import PilotTrainingPage from './components/pages/PilotTrainingPage';
import AboutUsPage from './components/pages/AboutUsPage';
import BlogPage from './components/pages/BlogPage';
import ContactUsPage from './components/pages/ContactUsPage';
import BlogPageDetail from './components/pages/Blogpagedetails';
import ProductPage from './components/pages/ProductPage';
import ProductDetailPage from './components/pages/ProductDetailPage';
import PaymentPage from './components/pages/PaymentPage';

const App: React.FC = () => {
  const [showWelcome, setShowWelcome] = useState(true);

  if (showWelcome) {
    return <WelcomePage onFinish={() => setShowWelcome(false)} />;
  }

  return (
    <HashRouter>
      <div className="flex flex-col min-h-screen">
        {/* ✅ Header Top pe hamesha */}
        <Header />

        {/* ✅ Main Content */}
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/agriculture-drone-spraying" element={<FarmersPage />} />
            <Route path="/drone-partner" element={<DronePartnerPage />} />
            <Route path="/drone-pilot-training" element={<PilotTrainingPage />} />
            <Route path="/about-us" element={<AboutUsPage />} />
            <Route path="/blog" element={<BlogPage />} />
            <Route path="/contact-us" element={<ContactUsPage />} />
            <Route path="/products/:id" element={<ProductDetailPage />} />
            <Route path="/products/:id/payment" element={<PaymentPage />} />

            {/* ✅ Dynamic Blog Detail Route */}
            <Route path="/blog/:id" element={<BlogPageDetail />} />

            {/* ✅ New Product Page */}
            <Route path="/products" element={<ProductPage />} />
          </Routes>
        </main>

        {/* ✅ Footer Neeche */}
        <Footer />
      </div>
    </HashRouter>
  );
};

export default App;
