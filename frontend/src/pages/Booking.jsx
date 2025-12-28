import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { FaArrowLeft, FaCalendar, FaUser, FaMoneyBillWave, FaMapMarkerAlt } from 'react-icons/fa';
import { toast } from 'react-hot-toast';
import { bookingApi } from '../services/api';
import '../styles/components/Booking.css';

const Booking = () => {
  const { artistName } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const artistId = queryParams.get('artist_id');

  const [formData, setFormData] = useState({
    customer_name: '',
    customer_email: '',
    customer_phone: '',
    artist_name: decodeURIComponent(artistName || ''),
    artist_id: artistId || '',
    fee: '',
    currency: 'BRL',
    event_date: '',
    event_duration: 2,
    address: '',
    city: '',
    state: '',
    notes: '',
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (artistName) {
      setFormData(prev => ({
        ...prev,
        artist_name: decodeURIComponent(artistName),
        artist_id: artistId || '',
      }));
    }
  }, [artistName, artistId]);

  const validateForm = () => {
    const newErrors = {};

    if (!formData.customer_name.trim()) {
      newErrors.customer_name = 'Nome é obrigatório';
    }

    if (!formData.artist_name.trim()) {
      newErrors.artist_name = 'Nome do artista é obrigatório';
    }

    if (!formData.event_date) {
      newErrors.event_date = 'Data do evento é obrigatória';
    } else {
      const selectedDate = new Date(formData.event_date);
      const now = new Date();
      if (selectedDate < now) {
        newErrors.event_date = 'A data do evento deve ser futura';
      }
    }

    if (formData.customer_email && !/\S+@\S+\.\S+/.test(formData.customer_email)) {
      newErrors.customer_email = 'Formato de email inválido';
    }

    if (formData.fee && parseFloat(formData.fee) <= 0) {
      newErrors.fee = 'O valor deve ser um número positivo';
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

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      toast.error('Por favor, corrija os erros no formulário');
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await bookingApi.create(formData);
      toast.success('Reserva criada com sucesso!');
      navigate(`/success?booking_id=${response.booking_id}`);
    } catch (error) {
      console.error('Erro na reserva:', error);
      toast.error(error.message || 'Falha ao criar reserva');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="booking-page">
      <div className="booking-container">
        <button className="back-button" onClick={() => navigate(-1)}>
          <FaArrowLeft />
          Voltar
        </button>

        <div className="booking-header">
          <h1>Reservar um Artista</h1>
          <p>Preencha o formulário abaixo para reservar seu artista</p>
        </div>

        <form onSubmit={handleSubmit} className="booking-form">
          <div className="form-section">
            <h2 className="section-title">
              <FaUser />
              Suas Informações
            </h2>

            <div className="form-group">
              <label htmlFor="customer_name">Nome Completo *</label>
              <input
                type="text"
                id="customer_name"
                name="customer_name"
                value={formData.customer_name}
                onChange={handleChange}
                className={errors.customer_name ? 'error' : ''}
                placeholder="Digite seu nome completo"
              />
              {errors.customer_name && <span className="error-message">{errors.customer_name}</span>}
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="customer_email">Email</label>
                <input
                  type="email"
                  id="customer_email"
                  name="customer_email"
                  value={formData.customer_email}
                  onChange={handleChange}
                  className={errors.customer_email ? 'error' : ''}
                  placeholder="seu.email@exemplo.com"
                />
                {errors.customer_email && <span className="error-message">{errors.customer_email}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="customer_phone">Telefone</label>
                <input
                  type="tel"
                  id="customer_phone"
                  name="customer_phone"
                  value={formData.customer_phone}
                  onChange={handleChange}
                  placeholder="(11) 99999-9999"
                />
              </div>
            </div>
          </div>

          <div className="form-section">
            <h2 className="section-title">
              <FaUser />
              Informações do Artista
            </h2>

            <div className="form-group">
              <label htmlFor="artist_name">Nome do Artista *</label>
              <input
                type="text"
                id="artist_name"
                name="artist_name"
                value={formData.artist_name}
                onChange={handleChange}
                className={errors.artist_name ? 'error' : ''}
                placeholder="Digite o nome do artista"
                readOnly={!!artistName}
              />
              {errors.artist_name && <span className="error-message">{errors.artist_name}</span>}
            </div>
          </div>

          <div className="form-section">
            <h2 className="section-title">
              <FaCalendar />
              Detalhes do Evento
            </h2>

            <div className="form-group">
              <label htmlFor="event_date">Data e Hora do Evento *</label>
              <input
                type="datetime-local"
                id="event_date"
                name="event_date"
                value={formData.event_date}
                onChange={handleChange}
                className={errors.event_date ? 'error' : ''}
              />
              {errors.event_date && <span className="error-message">{errors.event_date}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="event_duration">Duração (horas)</label>
              <select
                id="event_duration"
                name="event_duration"
                value={formData.event_duration}
                onChange={handleChange}
              >
                {[1, 2, 3, 4, 5, 6, 7, 8].map(hours => (
                  <option key={hours} value={hours}>{hours} hora{hours > 1 ? 's' : ''}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="form-section">
            <h2 className="section-title">
              <FaMoneyBillWave />
              Detalhes Financeiros
            </h2>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="fee">Valor do Artista (opcional)</label>
                <div className="input-with-currency">
                  <select
                    name="currency"
                    value={formData.currency}
                    onChange={handleChange}
                    className="currency-select"
                  >
                    <option value="BRL">BRL (R$)</option>
                    <option value="USD">USD ($)</option>
                    <option value="EUR">EUR (€)</option>
                  </select>
                  <input
                    type="number"
                    id="fee"
                    name="fee"
                    value={formData.fee}
                    onChange={handleChange}
                    className={errors.fee ? 'error' : ''}
                    placeholder="0.00"
                    min="0"
                    step="0.01"
                  />
                </div>
                {errors.fee && <span className="error-message">{errors.fee}</span>}
              </div>
            </div>
          </div>

          <div className="form-section">
            <h2 className="section-title">
              <FaMapMarkerAlt />
              Local do Evento
            </h2>

            <div className="form-group">
              <label htmlFor="address">Endereço</label>
              <input
                type="text"
                id="address"
                name="address"
                value={formData.address}
                onChange={handleChange}
                placeholder="Endereço, nome do local"
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="city">Cidade</label>
                <input
                  type="text"
                  id="city"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  placeholder="Cidade"
                />
              </div>

              <div className="form-group">
                <label htmlFor="state">Estado</label>
                <input
                  type="text"
                  id="state"
                  name="state"
                  value={formData.state}
                  onChange={handleChange}
                  placeholder="Estado"
                />
              </div>
            </div>
          </div>

          <div className="form-section">
            <div className="form-group">
              <label htmlFor="notes">Observações Adicionais</label>
              <textarea
                id="notes"
                name="notes"
                value={formData.notes}
                onChange={handleChange}
                placeholder="Requisitos especiais, notas para o artista ou outros detalhes..."
                rows="4"
              />
            </div>
          </div>

          <div className="form-actions">
            <button type="button" className="btn-secondary" onClick={() => navigate(-1)}>
              Cancelar
            </button>
            <button type="submit" className="btn-primary" disabled={isSubmitting}>
              {isSubmitting ? 'Criando Reserva...' : 'Criar Reserva'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Booking;