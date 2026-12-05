const { fail } = require('../utils/response');

// Memastikan semua parameter id di URL (id, subscriptionId, groupId) adalah bilangan bulat positif.
// Tanpa ini MySQL membaca "1abc" sebagai 1, sehingga data yang salah bisa ikut terbaca.
function validateId(req, res, next) {
  const valid = Object.values(req.params).every((value) => /^[1-9]\d*$/.test(value));
  if (!valid) return fail(res, 'ID tidak valid', 400);
  next();
}

module.exports = validateId;
