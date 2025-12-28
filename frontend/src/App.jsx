import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AnimatePresence } from 'framer-motion';
import Navbar from './components/layout/Navbar';
import Sidebar from './components/layout/Sidebar';
import Footer from './components/layout/Footer';
import Home from './pages/Home';
import Search from './pages/Search';
import Booking from './pages/Booking';
import Bookings from './pages/Bookings';
import Success from './pages/Success';
import './styles/theme.css';
import './styles/global.css';

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <Router>
      <div className="app">
        <Navbar onMenuClick={() => setSidebarOpen(!sidebarOpen)} />
        <div className="app-container">
          <Sidebar />
          <main className="main-content">
            <AnimatePresence mode="wait">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/search" element={<Search />} />
                <Route path="/booking/:artistName" element={<Booking />} />
                <Route path="/booking" element={<Booking />} />
                <Route path="/bookings" element={<Bookings />} />
                <Route path="/success" element={<Success />} />
              </Routes>
            </AnimatePresence>
          </main>
        </div>
        <Footer />
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 4000,
            style: {
              background: 'var(--bg-card)',
              color: 'var(--text-primary)',
              border: '1px solid var(--border-color)',
              fontFamily: 'var(--font-family)',
            },
            success: {
              iconTheme: {
                primary: 'var(--spotify-green)',
                secondary: 'var(--text-primary)',
              },
            },
            error: {
              style: {
                background: 'var(--error)',
                color: 'var(--text-primary)',
              },
            },
          }}
        />
      </div>
    </Router>
  );
}

export default App;