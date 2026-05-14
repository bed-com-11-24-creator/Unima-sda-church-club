import { Play, Calendar, User } from 'lucide-react';
import './Sermons.css';

export default function Sermons() {
  const sermons = [
    {
      id: 1,
      title: 'The Power of Grace',
      speaker: 'Pr. John Doe',
      date: 'May 8, 2026',
      series: 'Foundations of Faith',
      thumbnail: 'https://images.unsplash.com/photo-1504052434569-70ad5836ab65?auto=format&fit=crop&w=800&q=80',
    },
    {
      id: 2,
      title: 'Walking in the Spirit',
      speaker: 'Elder Smith',
      date: 'May 1, 2026',
      series: 'Foundations of Faith',
      thumbnail: 'https://images.unsplash.com/photo-1445445290350-18a31855d4ee?auto=format&fit=crop&w=800&q=80',
    },
    {
      id: 3,
      title: 'Hope for Tomorrow',
      speaker: 'Pr. Jane Doe',
      date: 'April 24, 2026',
      series: 'Prophecy Unfolded',
      thumbnail: 'https://images.unsplash.com/photo-1499209974431-9dddcece7f88?auto=format&fit=crop&w=800&q=80',
    },
    {
      id: 4,
      title: 'The Great Commission',
      speaker: 'Pr. John Doe',
      date: 'April 17, 2026',
      series: 'Mission Driven',
      thumbnail: 'https://images.unsplash.com/photo-1529070538774-1843cb3265df?auto=format&fit=crop&w=800&q=80',
    }
  ];

  return (
    <div className="section container animate-fade-in">
      <div className="text-center mb-5">
        <h1 className="heading-lg">Sermon Library</h1>
        <p className="text-muted" style={{ maxWidth: '600px', margin: '0 auto' }}>
          Listen to recent sermons and explore past series to grow deeper in your faith.
        </p>
      </div>

      <div className="sermons-grid">
        {sermons.map(sermon => (
          <div key={sermon.id} className="glass-panel sermon-card">
            <div className="sermon-thumbnail" style={{ backgroundImage: `url(${sermon.thumbnail})` }}>
              <button className="play-btn">
                <Play fill="white" size={24} />
              </button>
              <span className="series-badge">{sermon.series}</span>
            </div>
            <div className="sermon-info">
              <h3 className="heading-md" style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>
                {sermon.title}
              </h3>
              <div className="sermon-meta">
                <span className="meta-item"><User size={14} /> {sermon.speaker}</span>
                <span className="meta-item"><Calendar size={14} /> {sermon.date}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
