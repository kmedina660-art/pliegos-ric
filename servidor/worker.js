// Servidor de búsqueda de Pliegos RIC (Cloudflare Workers, plan gratis).
// Recibe la pregunta desde la app, busca en internet con Tavily y devuelve los resultados.
// Configuración en Cloudflare (Settings > Variables and Secrets):
//   TAVILY_KEY  (Secret)  tu clave de Tavily, empieza con "tvly-"
//   APP_TOKEN   (Secret, opcional)  una palabra secreta; ponla igual en la app

export default {
  async fetch(req, env) {
    const cors = {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'POST, GET, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, X-App-Token',
    };
    const json = (obj, status = 200) => new Response(JSON.stringify(obj), {
      status, headers: { ...cors, 'Content-Type': 'application/json; charset=utf-8' },
    });

    if (req.method === 'OPTIONS') return new Response(null, { headers: cors });
    if (req.method !== 'POST') return json({ ok: true, servicio: 'Pliegos RIC: búsqueda en internet' });

    if (env.APP_TOKEN && req.headers.get('X-App-Token') !== env.APP_TOKEN) {
      return json({ error: 'clave de la app incorrecta' }, 401);
    }
    if (!env.TAVILY_KEY) return json({ error: 'falta configurar TAVILY_KEY en Cloudflare' }, 500);

    let body;
    try { body = await req.json(); } catch (e) { return json({ error: 'pedido inválido' }, 400); }
    const q = String(body.q || '').trim().slice(0, 300);
    if (!q) return json({ error: 'falta la pregunta' }, 400);
    const n = Math.max(1, Math.min(8, parseInt(body.n, 10) || 5));

    let r;
    try {
      r = await fetch('https://api.tavily.com/search', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + env.TAVILY_KEY },
        body: JSON.stringify({ query: q, max_results: n, search_depth: 'basic', include_answer: 'basic' }),
      });
    } catch (e) {
      return json({ error: 'no se pudo conectar con el buscador' }, 502);
    }
    if (r.status === 429 || r.status === 432) return json({ error: 'se acabaron las búsquedas gratis de este mes' }, 429);
    if (!r.ok) return json({ error: 'el buscador respondió ' + r.status }, 502);

    const d = await r.json();
    return json({
      answer: d.answer || '',
      results: (d.results || []).map(x => ({
        title: x.title || '',
        url: x.url || '',
        snippet: String(x.content || '').slice(0, 400),
      })),
    });
  },
};
