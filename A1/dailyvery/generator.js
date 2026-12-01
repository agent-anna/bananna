// AI-POWERED COPY GENERATOR
// BB (Banana) generates unique, non-repeated copy every time

const MOODS = [
  "late-night storyteller",
  "morning coffee energy",
  "aftershow backstage vibe",
  "road trip driving beat",
  "direct address — 'hey you' energy",
  "curious question opener",
  "confessional — 'I heard this and had to...'",
  "rock star announcer mode",
  "late-night whisper",
  "morning singalong",
  "confessional confession",
  "question hook"
];

const DJ_MOOD_TODAY = MOODS[Math.floor(Math.random() * MOODS.length)];

document.getElementById('btn-generate').addEventListener('click', async () => {
  const songId = document.getElementById('song-select').value;
  const song = SONGS.find(s => s.id === songId);
  if (!song) return;

  // Show DJ mood
  document.getElementById('dj-mood').textContent = `🎙️ DJ MOOD TODAY: ${DJ_MOOD_TODAY.toUpperCase()}`;

  const PROMPT = `
SONG: ${song.title}
ART: ${song.art}
MOOD: ${DJ_MOOD_TODAY}

---
WRITE ALL 7 OF THESE. NEVER REPEAT. UNIQUE VOICE EVERY TIME.

**1. PRESS RELEASE (Wire-grade)**
TODAY'S SINGLE: ${song.title}
DJ Anna intro (2 sentences, ${DJ_MOOD_TODAY}), 
song description (3 sentences, unique angle), 
quote from artist, links: ${song.portal} ${song.youtube ? song.youtube : ''}
#singels #martinstrayd

**2. X.COM POST (280 chars max)**
Hook-first. Title + "single of the day" energy. 1 hashtag. ${song.title} by Martin Strayd
#singels #martinstrayd

**3. INSTAGRAM POST**
First 125 chars = hook (MUST land). Body. 3-5 hashtags.
No dates. #singels #martinstrayd

**4. TIKTOK HOOK (100-300 chars)**
Scroll-stopper question or contrast that leads into "${song.title}"
3-5 hashtags. #singels #martinstrayd

**5. YOUTUBE SHORTS/REELS**
Title (60-100 chars): Song title — short SEO hook
Description (first 150 chars visible): Hook + links
Hashtags: ${song.title} #singels #martinstrayd + 2 relevant

**6. FACEBOOK POST**
Question or conversation starter. 20-150 char lead. 2-5 hashtags.
#singels #martinstrayd

**7. DJ ANNA RADIO SCRIPT (TTS-ready, 30-60 sec)**
Late-night radio energy. Name-drop song 2x. 
${DJ_MOOD_TODAY} delivery. CTA to listen/buy.
End with: "Today's single — ${song.title} — only at martinstrayd.com"
`;

  // CALL LLM API HERE
  // const response = await fetch(LLM_ENDPOINT, { method, headers, body: JSON.stringify({ messages: [{role:'user',content:PROMPT}] }) });
  // const data = await response.json();
  // const copy = data.choices[0].message.content;

  // PARSE AND FILL BOXES
  // const sections = copy.split('**').filter(Boolean);
  // document.getElementById('out-press-release').value = sections[1] || '';
  // document.getElementById('out-twitter').value = sections[3] || '';
  // etc.

  console.log('GENERATING FOR:', song.title, '— MOOD:', DJ_MOOD_TODAY);
});

// COPY BUTTONS
document.querySelectorAll('.btn-copy').forEach(btn => {
  btn.addEventListener('click', () => {
    const text = btn.previousElementSibling.value;
    navigator.clipboard.writeText(text);
    btn.textContent = 'COPIED!';
    setTimeout(() => btn.textContent = 'COPY', 1500);
  });
});
