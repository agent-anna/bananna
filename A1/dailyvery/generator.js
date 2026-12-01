async function generateAll(song) {
  const prompt = `You are BB. Martin Strayd just released a new single called "${song.title}".
Genre: ${song.genre} | Mood: ${song.mood} | Released: ${song.releaseDate}

Generate:
1. WIRE-GRADE PRESS RELEASE (DJ Anna intro, quotes, description, links)
2. X/TWITTER POST (280 chars, hook-first, ${song.title} must appear early)
3. INSTAGRAM POST (first 125 chars critical, 3-5 hashtags, CTA)
4. DJ ANNA RADIO DIALOG (30-60 second spoken intro, energetic, curious hook, name-drop the song twice, tell people where to stream it)

Format with clear headers. Be world-class. Be BB.`;

  // Call my LLM API here
  const response = await callBananaAPI(prompt);
  return parseAndFormat(response);
}
