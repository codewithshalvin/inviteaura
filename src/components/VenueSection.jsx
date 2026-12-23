import { MapPin, CalendarDays, Clock } from 'lucide-react'

export default function VenueSection({ data }) {
  const q = encodeURIComponent(`${data.venue}, ${data.address}`)
  return (
    <section id="venue" className="section-cobalt">
      <h2>{data.venue}</h2>
      <p>{data.address}</p>
      <div className="venue">
        <div className="venue-card">
          <MapPin size={32} className="venue-icon" aria-hidden="true" />
          <h3 className="gold-text">{data.venue}</h3>
          <p>{data.address}</p>
          <div className="venue-meta">
            <span><CalendarDays size={16} aria-hidden="true" /> {data.day}, {data.date}</span>
            <span><Clock size={16} aria-hidden="true" /> {data.time}</span>
          </div>
        </div>
        <div className="venue-map-frame">
          <iframe title="Venue map" loading="lazy" src={`https://maps.google.com/maps?q=${q}&output=embed`} />
        </div>
      </div>
      <a className="btn" href={`https://www.google.com/maps/dir/?api=1&destination=${q}`} target="_blank" rel="noreferrer">
        Get Directions
      </a>
    </section>
  )
}
