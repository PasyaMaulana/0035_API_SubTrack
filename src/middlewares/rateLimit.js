const { fail } = require('../utils/response');

// Membatasi jumlah request per IP dalam satu jendela waktu.
// Setiap pemanggilan rateLimit() punya hitungan sendiri, jadi login dan register tidak saling mengurangi jatah.
function rateLimit({ max = 10, windowMs = 15 * 60 * 1000 } = {}) {
  const hits = new Map(); // ip -> { count, resetAt }

  // Hapus entri kedaluwarsa secara berkala supaya Map tidak terus membesar.
  // unref() supaya timer ini tidak menahan proses Node.js saat server atau test selesai.
  setInterval(() => {
    const now = Date.now();
    for (const [ip, entry] of hits) {
      if (entry.resetAt <= now) hits.delete(ip);
    }
  }, windowMs).unref();

  return (req, res, next) => {
    const now = Date.now();
    let entry = hits.get(req.ip);
    if (!entry || entry.resetAt <= now) {
      entry = { count: 0, resetAt: now + windowMs };
      hits.set(req.ip, entry);
    }

    entry.count += 1;
    if (entry.count > max) {
      res.set('Retry-After', String(Math.ceil((entry.resetAt - now) / 1000))); // dalam detik
      return fail(res, 'Terlalu banyak percobaan, coba lagi dalam beberapa menit', 429);
    }
    next();
  };
}

module.exports = rateLimit;
