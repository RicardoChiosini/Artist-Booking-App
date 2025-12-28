"""
Spotify Artist Booking API - Flask Backend
"""

from flask import Flask, request, jsonify, send_from_directory
from flask_cors import CORS
from flask_sqlalchemy import SQLAlchemy
from datetime import datetime, timedelta
import os
import math
from dotenv import load_dotenv
from spotify_service import SpotifyService

load_dotenv()

app = Flask(__name__, static_folder='../frontend/dist')

# Configurações
app.config['SECRET_KEY'] = os.getenv('SECRET_KEY', 'dev-secret-key')
app.config['SQLALCHEMY_DATABASE_URI'] = os.getenv('DATABASE_URL', 'sqlite:///bookings.db')
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
app.config['SPOTIFY_CLIENT_ID'] = os.getenv('SPOTIFY_CLIENT_ID')
app.config['SPOTIFY_CLIENT_SECRET'] = os.getenv('SPOTIFY_CLIENT_SECRET')

CORS(app)
db = SQLAlchemy(app)

# Models
class Artist(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    spotify_id = db.Column(db.String(100), unique=True)
    name = db.Column(db.String(200), nullable=False)
    genres = db.Column(db.String(500))
    popularity = db.Column(db.Integer)
    image_url = db.Column(db.String(500))
    followers = db.Column(db.Integer)
    spotify_url = db.Column(db.String(500))
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

    def to_dict(self):
        return {
            'id': self.spotify_id,
            'name': self.name,
            'genres': self.genres.split(',') if self.genres else [],
            'popularity': self.popularity,
            'image': self.image_url,
            'spotify_url': self.spotify_url,
            'followers': self.followers
        }

class Booking(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    customer_name = db.Column(db.String(200), nullable=False)
    customer_email = db.Column(db.String(200))
    customer_phone = db.Column(db.String(20))
    artist_name = db.Column(db.String(200), nullable=False)
    artist_id = db.Column(db.String(100))  # Spotify ID
    fee = db.Column(db.Float)
    currency = db.Column(db.String(3), default='BRL')
    event_date = db.Column(db.DateTime, nullable=False)
    event_duration = db.Column(db.Integer, default=2)
    address = db.Column(db.String(500))
    city = db.Column(db.String(100))
    state = db.Column(db.String(100))
    notes = db.Column(db.Text)
    status = db.Column(db.String(50), default='pending')
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    
    def to_dict(self):
        return {
            'id': self.id,
            'customer_name': self.customer_name,
            'customer_email': self.customer_email,
            'customer_phone': self.customer_phone,
            'artist_name': self.artist_name,
            'artist_id': self.artist_id,
            'fee': self.fee,
            'currency': self.currency,
            'event_date': self.event_date.isoformat(),
            'event_duration': self.event_duration,
            'address': self.address,
            'city': self.city,
            'state': self.state,
            'notes': self.notes,
            'status': self.status,
            'created_at': self.created_at.isoformat()
        }

# Inicializar Spotify Service
spotify_service = SpotifyService(
    app.config['SPOTIFY_CLIENT_ID'],
    app.config['SPOTIFY_CLIENT_SECRET']
)

# Rotas API
@app.route('/api/health')
def health():
    return jsonify({'status': 'healthy', 'timestamp': datetime.utcnow().isoformat()})

@app.route('/api/artists/search', methods=['GET'])
def search_artists():
    try:
        query = request.args.get('q', '').strip()
        page = int(request.args.get('page', 1))
        limit = int(request.args.get('limit', 20))
        
        if not query:
            return jsonify({
                'success': False,
                'error': 'Search query is required',
                'artists': [],
                'pagination': {
                    'page': page,
                    'limit': limit,
                    'total': 0,
                    'pages': 0,
                    'has_more': False
                }
            })
        
        # Calcular offset para paginação do Spotify
        offset = (page - 1) * limit
        
        # Buscar artistas no Spotify
        result = spotify_service.search_artists(query, limit, offset)
        
        if 'error' in result:
            return jsonify({
                'success': False,
                'error': result['error'],
                'artists': [],
                'pagination': {
                    'page': page,
                    'limit': limit,
                    'total': 0,
                    'pages': 0,
                    'has_more': False
                }
            })
        
        artists = result.get('artists', [])
        total = result.get('total', 0)
        
        # Calcular paginação
        pages = math.ceil(total / limit) if total > 0 else 0
        has_more = (page * limit) < total
        
        return jsonify({
            'success': True,
            'artists': artists,
            'pagination': {
                'page': page,
                'limit': limit,
                'total': total,
                'pages': pages,
                'has_more': has_more
            }
        })
        
    except Exception as e:
        print(f"Error in search_artists: {e}")
        return jsonify({
            'success': False,
            'error': str(e),
            'artists': [],
            'pagination': {
                'page': 1,
                'limit': 20,
                'total': 0,
                'pages': 0,
                'has_more': False
            }
        }), 500

@app.route('/api/artists/trending', methods=['GET'])
def trending_artists():
    try:
        limit = int(request.args.get('limit', 10))
        
        result = spotify_service.get_trending_artists(limit)
        
        if 'error' in result:
            return jsonify({
                'success': False,
                'error': result['error'],
                'artists': []
            })
        
        return jsonify({
            'success': True,
            'artists': result.get('artists', [])
        })
        
    except Exception as e:
        print(f"Error in trending_artists: {e}")
        return jsonify({
            'success': False,
            'error': str(e),
            'artists': []
        }), 500

@app.route('/api/bookings', methods=['GET'])
def get_bookings():
    try:
        page = int(request.args.get('page', 1))
        per_page = int(request.args.get('per_page', 10))
        
        # Calcular paginação
        offset = (page - 1) * per_page
        total = Booking.query.count()
        
        bookings = Booking.query\
            .order_by(Booking.created_at.desc())\
            .offset(offset)\
            .limit(per_page)\
            .all()
        
        pages = math.ceil(total / per_page) if total > 0 else 0
        
        return jsonify({
            'success': True,
            'bookings': [booking.to_dict() for booking in bookings],
            'pagination': {
                'page': page,
                'per_page': per_page,
                'total': total,
                'pages': pages
            }
        })
        
    except Exception as e:
        print(f"Error in get_bookings: {e}")
        return jsonify({
            'success': False,
            'error': str(e),
            'bookings': []
        }), 500

@app.route('/api/bookings', methods=['POST'])
def create_booking():
    try:
        data = request.get_json()
        
        # Validação
        required_fields = ['customer_name', 'artist_name', 'event_date']
        for field in required_fields:
            if not data.get(field):
                return jsonify({
                    'success': False,
                    'error': f'Missing required field: {field}'
                }), 400
        
        # Converter data do evento
        event_date = datetime.fromisoformat(data['event_date'].replace('Z', '+00:00'))
        
        # Criar booking
        booking = Booking(
            customer_name=data['customer_name'],
            customer_email=data.get('customer_email'),
            customer_phone=data.get('customer_phone'),
            artist_name=data['artist_name'],
            artist_id=data.get('artist_id'),
            fee=data.get('fee'),
            currency=data.get('currency', 'BRL'),
            event_date=event_date,
            event_duration=data.get('event_duration', 2),
            address=data.get('address'),
            city=data.get('city'),
            state=data.get('state'),
            notes=data.get('notes')
        )
        
        db.session.add(booking)
        db.session.commit()
        
        return jsonify({
            'success': True,
            'message': 'Booking created successfully',
            'booking_id': booking.id,
            'booking': booking.to_dict()
        }), 201
        
    except Exception as e:
        db.session.rollback()
        print(f"Error in create_booking: {e}")
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

@app.route('/api/bookings/<int:booking_id>', methods=['GET'])
def get_booking(booking_id):
    try:
        booking = Booking.query.get(booking_id)
        
        if not booking:
            return jsonify({
                'success': False,
                'error': 'Booking not found'
            }), 404
        
        return jsonify({
            'success': True,
            'booking': booking.to_dict()
        })
        
    except Exception as e:
        print(f"Error in get_booking: {e}")
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

# Serve React app para produção
@app.route('/', defaults={'path': ''})
@app.route('/<path:path>')
def serve(path):
    if path and os.path.exists(os.path.join(app.static_folder, path)):
        return send_from_directory(app.static_folder, path)
    return send_from_directory(app.static_folder, 'index.html')

if __name__ == '__main__':
    with app.app_context():
        db.create_all()
    app.run(debug=True, host='0.0.0.0', port=5000)