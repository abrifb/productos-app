const http = require('http');
const fs = require('fs').promises;

const PORT = 3000;
const FILE_PATH = './productos.txt';

const server = http.createServer(async (req, res) => {
  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    return res.end();
  }

  // ✅ GET
  if (req.method === 'GET') {
    try {
      const data = await fs.readFile(FILE_PATH, 'utf8');
      const productos = data
        .split('\n')
        .filter(line => line.trim() !== '')
        .map(line => {
          const [nombre, precio] = line.split(',');
          return {
            nombre: nombre.trim(),
            precio: Number(precio)
          };
        });

      res.writeHead(200);
      res.end(JSON.stringify(productos));
    } catch (error) {
      res.writeHead(500);
      res.end(JSON.stringify({ error: 'Error al leer el archivo' }));
    }
  }

  // ✅ POST
  else if (req.method === 'POST') {
    let body = '';

    req.on('data', chunk => {
      body += chunk;
    });

    req.on('end', async () => {
      try {
        const producto = JSON.parse(body);

        if (!producto.nombre || !producto.precio) {
          res.writeHead(400);
          return res.end(JSON.stringify({ error: 'Datos incompletos' }));
        }

        const linea = `\n${producto.nombre},${producto.precio}`;
        await fs.appendFile(FILE_PATH, linea);

        res.writeHead(201);
        res.end(JSON.stringify({ mensaje: 'Producto creado correctamente' }));
      } catch (error) {
        res.writeHead(400);
        res.end(JSON.stringify({ error: 'JSON inválido' }));
      }
    });
  }

  // ❌ Otros métodos
  else {
    res.writeHead(405);
    res.end(JSON.stringify({ error: 'Método no permitido' }));
  }
});

server.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
