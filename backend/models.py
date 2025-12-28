from datetime import datetime
from backend.database import db

class Artist(db.Model):
    __tablename__ = 'artists'
    
    id = db.Column(db.Integer, primary_key=True)
    spotify_id = db.Column(db.String(100), unique=True)
    name = db.Column(db.String(200), nullable=False)
    genres = db.Column(db.String(500))
    popularity = db.Column(db.Integer)
    image_url = db.Column(db.String(500))
    followers = db.Column(db.Integer)
    spotify_url = db.Column(db.String(500))
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    
    bookings = db.relationship('Booking', backref='artist', lazy=True)
    
    def to_dict(self):
        return {
            'id': self.spotify_id,
            'name': self.name,
            'genres': self.genres.split(',') if self.genres else [],
            'popularity': self.popularity,
            'image': self.image_url,
            'followers': self.followers,
            'spotify_url': self.spotify_url
        }

class Booking(db.Model):
    __tablename__ = 'bookings'
    
    id = db.Column(db.Integer, primary_key=True)
    customer_name = db.Column(db.String(200), nullable=False)
    customer_email = db.Column(db.String(200))
    customer_phone = db.Column(db.String(20))
    artist_name = db.Column(db.String(200), nullable=False)
    artist_id = db.Column(db.Integer, db.ForeignKey('artists.id'))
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
            'artist_image': self.artist.image_url if self.artist else None,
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