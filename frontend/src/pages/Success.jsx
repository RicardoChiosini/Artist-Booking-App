import React, { useEffect, useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { FaCheckCircle, FaCalendarCheck, FaShareAlt, FaPrint, FaArrowLeft } from 'react-icons/fa';
import { motion } from 'framer-motion';
import { toast } from 'react-hot-toast';
import { bookingApi } from '../services/api';
import '../styles/components/Success.css';

const Success = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const bookingId = searchParams.get('booking_id');
  
  const [booking, setBooking] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  
  useEffect(() => {
    if (bookingId) {
      fetchBookingDetails();
    }
  }, [bookingId]);
  
  const fetchBookingDetails = async () => {
    setIsLoading(true);
    try {
      const response = await bookingApi.get(parseInt(bookingId));
      if (response.success) {
        setBooking(response.booking);
      }
    } catch (error) {
      toast.error('Falha ao carregar detalhes da reserva');
    } finally {
      setIsLoading(false);
    }
  };
  
  const handlePrint = () => {
    window.print();
  };
  
  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: 'Confirmação de Reserva de Artista',
        text: `Acabei de reservar ${booking?.artist_name} para meu evento!`,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      toast.success('Link copiado para a área de transferência!');
    }
  };
  
  if (isLoading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Carregando detalhes da reserva...</p>
      </div>
    );
  }
  
  return (
    <motion.div
      className="success-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="success-container">
        {/* Cabeçalho de Sucesso */}
        <div className="success-header">
          <motion.div
            className="success-icon"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 200, delay: 0.2 }}
          >
            <FaCheckCircle />
          </motion.div>
          
          <h1 className="success-title">Reserva Confirmada!</h1>
          <p className="success-subtitle">
            Seu artista foi reservado com sucesso. Enviaremos um email de confirmação em breve.
          </p>
          
          {booking && (
            <div className="booking-reference">
              <span className="reference-label">ID da Reserva:</span>
              <span className="reference-value">#{booking.id}</span>
            </div>
          )}
        </div>
        
        {/* Detalhes da Reserva */}
        {booking && (
          <motion.div
            className="booking-details"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <h2 className="details-title">
              <FaCalendarCheck />
              <span>Detalhes da Reserva</span>
            </h2>
            
            <div className="details-grid">
              <div className="detail-item">
                <span className="detail-label">Artista</span>
                <span className="detail-value highlight">{booking.artist_name}</span>
              </div>
              
              <div className="detail-item">
                <span className="detail-label">Cliente</span>
                <span className="detail-value">{booking.customer_name}</span>
              </div>
              
              <div className="detail-item">
                <span className="detail-label">Data do Evento</span>
                <span className="detail-value">
                  {new Date(booking.event_date).toLocaleDateString('pt-BR', {
                    weekday: 'long',
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit'
                  })}
                </span>
              </div>
              
              {booking.fee && (
                <div className="detail-item">
                  <span className="detail-label">Valor</span>
                  <span className="detail-value fee">
                    {new Intl.NumberFormat('pt-BR', {
                      style: 'currency',
                      currency: booking.currency || 'BRL'
                    }).format(booking.fee)}
                  </span>
                </div>
              )}
              
              {booking.address && (
                <div className="detail-item full-width">
                  <span className="detail-label">Localização</span>
                  <span className="detail-value">{booking.address}</span>
                </div>
              )}
              
              <div className="detail-item">
                <span className="detail-label">Status</span>
                <span className={`status-badge ${booking.status}`}>
                  {booking.status === 'pending' ? 'Pendente' : 
                   booking.status === 'confirmed' ? 'Confirmado' : 
                   booking.status === 'cancelled' ? 'Cancelado' : booking.status}
                </span>
              </div>
              
              <div className="detail-item">
                <span className="detail-label">Data da Reserva</span>
                <span className="detail-value">
                  {new Date(booking.created_at).toLocaleDateString('pt-BR')}
                </span>
              </div>
            </div>
          </motion.div>
        )}
        
        {/* Próximos Passos */}
        <div className="next-steps">
          <h3 className="steps-title">E Agora?</h3>
          <div className="steps-list">
            <div className="step">
              <div className="step-number">1</div>
              <div className="step-content">
                <h4>Email de Confirmação</h4>
                <p>Você receberá um email de confirmação em até 24 horas com todos os detalhes.</p>
              </div>
            </div>
            <div className="step">
              <div className="step-number">2</div>
              <div className="step-content">
                <h4>Contato com o Artista</h4>
                <p>Nossa equipe conectará você com o gerente do artista para discutir detalhes do evento.</p>
              </div>
            </div>
            <div className="step">
              <div className="step-number">3</div>
              <div className="step-content">
                <h4>Contrato & Pagamento</h4>
                <p>Enviaremos o contrato e detalhes de pagamento para sua revisão.</p>
              </div>
            </div>
          </div>
        </div>
        
        {/* Ações */}
        <div className="action-buttons">
          <button
            onClick={() => navigate('/bookings')}
            className="btn-secondary"
          >
            <FaArrowLeft />
            <span>Ver Todas as Reservas</span>
          </button>
          
          <div className="action-group">
            <button onClick={handleShare} className="btn-outline">
              <FaShareAlt />
              <span>Compartilhar</span>
            </button>
            <button onClick={handlePrint} className="btn-outline">
              <FaPrint />
              <span>Imprimir</span>
            </button>
            <button onClick={() => navigate('/')} className="btn-primary">
              <span>Reservar Outro Artista</span>
            </button>
          </div>
        </div>
        
        {/* Suporte */}
        <div className="support-section">
          <p className="support-text">
            Precisa de ajuda? Entre em contato com nossa equipe de suporte em{' '}
            <a href="mailto:support@artistbooking.com">support@artistbooking.com</a>
            {' '}ou ligue para{' '}
            <a href="tel:+5511999999999">(11) 99999-9999</a>
          </p>
        </div>
      </div>
    </motion.div>
  );
};

export default Success;