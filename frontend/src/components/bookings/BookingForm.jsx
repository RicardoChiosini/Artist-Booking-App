import React, { useState } from 'react';
import DatePicker from 'react-datepicker';
import "react-datepicker/dist/react-datepicker.css";
import { 
  FaUser, 
  FaCalendarAlt, 
  FaMoneyBillWave, 
  FaMapMarkerAlt, 
  FaPhone, 
  FaEnvelope, 
  FaClock,
  FaPaperPlane,
  FaTimes
} from 'react-icons/fa';
import '../../styles/components/BookingForm.css';

const BookingForm = ({ artistName, artistId, onSubmit, isSubmitting }) => {
  const [formData, setFormData] = useState({
    customer_name: '',
    customer_email: '',
    customer_phone: '',
    artist_name: artistName || '',
    artist_id: artistId || '',
    fee: '',
    currency: 'BRL',
    event_date: new Date(),
    event_duration: 2,
    address: '',
    city: '',
    state: '',
    zip_code: '',
    notes: ''
  });

  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};

    if (!formData.customer_name.trim()) {
      newErrors.customer_name = 'Name is required';
    }

    if (!formData.artist_name.trim()) {
      newErrors.artist_name = 'Artist name is required';
    }

    if (!formData.event_date) {
      newErrors.event_date = 'Event date is required';
    } else if (new Date(formData.event_date) < new Date()) {
      newErrors.event_date = 'Event date must be in the future';
    }

    if (formData.customer_email && !/\S+@\S+\.\S+/.test(formData.customer_email)) {
      newErrors.customer_email = 'Invalid email format';
    }

    if (formData.fee && parseFloat(formData.fee) <= 0) {
      newErrors.fee = 'Fee must be a positive number';
    }

    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: undefined }));
    }
  };

  const handleDateChange = (date) => {
    setFormData(prev => ({ ...prev, event_date: date }));
    if (errors.event_date) {
      setErrors(prev => ({ ...prev, event_date: undefined }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return false;
    }

    const formattedData = {
      ...formData,
      event_date: formData.event_date.toISOString()
    };

    onSubmit(formattedData);
  };

  return (
    <div className="booking-form">
      <div className="form-header">
        <h2 className="form-title">Ambum do Artista</h2>
        <p className="form-subtitle">Preencha o formulário para reservar {artistName}</p>
      </div>

      <form onSubmit={handleSubmit}>
        {/* Customer Information */}
        <div className="form-section">
          <h3 className="section-title">
            <FaUser className="section-icon" />
            <span>Suas Informações</span>
          </h3>

          <div className="form-group">
            <label htmlFor="customer_name" className="form-label">
              Nome Completo *
            </label>
            <input
              type="text"
              id="customer_name"
              name="customer_name"
              value={formData.customer_name}
              onChange={handleChange}
              className={`form-input ${errors.customer_name ? 'error' : ''}`}
              placeholder="Insira seu nome completo"
            />
            {errors.customer_name && (
              <div className="error-message">
                <FaTimes /> {errors.customer_name}
              </div>
            )}
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="customer_email" className="form-label">
                Endereço de Email
              </label>
              <div className="input-with-icon">
                <FaEnvelope className="input-icon" />
                <input
                  type="email"
                  id="customer_email"
                  name="customer_email"
                  value={formData.customer_email}
                  onChange={handleChange}
                  className={`form-input ${errors.customer_email ? 'error' : ''}`}
                  placeholder="seu.email@exemplo.com"
                />
              </div>
              {errors.customer_email && (
                <div className="error-message">
                  <FaTimes /> {errors.customer_email}
                </div>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="customer_phone" className="form-label">
                Numero de Telefone
              </label>
              <div className="input-with-icon">
                <FaPhone className="input-icon" />
                <input
                  type="tel"
                  id="customer_phone"
                  name="customer_phone"
                  value={formData.customer_phone}
                  onChange={handleChange}
                  className="form-input"
                  placeholder="(11) 99999-9999"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Event Details */}
        <div className="form-section">
          <h3 className="section-title">
            <FaCalendarAlt className="section-icon" />
            <span>Detalhes do Evento</span>
          </h3>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="event_date" className="form-label">
                Data e Horário do Evento *
              </label>
              <div className="datepicker-wrapper">
                <FaCalendarAlt className="datepicker-icon" />
                <DatePicker
                  selected={formData.event_date}
                  onChange={handleDateChange}
                  showTimeSelect
                  dateFormat="MMMM d, yyyy h:mm aa"
                  className={`form-input ${errors.event_date ? 'error' : ''}`}
                  minDate={new Date()}
                />
              </div>
              {errors.event_date && (
                <div className="error-message">
                  <FaTimes /> {errors.event_date}
                </div>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="event_duration" className="form-label">
                Duração (horas)
              </label>
              <div className="input-with-icon">
                <FaClock className="input-icon" />
                <select
                  id="event_duration"
                  name="event_duration"
                  value={formData.event_duration}
                  onChange={handleChange}
                  className="form-input"
                >
                  {[1, 2, 3, 4, 5, 6, 7, 8].map(hours => (
                    <option key={hours} value={hours}>
                      {hours} hora{hours > 1 ? 's' : ''}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Financial Details */}
        <div className="form-section">
          <h3 className="section-title">
            <FaMoneyBillWave className="section-icon" />
            <span>Detalhes Financeiros</span>
          </h3>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="fee" className="form-label">
                Taxa de Artista (opcional)
              </label>
              <div className="input-with-currency">
                <span className="currency-symbol">R$</span>
                <input
                  type="number"
                  id="fee"
                  name="fee"
                  value={formData.fee}
                  onChange={handleChange}
                  className={`form-input ${errors.fee ? 'error' : ''}`}
                  placeholder="0.00"
                  min="0"
                  step="0.01"
                />
              </div>
              {errors.fee && (
                <div className="error-message">
                  <FaTimes /> {errors.fee}
                </div>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="currency" className="form-label">
                Currency
              </label>
              <select
                id="currency"
                name="currency"
                value={formData.currency}
                onChange={handleChange}
                className="form-input"
              >
                <option value="BRL">BRL (R$)</option>
                <option value="USD">USD ($)</option>
                <option value="EUR">EUR (€)</option>
              </select>
            </div>
          </div>
        </div>

        {/* Location Details */}
        <div className="form-section">
          <h3 className="section-title">
            <FaMapMarkerAlt className="section-icon" />
            <span>Localização do Evento</span>
          </h3>

          <div className="form-group">
            <label htmlFor="address" className="form-label">
              Endereço
            </label>
            <div className="input-with-icon">
              <FaMapMarkerAlt className="input-icon" />
              <input
                type="text"
                id="address"
                name="address"
                value={formData.address}
                onChange={handleChange}
                className="form-input"
                placeholder="Endereço da rua"
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="city" className="form-label">
                Cidade
              </label>
              <input
                type="text"
                id="city"
                name="city"
                value={formData.city}
                onChange={handleChange}
                className="form-input"
                placeholder="Cidade"
              />
            </div>

            <div className="form-group">
              <label htmlFor="state" className="form-label">
                Estado
              </label>
              <input
                type="text"
                id="state"
                name="state"
                value={formData.state}
                onChange={handleChange}
                className="form-input"
                placeholder="Estado"
              />
            </div>

            <div className="form-group">
              <label htmlFor="zip_code" className="form-label">
                CEP
              </label>
              <input
                type="text"
                id="zip_code"
                name="zip_code"
                value={formData.zip_code}
                onChange={handleChange}
                className="form-input"
                placeholder="CEP"
              />
            </div>
          </div>
        </div>

        {/* Additional Notes */}
        <div className="form-section">
          <div className="form-group">
            <label htmlFor="notes" className="form-label">
              Informações Adicionais
            </label>
            <textarea
              id="notes"
              name="notes"
              value={formData.notes}
              onChange={handleChange}
              className="form-textarea"
              placeholder="Algum requerimento ou nota adicional do artista..."
              rows="4"
            />
          </div>
        </div>

        <div className="form-actions">
          <button
            type="submit"
            className="btn-primary submit-btn"
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <>
                <div className="spinner"></div>
                <span>Processando...</span>
              </>
            ) : (
              <>
                <FaPaperPlane />
                <span>Requisição Arquivada</span>
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default BookingForm;