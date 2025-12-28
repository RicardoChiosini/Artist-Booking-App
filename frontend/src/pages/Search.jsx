import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import SearchBar from '../components/artists/SearchBar';
import ArtistGrid from '../components/artists/ArtistGrid';
import { artistApi } from '../services/api';
import '../styles/components/Search.css';

const Search = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get('q') || '';

  const [artists, setArtists] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(false);
  const [total, setTotal] = useState(0);

  const fetchArtists = async (searchQuery, pageNum = 1) => {
    if (!searchQuery.trim()) return;

    setIsLoading(true);
    try {
      const response = await artistApi.search(searchQuery, pageNum);
      if (response.success) {
        if (pageNum === 1) {
          setArtists(response.artists);
        } else {
          setArtists(prev => [...prev, ...response.artists]);
        }
        setTotal(response.pagination.total);
        setHasMore(response.pagination.has_more);
        setPage(pageNum);
      }
    } catch (error) {
      console.error('Erro ao buscar artistas:', error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (query) {
      fetchArtists(query, 1);
    } else {
      setArtists([]);
    }
  }, [query]);

  const handleSearch = (searchQuery) => {
    setSearchParams({ q: searchQuery });
  };

  const handleLoadMore = () => {
    if (hasMore && !isLoading) {
      fetchArtists(query, page + 1);
    }
  };

  const handleArtistSelect = (artist) => {
    // Navegar para página de reserva
    window.location.href = `/booking/${encodeURIComponent(artist.name)}?artist_id=${artist.id}`;
  };

  return (
    <div className="search-page">
      <div className="search-header">
        <h1>Buscar Artistas</h1>
        <p>Encontre o artista perfeito para seu evento</p>
      </div>

      <div className="search-container">
        <SearchBar onSearch={handleSearch} initialValue={query} />
      </div>

      {query && (
        <div className="search-results">
          <div className="results-header">
            <h2>
              {total > 0 ? `${total} artistas encontrados` : 'Nenhum artista encontrado'}
              {query && ` para "${query}"`}
            </h2>
          </div>

          <ArtistGrid
            artists={artists}
            isLoading={isLoading}
            onArtistSelect={handleArtistSelect}
          />

          {hasMore && (
            <div className="load-more">
              <button
                className="btn-secondary"
                onClick={handleLoadMore}
                disabled={isLoading}
              >
                {isLoading ? 'Carregando...' : 'Carregar Mais'}
              </button>
            </div>
          )}
        </div>
      )}

      {!query && (
        <div className="empty-search">
          <h3>Comece a buscar artistas</h3>
          <p>Digite um nome de artista, gênero ou palavra-chave para começar</p>
        </div>
      )}
    </div>
  );
};

export default Search;