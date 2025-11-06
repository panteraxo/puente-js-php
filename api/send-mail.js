export default async function handler(req, res) {
  // Permitir CORS desde tu dominio
  res.setHeader('Access-Control-Allow-Origin', 'https://podo-trenner.de');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  // Manejo del preflight OPTIONS (importante para evitar error CORS)
  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Método no permitido' });
  }

  try {
    // Reenviar al servidor PHP (HTTP)
    const response = await fetch('http://api.podo-trenner.de/send-mail.php', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(req.body),
    });

    // Devolver la respuesta tal cual venga
    const text = await response.text();
    return res.status(200).send(text);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Error al conectar con el servidor' });
  }
}
