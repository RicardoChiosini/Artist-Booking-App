import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaFire, FaArrowRight, FaMusic, FaCalendarCheck, FaStar } from 'react-icons/fa';
import SearchBar from '../components/artists/SearchBar';
import ArtistCard from '../components/artists/ArtistCard';
import { artistApi } from '../services/api';
import '../styles/components/Home.css';

const Home = () => {
  const navigate = useNavigate();
  const [trendingArtists, setTrendingArtists] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  
  useEffect(() => {
    loadTrendingArtists();
  }, []);
  
  const loadTrendingArtists = async () => {
    setIsLoading(true);
    try {
      const response = await artistApi.getTrending();
      if (response.success) {
        setTrendingArtists(response.artists);
      }
    } catch (error) {
      console.error('Erro ao carregar artistas em alta:', error);
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleSearch = (query) => {
    setSearchQuery(query);
    if (query.trim()) {
      navigate(`/search?q=${encodeURIComponent(query)}`);
    }
  };
  
  return (
    <div className="home-page">
      {/* Seção Hero */}
      <section className="hero-section">
        <div className="hero-background">
          <div className="gradient-overlay"></div>
        </div>
        
        <div className="container">
          <motion.div
            className="hero-content"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="hero-title">
              Reserve <span className="highlight">Artistas Incríveis</span>
              <br />
              para Seu Próximo Evento
            </h1>
            
            <p className="hero-subtitle">
              Descubra e reserve os melhores artistas, bandas e performers do Spotify. 
              Perfeito para shows privados, eventos corporativos e ocasiões especiais.
            </p>
            
            <div className="hero-search">
              <SearchBar
                onSearch={handleSearch}
                placeholder="Busque artistas como 'Coldplay', 'Anitta', 'Drake'..."
              />
            </div>
            
            <div className="hero-stats">
              <div className="stat-item">
                <span className="stat-number">500+</span>
                <span className="stat-label">Artistas</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">1K+</span>
                <span className="stat-label">Reservas</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">98%</span>
                <span className="stat-label">Satisfação</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
      
      {/* Artistas em Alta */}
      <section className="trending-section">
        <div className="container">
          <div className="section-header">
            <div className="title-wrapper">
              <FaFire className="section-icon" />
              <h2 className="section-title">Artistas em Alta</h2>
            </div>
            
            <button 
              className="view-all-btn"
              onClick={() => navigate('/search')}
            >
              <span>Ver Todos</span>
              <FaArrowRight />
            </button>
          </div>
          
          {isLoading ? (
            <div className="loading-grid">
              {[...Array(6)].map((_, index) => (
                <div key={index} className="artist-card-skeleton">
                  <div className="skeleton-image"></div>
                  <div className="skeleton-info">
                    <div className="skeleton-title"></div>
                    <div className="skeleton-text"></div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <motion.div 
              className="artists-grid"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              {trendingArtists.slice(0, 6).map((artist, index) => (
                <ArtistCard
                  key={`${artist.id}-${index}`}
                  artist={artist}
                  index={index}
                />
              ))}
            </motion.div>
          )}
        </div>
      </section>
      
      {/* Como Funciona */}
      <section className="how-it-works">
        <div className="container">
          <h2 className="section-title">Como Funciona</h2>
          
          <div className="steps-grid">
            <motion.div 
              className="step-card"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <div className="step-number">1</div>
              <FaMusic className="step-icon" />
              <h3 className="step-title">Busque Artistas</h3>
              <p className="step-description">
                Navegue por milhares de artistas ou busque por gêneros e estilos específicos.
              </p>
            </motion.div>
            
            <motion.div 
              className="step-card"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <div className="step-number">2</div>
              <FaCalendarCheck className="step-icon" />
              <h3 className="step-title">Reserve & Confirme</h3>
              <p className="step-description">
                Preencha o formulário de reserva com os detalhes do evento e confirme seu artista.
              </p>
            </motion.div>
            
            <motion.div 
              className="step-card"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <div className="step-number">3</div>
              <FaStar className="step-icon" />
              <h3 className="step-title">Aproveite o Show</h3>
              <p className="step-description">
                Sente-se e aproveite uma apresentação inesquecível no seu evento.
              </p>
            </motion.div>
          </div>
        </div>
      </section>
      
      {/* Seção CTA */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <h2 className="cta-title">
              Pronto para Reservar Seu Artista?
            </h2>
            <p className="cta-description">
              Junte-se a milhares de clientes satisfeitos que encontraram seu artista perfeito através da nossa plataforma.
            </p>
            <button 
              className="cta-button"
              onClick={() => navigate('/search')}
            >
              Começar a Buscar
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;