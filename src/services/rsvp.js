// Set VITE_API_URL once the Express API exists (POST /api/rsvps)
const API = import.meta.env.VITE_API_URL
export async function submitRsvp(data) {
  if (API) {
    const res = await fetch(`${API}/api/rsvps`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) })
    if (!res.ok) throw new Error('Request failed')
  } else {
    const list = JSON.parse(localStorage.getItem('rsvps') || '[]')
    localStorage.setItem('rsvps', JSON.stringify([...list, data]))
  }
}
