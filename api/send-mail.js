export default async function handler(req, res) {
  // Establecer headers CORS SIEMPRE, al inicio
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  // Manejo del preflight OPTIONS
  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Método no permitido' });
  }

  try {
    // Reenviar al servidor PHP
    const response = await fetch('http://api.podo-trenner.de/send-mail.php', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(req.body),
    });

    const text = await response.text();
    
    // Devolver con el mismo status code que recibiste del PHP
    return res.status(response.status).send(text);
    
  } catch (err) {
    console.error('Error:', err);
    // Los headers CORS ya están establecidos, así que esto funcionará
    return res.status(500).json({ error: 'Error al conectar con el servidor' });
  }
}