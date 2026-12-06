export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(400).json({ error: 'GEMINI_API_KEY is not configured in Vercel Environment Variables.' });
  }

  const {
    text,
    voiceName = 'Kore',
    model = 'gemini-2.5-flash-preview-tts',
    stylePrompt = 'Read clearly, naturally, and engagingly like a professional audiobook narrator.'
  } = req.body || {};

  if (!text || !text.trim()) {
    return res.status(400).json({ error: 'Text is required' });
  }

  try {
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`;

    const promptText = stylePrompt && stylePrompt.trim()
      ? `${stylePrompt.trim()}\n\n${text}`
      : text;

    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: promptText }] }],
        generationConfig: {
          responseModalities: ['AUDIO'],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: { voiceName }
            }
          }
        }
      })
    });

    const data = await response.json();
    if (!response.ok) {
      return res.status(response.status).json({
        error: data?.error?.message || 'Gemini TTS API request failed',
        details: data
      });
    }

    const parts = data?.candidates?.[0]?.content?.parts || [];
    const audioPart = parts.find((p) => p.inlineData && p.inlineData.data)?.inlineData;

    if (!audioPart?.data) {
      return res.status(500).json({ error: 'Gemini returned no audio data for this segment.' });
    }

    return res.status(200).json({
      audioBase64: audioPart.data,
      mimeType: audioPart.mimeType || 'audio/L16;codec=pcm;rate=24000'
    });
  } catch (err) {
    return res.status(500).json({ error: err.message || 'Internal server error' });
  }
}
