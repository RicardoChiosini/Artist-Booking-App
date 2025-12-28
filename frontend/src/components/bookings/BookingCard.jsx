import React from 'react';
import { FaCalendar, FaMapMarkerAlt, FaMoneyBillWave, FaUser } from 'react-icons/fa';
import { formatDate, formatCurrency } from '../../utils/formatters';
import '../../styles/components/BookingCard.css';

const BookingCard = ({ booking }) => {
  const statusColors = {
    pending: 'var(--warning)',
    confirmed: 'var(--success)',
    cancelled: 'var(--error)',
    completed: 'var(--info)',
  };

  return (
    <div className="booking-card">
      <div className="booking-header">
        <div className="booking-artist">
          {booking.artist_image ? (
            <img src={booking.artist_image} alt={booking.artist_name} className="artist-avatar" />
          ) : (
            <div className="artist-avatar placeholder">
              <FaUser />
            </div>
          )}
          <div className="artist-info">
            <h4 className="artist-name">{booking.artist_name}</h4>
            <span className="booking-id">#{booking.id}</span>
          </div>
        </div>
        <div className="booking-status">
          <span
            className="status-badge"
            style={{ backgroundColor: statusColors[booking.status] || statusColors.pending }}
          >
            {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
          </span>
        </div>
      </div>

      <div className="booking-details">
        <div className="detail-row">
          <FaUser className="detail-icon" />
          <span className="detail-label">Cliente:</span>
          <span className="detail-value">{booking.customer_name}</span>
        </div>

        <div className="detail-row">
          <FaCalendar className="detail-icon" />
          <span className="detail-label">Data do Evento:</span>
          <span className="detail-value">{formatDate(booking.event_date)}</span>
        </div>

        {booking.address && (
          <div className="detail-row">
            <FaMapMarkerAlt className="detail-icon" />
            <span className="detail-label">Localização:</span>
            <span className="detail-value">{booking.address}</span>
          </div>
        )}

        {booking.fee && (
          <div className="detail-row">
            <FaMoneyBillWave className="detail-icon" />
            <span className="detail-label">Entrada:</span>
            <span className="detail-value fee">{formatCurrency(booking.fee, booking.currency)}</span>
          </div>
        )}
      </div>

      <div className="booking-footer">
        <span className="booking-date">
          Booked on {formatDate(booking.created_at, { weekday: undefined, hour: undefined, minute: undefined })}
        </span>
        <div className="booking-actions">
          <button className="btn-secondary btn-sm">Veja Detalhes</button>
          <button className="btn-primary btn-sm">Contato</button>
        </div>
      </div>
    </div>
  );
};

export default BookingCard;