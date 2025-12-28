import React, { useState, useEffect } from 'react';
import { FaList, FaFilter, FaCalendar } from 'react-icons/fa';
import BookingCard from '../components/bookings/BookingCard';
import { bookingApi } from '../services/api';
import '../styles/components/Bookings.css';

const Bookings = () => {
  const [bookings, setBookings] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [filter, setFilter] = useState('all');

  const fetchBookings = async (pageNum = 1) => {
    setIsLoading(true);
    try {
      const response = await bookingApi.getAll(pageNum);
      if (response.success) {
        setBookings(response.bookings);
        setTotalPages(response.pagination.pages);
        setPage(response.pagination.page);
      }
    } catch (error) {
      console.error('Erro ao buscar reservas:', error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const filteredBookings = bookings.filter(booking => {
    if (filter === 'all') return true;
    return booking.status === filter;
  });

  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= totalPages) {
      fetchBookings(newPage);
    }
  };

  return (
    <div className="bookings-page">
      <div className="bookings-header">
        <h1>
          <FaList />
          Minhas Reservas
        </h1>
        <p>Visualize e gerencie todas as suas reservas de artistas</p>
      </div>

      <div className="bookings-controls">
        <div className="filter-buttons">
          <button
            className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
          >
            Todos
          </button>
          <button
            className={`filter-btn ${filter === 'pending' ? 'active' : ''}`}
            onClick={() => setFilter('pending')}
          >
            Pendentes
          </button>
          <button
            className={`filter-btn ${filter === 'confirmed' ? 'active' : ''}`}
            onClick={() => setFilter('confirmed')}
          >
            Confirmados
          </button>
          <button
            className={`filter-btn ${filter === 'cancelled' ? 'active' : ''}`}
            onClick={() => setFilter('cancelled')}
          >
            Cancelados
          </button>
        </div>
      </div>

      {isLoading ? (
        <div className="loading-bookings">
          <div className="loading-spinner"></div>
          <p>Carregando reservas...</p>
        </div>
      ) : filteredBookings.length === 0 ? (
        <div className="empty-bookings">
          <FaCalendar className="empty-icon" />
          <h3>Nenhuma reserva encontrada</h3>
          <p>Você ainda não fez nenhuma reserva.</p>
          <button className="btn-primary" onClick={() => window.location.href = '/search'}>
            Reservar um Artista
          </button>
        </div>
      ) : (
        <>
          <div className="bookings-grid">
            {filteredBookings.map(booking => (
              <BookingCard key={booking.id} booking={booking} />
            ))}
          </div>

          {totalPages > 1 && (
            <div className="pagination">
              <button
                className="pagination-btn"
                onClick={() => handlePageChange(page - 1)}
                disabled={page === 1}
              >
                Anterior
              </button>
              <span className="pagination-info">
                Página {page} de {totalPages}
              </span>
              <button
                className="pagination-btn"
                onClick={() => handlePageChange(page + 1)}
                disabled={page === totalPages}
              >
                Próxima
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default Bookings;