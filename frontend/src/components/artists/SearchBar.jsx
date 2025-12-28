import React, { useState, useEffect, useRef } from 'react';
import { FaSearch, FaTimes, FaMicrophone } from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';
import '../../styles/components/SearchBar.css';

const SearchBar = ({ onSearch, initialValue = '', placeholder = "Search artists..." }) => {
  const [query, setQuery] = useState(initialValue);
  const [isFocused, setIsFocused] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const inputRef = useRef(null);
  
  // Popular search suggestions
  const suggestions = [
    'Pop', 'Rock', 'Hip Hop', 'Sertanejo', 'Funk',
    'Samba', 'MPB', 'Jazz', 'Electronic', 'Reggae'
  ];
  
  useEffect(() => {
    const timer = setTimeout(() => {
      if (query.trim() && query !== initialValue) {
        onSearch(query);
      }
    }, 500);
    
    return () => clearTimeout(timer);
  }, [query, onSearch, initialValue]);
  
  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query);
    }
  };
  
  const clearSearch = () => {
    setQuery('');
    onSearch('');
    inputRef.current?.focus();
  };
  
  const handleSuggestionClick = (suggestion) => {
    setQuery(suggestion);
    onSearch(suggestion);
  };
  
  const toggleVoiceSearch = () => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      setIsListening(!isListening);
      
      if (!isListening) {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        const recognition = new SpeechRecognition();
        
        recognition.lang = 'pt-BR';
        recognition.continuous = false;
        recognition.interimResults = false;
        
        recognition.onresult = (event) => {
          const transcript = event.results[0][0].transcript;
          setQuery(transcript);
          onSearch(transcript);
          setIsListening(false);
        };
        
        recognition.onerror = () => {
          setIsListening(false);
        };
        
        recognition.start();
      }
    }
  };
  
  return (
    <div className="search-container">
      <form onSubmit={handleSubmit} className="search-form">
        <div className={`search-input-wrapper ${isFocused ? 'focused' : ''}`}>
          <FaSearch className="search-icon" />
          
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setTimeout(() => setIsFocused(false), 200)}
            placeholder={placeholder}
            className="search-input"
            aria-label="Search artists"
          />
          
          {query && (
            <button
              type="button"
              onClick={clearSearch}
              className="clear-btn"
              aria-label="Clear search"
            >
              <FaTimes />
            </button>
          )}
          
          <button
            type="button"
            onClick={toggleVoiceSearch}
            className={`voice-btn ${isListening ? 'listening' : ''}`}
            aria-label="Voice search"
          >
            <FaMicrophone />
            {isListening && <span className="pulse-ring"></span>}
          </button>
        </div>
        
        <button 
          type="submit" 
          className="search-submit-btn"
          disabled={!query.trim()}
        >
          Pesquise
        </button>
      </form>
      
      {/* Suggestions */}
      <AnimatePresence>
        {isFocused && !query && (
          <motion.div 
            className="search-suggestions"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
          >
            <div className="suggestions-header">
              <span>Pesquisas Populares</span>
            </div>
            
            <div className="suggestions-list">
              {suggestions.map((suggestion) => (
                <button
                  key={suggestion}
                  type="button"
                  onClick={() => handleSuggestionClick(suggestion)}
                  className="suggestion-item"
                >
                  <FaSearch />
                  <span>{suggestion}</span>
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default SearchBar;