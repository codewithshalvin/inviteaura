# InviteAura
Run: `npm install`, then `npm run dev`. Deploy on Vercel with the Vite preset.
- Edit `src/data/invitation.js` (and the meta tags in `index.html`) to change the invitation.
- RSVPs stay in the guest's own browser until `VITE_API_URL` points to an API with `POST /api/rsvps`.
- Later: load invitation data by slug for `/invite/:slug`.
"# inviteaura" 
