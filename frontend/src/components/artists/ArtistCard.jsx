import React from 'react';
import { FaSpotify, FaMusic, FaStar, FaUserFriends, FaCalendarPlus } from 'react-icons/fa';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import '../../styles/components/ArtistCard.css';

const ArtistCard = ({ artist, index = 0 }) => {
  const navigate = useNavigate();
  
  const handleBookArtist = () => {
    navigate(`/booking/${encodeURIComponent(artist.name)}`, {
      state: { artist }
    });
  };
  
  const handleSpotifyClick = (e) => {
    e.stopPropagation();
    window.open(artist.spotify_url, '_blank');
  };
  
  return (
    <motion.div
      className="artist-card"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      whileHover={{ 
        scale: 1.02,
        transition: { duration: 0.2 }
      }}
    >
      {/* Artist Image */}
      <div className="artist-image-container">
        <img
          src={artist.image || '/placeholder-artist.jpg'}
          alt={artist.name}
          className="artist-image"
          onError={(e) => {
            e.target.src = '/placeholder-artist.jpg';
            e.target.onerror = null;
          }}
        />
        <div className="artist-image-overlay">
          <button 
            className="book-btn"
            onClick={handleBookArtist}
          >
            <FaCalendarPlus />
            <span>Albuns de Agora</span>
          </button>
        </div>
        
        {/* Popularity Badge */}
        {artist.popularity > 70 && (
          <div className="popularity-badge trending">
            <FaStar />
            <span>Populares</span>
          </div>
        )}
      </div>
      
      {/* Artist Info */}
      <div className="artist-info">
        <h3 className="artist-name" title={artist.name}>
          {artist.name}
        </h3>
        
        {/* Genres */}
        {artist.genres && artist.genres.length > 0 && (
          <div className="artist-genres">
            <FaMusic className="genre-icon" />
            <span className="genres-text">
              {artist.genres.slice(0, 2).join(', ')}
            </span>
          </div>
        )}
        
        {/* Stats */}
        <div className="artist-stats">
          <div className="stat-item">
            <FaStar className="stat-icon" />
            <span className="stat-value">{artist.popularity}/100</span>
          </div>
          
          {artist.followers && (
            <div className="stat-item">
              <FaUserFriends className="stat-icon" />
              <span className="stat-value">
                {(artist.followers / 1000).toFixed(1)}K
              </span>
            </div>
          )}
        </div>
        
        {/* Actions */}
        <div className="artist-actions">
          <button 
            className="spotify-btn"
            onClick={handleSpotifyClick}
          >
            <FaSpotify />
            <span>Ouça</span>
          </button>
          
          <button 
            className="book-now-btn"
            onClick={handleBookArtist}
          >
            <FaCalendarPlus />
            <span>Album do Artista</span>
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default ArtistCard;