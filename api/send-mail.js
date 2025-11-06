export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Método no permitido' });
  }

  try {
    // Envía la solicitud al servidor HTTP de STRATO
    const response = await fetch('http://api.podo-trenner.de/send-mail.php', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(req.body),
    });

    const data = await response.text(); // o .json() si tu API devuelve JSON
    return res.status(200).send(data);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Error al conectar con el servidor' });
  }
}
