import { Calendar, MapPin, Clock } from 'lucide-react';
import { useState } from 'react';
import './Events.css';

export default function Events() {
  const [activeTab, setActiveTab] = useState('upcoming');

  const upcomingEvents = [
    {
      id: 1,
      title: 'Youth Week of Prayer',
      date: 'May 15 - May 22, 2026',
      time: '6:00 PM Daily',
      location: 'UNIMA Great Hall',
      description: 'A dedicated week for the youth to seek God through prayer, worship, and inspiring messages.',
      image: 'https://images.unsplash.com/photo-1544427920-c49ccfb85579?auto=format&fit=crop&w=800&q=80',
    },
    {
      id: 2,
      title: 'Sabbath Worship Service',
      date: 'Every Saturday',
      time: '9:00 AM - 12:30 PM',
      location: 'LT1',
      description: 'Join us for our weekly Sabbath school and divine service.',
      image: 'https://images.unsplash.com/photo-1438032005730-c779502df39b?auto=format&fit=crop&w=800&q=80',
    },
    {
      id: 3,
      title: 'Charity',
      date: 'June 5, 2026',
      time: '2:00 PM',
      location: 'Zomba Central Hospital',
      description: 'Visiting the sick and sharing the love of Christ through donations and prayers.',
      image: 'https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?auto=format&fit=crop&w=800&q=80',
    }
  ];

  const pastEvents = [
    {
      id: 4,
      title: 'Annual Camp Meeting 2025',
      date: 'August 2025',
      time: 'All Week',
      location: 'Lake Malawi Shores',
      description: 'A transformative week of spiritual revival and fellowship.',
      image: 'https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=800&q=80',
    },
    {
      id: 5,
      title: 'Choir Music Festival',
      date: 'December 2025',
      time: '3:00 PM',
      location: 'UNIMA Great Hall',
      description: 'An evening of majestic praise featuring all church choirs.',
      image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=800&q=80',
    }
  ];

  const eventsToShow = activeTab === 'upcoming' ? upcomingEvents : pastEvents;

  return (
    <div className="section container animate-fade-in">
      <div className="text-center mb-5">
        <h1 className="heading-lg">Events</h1>
        <p className="text-muted" style={{ maxWidth: '600px', margin: '0 auto' }}>
          Discover what's happening at UNIMA SDA Church and explore our past memorable gatherings.
        </p>
      </div>

      <div className="tabs">
        <button 
          className={`tab-btn ${activeTab === 'upcoming' ? 'active' : ''}`}
          onClick={() => setActiveTab('upcoming')}
        >
          Upcoming Events
        </button>
        <button 
          className={`tab-btn ${activeTab === 'past' ? 'active' : ''}`}
          onClick={() => setActiveTab('past')}
        >
          Past Events
        </button>
      </div>

      <div className="events-grid">
        {eventsToShow.map(event => (
          <div key={event.id} className="glass-panel event-card">
            <div className="event-img" style={{ backgroundImage: `url(${event.image})` }}>
              {activeTab === 'past' && <div className="past-badge">Completed</div>}
            </div>
            <div className="event-details">
              <h3 className="heading-md" style={{ fontSize: '1.5rem' }}>{event.title}</h3>
              <div className="event-meta">
                <span className="meta-item"><Calendar size={16} /> {event.date}</span>
                <span className="meta-item"><Clock size={16} /> {event.time}</span>
                <span className="meta-item"><MapPin size={16} /> {event.location}</span>
              </div>
              <p className="text-muted">{event.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
