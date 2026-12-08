// Función serverless de Vercel para la conversación y las series fuera de claude.ai.
// Recibe { messages: [{ role: "user" | "assistant", content: "..." }], json: true|false } y devuelve { text }.
// Variables de entorno en Vercel: GEMINI_API_KEY (obligatoria) y GEMINI_MODEL (opcional).
// Por defecto usa un modelo Flash-Lite, el más rápido; si no existe en tu cuenta, prueba con Flash.
const FALLBACK = ['gemini-3.5-flash-lite', 'gemini-flash-lite-latest', 'gemini-flash-latest'];

async function callGemini(model, key, payload) {
  const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
    body: JSON.stringify(payload)
  });
  let d = null;
  try { d = await r.json(); } catch (e) { d = null; }
  return { r, d };
}

module.exports = async (req, res) => {
  if (req.method !== 'POST') { res.status(405).json({ error: 'Solo POST' }); return; }
  const key = process.env.GEMINI_API_KEY;
  if (!key) { res.status(500).json({ error: 'Falta GEMINI_API_KEY en Vercel' }); return; }
  let body = req.body;
  if (typeof body === 'string') { try { body = JSON.parse(body); } catch (e) { body = {}; } }
  const msgs = Array.isArray(body && body.messages) ? body.messages.slice(-30) : [];
  if (!msgs.length) { res.status(400).json({ error: 'Sin mensajes' }); return; }
  const payload = {
    contents: msgs.map(m => ({
      role: m.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: String(m.content || '').slice(0, 8000) }]
    }))
  };
  if (body.json) payload.generationConfig = { responseMimeType: 'application/json' };
  const models = process.env.GEMINI_MODEL ? [process.env.GEMINI_MODEL] : FALLBACK;
  try {
    let last = null;
    for (const model of models) {
      const { r, d } = await callGemini(model, key, payload);
      if (r.ok) {
        const parts = (d && d.candidates && d.candidates[0] && d.candidates[0].content && d.candidates[0].content.parts) || [];
        res.status(200).json({ text: parts.map(p => p.text || '').join(''), model });
        return;
      }
      last = { status: r.status, msg: (d && d.error && d.error.message) || 'Error de Gemini' };
      if (r.status !== 404 && r.status !== 400) break; // solo probar otro modelo si este no existe
    }
    res.status(last && last.status === 429 ? 429 : 502).json({ error: last ? last.msg : 'Error de Gemini' });
  } catch (e) {
    res.status(502).json({ error: 'No se pudo conectar con Gemini' });
  }
};

module.exports.config = { maxDuration: 30 };
