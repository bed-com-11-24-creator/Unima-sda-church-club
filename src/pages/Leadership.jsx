import { Mail, Phone, MapPin } from 'lucide-react';
import './Leadership.css';

export default function Leadership() {
  const leaders = [
    {
      id: 1,
      name: 'DR Kankuzi',
      role: 'Elder',
      bio: 'Leading the congregation with over 15 years of pastoral experience, focusing on youth empowerment and community outreach.',
      image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=500&q=80',
      phone: '+265 999 111 222',
      email: 'pastor.Kankuzi@unimasda.org'
    },
    {
      id: 2,
      name: 'Elder  Maoni',
      role: 'First Elder',
      bio: 'Assisting in church administration and spiritual counseling. Passionate about family life ministries.',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=500&q=80',
      phone: '+265 888 333 444',
      email: 'elder.jane@unimasda.org'
    },
    {
      id: 3,
      name: 'DR Mndala',
      role: 'Youth Director',
      bio: 'Coordinating youth programs, camps, and the Adventurer/Pathfinder clubs to groom young leaders.',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=500&q=80',
      phone: '+265 777 555 666',
      email: 'mndala@unimasda.org'
    },
    {
      id: 4,
      name: 'Elizabeth Kaipalero',
      role: 'Music Director',
      bio: 'Overseeing all church choirs and praise teams. Dedicated to elevating worship through sacred music.',
      image: 'https://images.unsplash.com/photo-1531123897727-8f129e1bf98c?auto=format&fit=crop&w=500&q=80',
      phone: '+265 999 777 888',
      email: 'zalie@unimasda.org'
    }
  ];

  return (
    <div className="section container animate-fade-in">
      <div className="text-center mb-5">
        <h1 className="heading-lg">Our Leadership</h1>
        <p className="text-muted" style={{ maxWidth: '600px', margin: '0 auto' }}>
          Meet the dedicated personalities who serve and guide the UNIMA SDA Church community.
        </p>
      </div>

      <div className="leaders-grid">
        {leaders.map(leader => (
          <div key={leader.id} className="glass-panel leader-card">
            <div className="leader-img-wrapper">
              <img src={leader.image} alt={leader.name} className="leader-img" />
            </div>
            <div className="leader-info">
              <h3 className="heading-md" style={{ fontSize: '1.5rem', marginBottom: '0.25rem' }}>
                {leader.name}
              </h3>
              <p className="text-primary" style={{ fontWeight: '600', marginBottom: '1rem' }}>
                {leader.role}
              </p>
              <p className="text-muted" style={{ marginBottom: '1.5rem', fontSize: '0.95rem' }}>
                {leader.bio}
              </p>
              
              <div className="contact-details">
                <a href={`tel:${leader.phone}`} className="contact-link">
                  <Phone size={16} /> {leader.phone}
                </a>
                <a href={`mailto:${leader.email}`} className="contact-link">
                  <Mail size={16} /> {leader.email}
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="glass-panel contact-section mt-5 text-center">
        <h2 className="heading-md">Visit Us</h2>
        <p className="text-muted mb-4">We would love to fellowship with you. Join us this Sabbath!</p>
        <div className="church-location">
          <MapPin size={24} className="text-primary" />
          <span>UNIMA Main Campus, Zomba, Malawi</span>
        </div>
      </div>
    </div>
  );
}
