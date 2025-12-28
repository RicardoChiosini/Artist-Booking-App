import React from 'react';
import ArtistCard from './ArtistCard';
import '../../styles/components/ArtistGrid.css';

const ArtistGrid = ({ artists, isLoading, onArtistSelect }) => {
  if (isLoading) {
    return (
      <div className="artist-grid loading">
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
    );
  }

  if (!artists || artists.length === 0) {
    return (
      <div className="artist-grid empty">
        <div className="empty-state">
          <h3>Não foram encontrados artistas</h3>
          <p>Tente ajustar sua busca e filtros</p>
        </div>
      </div>
    );
  }

  return (
    <div className="artist-grid">
      {artists.map((artist, index) => (
        <ArtistCard
          key={artist.id}
          artist={artist}
          index={index}
          onSelect={onArtistSelect}
        />
      ))}
    </div>
  );
};

export default ArtistGrid;