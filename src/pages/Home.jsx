import { ArrowRight, Calendar, Video, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import './Home.css';

export default function Home() {
  return (
    <div className="home-page animate-fade-in">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-overlay"></div>
        <div className="container hero-content text-center">
          <div className="hero-logo-wrapper">
            <img src="/logo.jpg" alt="UNIMA SDA Logo" className="hero-main-logo" />
          </div>
          <h1 className="heading-lg">Welcome to UNIMA SDA Church</h1>
          <p className="hero-subtitle">
            A community of faith, hope, and love. Join us as we grow together in Christ.
          </p>
          <div className="hero-cta">
            <Link to="/events" className="btn btn-primary">
              Upcoming Events <ArrowRight size={20} />
            </Link>
            <Link to="/sermons" className="btn btn-outline">
              Listen to Sermons
            </Link>
          </div>
        </div>
      </section>

      {/* Quick Links Section */}
      <section className="section container quick-links-section">
        <div className="grid grid-3">
          <div className="glass-panel quick-card">
            <div className="icon-wrapper">
              <Calendar size={32} className="text-primary" />
            </div>
            <h3>Events</h3>
            <p>Join us for our upcoming programs and past highlights.</p>
            <Link to="/events" className="text-link">View Schedule &rarr;</Link>
          </div>
          <div className="glass-panel quick-card delay-100">
            <div className="icon-wrapper">
              <Video size={32} className="text-primary" />
            </div>
            <h3>Sermons</h3>
            <p>Be inspired by messages from our spiritual leaders.</p>
            <Link to="/sermons" className="text-link">Watch Now &rarr;</Link>
          </div>
          <div className="glass-panel quick-card delay-200">
            <div className="icon-wrapper">
              <Users size={32} className="text-primary" />
            </div>
            <h3>Singing Groups</h3>
            <p>Experience the joy of music with our dedicated choirs.</p>
            <Link to="/groups" className="text-link">Meet the Groups &rarr;</Link>
          </div>
        </div>
      </section>

      {/* Featured Event Section */}
      <section className="section container featured-section">
        <div className="glass-panel featured-card">
          <div className="featured-content">
            <span className="badge">Next Event</span>
            <h2 className="heading-md">Youth Week of Prayer</h2>
            <p className="text-muted">
              Join the youth for a spirit-filled week of prayer and consecration. Theme: "Arise and Shine".
            </p>
            <div className="event-meta">
              <span><strong>Date:</strong> This Friday</span>
              <span><strong>Time:</strong> 6:00 PM</span>
              <span><strong>Location:</strong> Little Theretre</span>
            </div>
            <Link to="/events" className="btn btn-primary mt-4">More Details</Link>
          </div>
          <div className="featured-image">
            {/* Placeholder for event image */}
            <div className="image-placeholder"></div>
          </div>
        </div>
      </section>
    </div>
  );
}
