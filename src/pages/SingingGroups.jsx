import { Music, Users, Mail } from 'lucide-react';
import './SingingGroups.css';

export default function SingingGroups() {
  const groups = [
    {
      id: 1,
      name: 'The Church Choir',
      type: 'A Main Choir',
      members: 25,
      description: 'An a cappella group dedicated to reviving classic hymns and contemporary gospel with rich, four-part harmonies.',
      image: 'https://images.unsplash.com/photo-1516280440503-6c6155985b54?auto=format&fit=crop&w=800&q=80',
      contact: 'harmonizers@unimasda.org'
    },
    {
      id: 2,
      name: 'ADMEN',
      type: 'Lwading by Makamaka',
      members: 12,
      description: 'Energetic and spiritually uplifted, leading the congregation in dynamic praise and worship every Sabbath.',
      image: 'https://images.unsplash.com/photo-1520638531065-27a92ceb1613?auto=format&fit=crop&w=800&q=80',
      contact: 'youthpraise@unimasda.org'
    },
    {
      id: 3,
      name: 'Children\'s Choir',
      type: 'Children\'s Ministry',
      members: 40,
      description: 'Nurturing the next generation of worshippers through simple, joyful songs of faith and love.',
      image: 'https://images.unsplash.com/photo-1614728423169-3f65fd722b05?auto=format&fit=crop&w=800&q=80',
      contact: 'childrenschoir@unimasda.org'
    }
  ];

  return (
    <div className="section container animate-fade-in">
      <div className="text-center mb-5">
        <h1 className="heading-lg">Singing Groups</h1>
        <p className="text-muted" style={{ maxWidth: '600px', margin: '0 auto' }}>
          Meet the voices that lead our worship. Our diverse singing groups minister through the universal language of music.
        </p>
      </div>

      <div className="groups-grid">
        {groups.map(group => (
          <div key={group.id} className="glass-panel group-card">
            <div className="group-img" style={{ backgroundImage: `url(${group.image})` }}>
              <div className="group-overlay">
                <Music size={48} className="text-white opacity-50" />
              </div>
            </div>
            <div className="group-content">
              <h2 className="heading-md" style={{ fontSize: '1.5rem' }}>{group.name}</h2>
              <div className="group-tags">
                <span className="badge-outline">{group.type}</span>
                <span className="badge-outline"><Users size={14} /> {group.members} Members</span>
              </div>
              <p className="text-muted mb-4">{group.description}</p>
              
              <a href={`mailto:${group.contact}`} className="btn btn-outline" style={{ width: '100%' }}>
                <Mail size={18} /> Contact Group
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
