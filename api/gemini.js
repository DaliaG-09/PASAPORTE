// Función serverless de Vercel para la conversación y las series fuera de claude.ai.
// Recibe { messages: [{ role: "user" | "assistant", content: "..." }] } y devuelve { text }.
// Variables de entorno en Vercel: GEMINI_API_KEY (obligatoria) y GEMINI_MODEL (opcional).
module.exports = async (req, res) => {
  if (req.method !== 'POST') { res.status(405).json({ error: 'Solo POST' }); return; }
  const key = process.env.GEMINI_API_KEY;
  if (!key) { res.status(500).json({ error: 'Falta GEMINI_API_KEY en Vercel' }); return; }
  const model = process.env.GEMINI_MODEL || 'gemini-flash-latest';
  let body = req.body;
  if (typeof body === 'string') { try { body = JSON.parse(body); } catch (e) { body = {}; } }
  const msgs = Array.isArray(body && body.messages) ? body.messages.slice(-30) : [];
  if (!msgs.length) { res.status(400).json({ error: 'Sin mensajes' }); return; }
  const contents = msgs.map(m => ({
    role: m.role === 'assistant' ? 'model' : 'user',
    parts: [{ text: String(m.content || '').slice(0, 8000) }]
  }));
  try {
    const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
      body: JSON.stringify({ contents })
    });
    const d = await r.json();
    if (!r.ok) { res.status(r.status === 429 ? 429 : 502).json({ error: (d && d.error && d.error.message) || 'Error de Gemini' }); return; }
    const parts = (d.candidates && d.candidates[0] && d.candidates[0].content && d.candidates[0].content.parts) || [];
    res.status(200).json({ text: parts.map(p => p.text || '').join('') });
  } catch (e) {
    res.status(502).json({ error: 'No se pudo conectar con Gemini' });
  }
};
