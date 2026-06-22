const express = require('express');
const QRCode = require('qrcode');
const os = require('os');

const app = express();
const PORT = 3000;

function getLocalIP() {
  const interfaces = os.networkInterfaces();

  for (const name in interfaces) {
    for (const net of interfaces[name]) {
      if (
        net.family === 'IPv4' &&
        !net.internal
      ) {
        return net.address;
      }
    }
  }

  return 'localhost';
}

const localIP = getLocalIP();
const serverUrl = `http://${localIP}:${PORT}`;

app.get('/', (req, res) => {
  res.send(`
  <!DOCTYPE html>
  <html>
  <head>
      <title>QR Generator</title>
      <style>
          body{
              font-family: Arial, sans-serif;
              display:flex;
              flex-direction:column;
              justify-content:center;
              align-items:center;
              height:100vh;
              margin:0;
              background:#f5f5f5;
          }

          h1{
              color:#333;
          }

          .btn{
              background:#28a745;
              color:white;
              padding:15px 30px;
              border:none;
              border-radius:8px;
              font-size:18px;
              cursor:pointer;
              text-decoration:none;
              transition:.3s;
          }

          .btn:hover{
              background:#218838;
          }
      </style>
  </head>
  <body>

      <h1>Express QR Code Generator</h1>

      <a href="/qrcode" class="btn">
          Generate QR Code
      </a>

  </body>
  </html>
  `);
});

app.get('/qrcode', async (req, res) => {
  try {
    const qrImage = await QRCode.toDataURL(serverUrl);

    res.send(`
    <!DOCTYPE html>
    <html>
    <head>
        <title>QR Code</title>
        <style>
            body{
                font-family:Arial;
                text-align:center;
                padding-top:50px;
            }

            img{
                margin:20px 0;
            }

            .btn{
                display:inline-block;
                background:#007bff;
                color:white;
                padding:12px 25px;
                border-radius:8px;
                text-decoration:none;
            }
        </style>
    </head>
    <body>

        <h2>Scan QR Code</h2>

        <img src="${qrImage}" width="300"/>

        <p>${serverUrl}</p>

        <a href="/" class="btn">
            Kembali
        </a>

    </body>
    </html>
    `);
  } catch (err) {
    res.status(500).send(err.message);
  }
});

app.listen(PORT, '0.0.0.0', () => {
  console.log('Server Running');
  console.log(serverUrl);
  console.log(`${serverUrl}/qrcode`);
});