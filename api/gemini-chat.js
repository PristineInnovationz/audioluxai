export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(400).json({ error: 'GEMINI_API_KEY is not configured in Vercel Environment Variables.' });
  }

  const { prompt, context = '', model = 'gemini-2.5-flash' } = req.body || {};
  if (!prompt) {
    return res.status(400).json({ error: 'Prompt is required' });
  }

  try {
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`;

    const systemInstruction = 'You are the AUDIOLUX AI Reading Companion. Ground all answers strictly in the provided document excerpt. Never fabricate quotations or page numbers. Be concise, clear, and helpful.';
    const fullPrompt = context
      ? `DOCUMENT CONTEXT:\n${context.slice(0, 18000)}\n\nUSER REQUEST:\n${prompt}`
      : prompt;

    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: systemInstruction }] },
        contents: [{ parts: [{ text: fullPrompt }] }]
      })
    });

    const data = await response.json();
    if (!response.ok) {
      return res.status(response.status).json({ error: data?.error?.message || 'Gemini request failed' });
    }

    const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text || 'No response returned.';
    return res.status(200).json({ reply });
  } catch (err) {
    return res.status(500).json({ error: err.message || 'Internal server error' });
  }
}
