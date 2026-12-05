const express = require('express');
const { sequelize } = require('../models');
const { ok, fail } = require('../utils/response');

const router = express.Router();

// GET /api/v1/health -> cek server dan koneksi database
router.get('/', async (req, res) => {
  try {
    await sequelize.authenticate();
    return ok(res, 'Server dan database berjalan', { database: sequelize.getDatabaseName() });
  } catch (err) {
    console.error('Health check gagal:', err.message); // detail hanya dicatat di server
    return fail(res, 'Database tidak terhubung', 503);
  }
});

module.exports = router;