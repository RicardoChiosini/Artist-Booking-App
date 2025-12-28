import React from 'react';
import { FaSpotify, FaGithub, FaTwitter, FaInstagram } from 'react-icons/fa';
import '../../styles/components/Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <div className="footer-logo">
            <FaSpotify className="logo-icon" />
            <span className="logo-text">ArtistBooking</span>
          </div>
          <p className="footer-description">
            Reserve artistas incríveis para seus eventos com o poder do Spotify.
          </p>
          <div className="social-links">
            <a href="#" aria-label="GitHub">
              <FaGithub />
            </a>
            <a href="#" aria-label="Twitter">
              <FaTwitter />
            </a>
            <a href="#" aria-label="Instagram">
              <FaInstagram />
            </a>
          </div>
        </div>

        <div className="footer-section">
          <h3 className="footer-heading">Links Rápidos</h3>
          <ul className="footer-links">
            <li><a href="/">Início</a></li>
            <li><a href="/search">Buscar Artistas</a></li>
            <li><a href="/bookings">Minhas Reservas</a></li>
            <li><a href="/about">Sobre Nós</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h3 className="footer-heading">Legal</h3>
          <ul className="footer-links">
            <li><a href="/privacy">Política de Privacidade</a></li>
            <li><a href="/terms">Termos de Serviço</a></li>
            <li><a href="/cookies">Política de Cookies</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h3 className="footer-heading">Contato</h3>
          <ul className="footer-links">
            <li>contato@artistbooking.com</li>
            <li>+55 (11) 99999-9999</li>
            <li>São Paulo, Brasil</li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} ArtistBooking. Todos os direitos reservados.</p>
        <p>Este projeto utiliza a API do Spotify e é para fins educacionais.</p>
      </div>
    </footer>
  );
};

export default Footer;