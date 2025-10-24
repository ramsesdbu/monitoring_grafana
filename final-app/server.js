const http = require('http');

const server = http.createServer((req, res) => {
  if (req.url === '/error-500') {
    // Memaksa kesalahan terjadi, yang akan menyebabkan uncaught exception
    throw new Error('Ini adalah simulasi Error 500');
  }

  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end('Aplikasi berjalan normal.');
});

// Tambahkan penanganan error untuk uncaught exception
process.on('uncaughtException', (err) => {
  console.error('Terjadi kesalahan yang tidak tertangkap:', err);

  // Jangan mengirim respons di sini karena respons mungkin sudah dikirim
  // Server mungkin akan ditutup setelah ini.
  // Dalam lingkungan produksi, praktik yang lebih baik adalah mematikan server dengan graceful shutdown
  // dan membiarkan proses manajer (seperti PM2) memulai ulang aplikasi.

  // Contoh sederhana: mematikan server
  process.exit(1);
});

server.listen(3000, () => {
  console.log('Server berjalan di http://localhost:3000');
});
