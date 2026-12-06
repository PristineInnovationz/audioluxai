export default async function handler(req, res) {
  const apiKey = process.env.ELEVENLABS_API_KEY;
  if (!apiKey) {
    return res.status(400).json({ error: 'ELEVENLABS_API_KEY is not configured.' });
  }

  try {
    const response = await fetch('https://api.elevenlabs.io/v1/voices', {
      headers: { 'xi-api-key': apiKey }
    });
    const data = await response.json();
    if (!response.ok) {
      return res.status(response.status).json({ error: data?.detail?.message || 'Failed to fetch voices' });
    }
    const voices = (data.voices || []).map((v) => ({
      id: v.voice_id,
      name: v.name,
      category: v.category || 'custom',
      previewUrl: v.preview_url || '',
      accent: v.labels?.accent || '',
      description: v.labels?.description || v.description || ''
    }));
    return res.status(200).json({ voices });
  } catch (err) {
    return res.status(500).json({ error: err.message || 'Internal server error' });
  }
}
