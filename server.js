const express = require('express');
const speakeasy = require('speakeasy');
const qrcode = require('qrcode');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

let secret = null;

// Generar secreto y QR
app.get('/generate', async (req, res) => {
  secret = speakeasy.generateSecret({
    name: "Practica MFA Unidad 5"
  });

  const qrImage = await qrcode.toDataURL(secret.otpauth_url);

  res.json({
    secret: secret.base32,
    qr: qrImage
  });
});

// Validar token
app.post('/validate', (req, res) => {
  const { token } = req.body;

  if (!secret) {
    return res.status(400).json({
      error: "Primero genera un secreto usando /generate"
    });
  }

  const verified = speakeasy.totp.verify({
    secret: secret.base32,
    encoding: 'base32',
    token,
    window: 1
  });

  res.json({
    valid: verified
  });
});

app.listen(4000, () => {
  console.log('Servidor MFA ejecutándose en http://localhost:4000');
});