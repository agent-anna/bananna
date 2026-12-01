// SONGS DATABASE — Populated from core-catalog.json
// AUTO-GENERATED — DO NOT EDIT MANUALLY

const SONGS = [
  // ... all 121 songs from catalog
  // Format: { id, title, art, releaseDate, sourceType, portal, youtube }
];

// Fill dropdown on load
function populateSongs() {
  const select = document.getElementById('song-select');
  SONGS.forEach(song => {
    const opt = document.createElement('option');
    opt.value = song.id;
    opt.textContent = song.title;
    select.appendChild(opt);
  });
}

// Update art + meta on selection
function onSongChange(songId) {
  const song = SONGS.find(s => s.id === songId);
  if (!song) return;
  
  const art = document.getElementById('song-art');
  art.src = song.art;
  art.classList.remove('art-hide');
  
  const meta = document.getElementById('song-meta');
  meta.innerHTML = `
    <strong>${song.title}</strong><br>
    <small>${song.releaseDate || 'YouTube Only'} · ${song.sourceType}</small>
  `;
  
  document.getElementById('btn-generate').disabled = false;
}

document.addEventListener('DOMContentLoaded', populateSongs);
document.getElementById('song-select').addEventListener('change', e => onSongChange(e.target.value));
