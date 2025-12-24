const pool = require('../config/db');

// 🔹 Create new form task
const createForm = async ({ form_name, form_url, payload }) => {
  const result = await pool.query(
    `INSERT INTO forms (form_name, form_url, payload, status)
     VALUES ($1, $2, $3, 'PENDING')
     RETURNING *`,
    [form_name, form_url, payload]
  );
  return result.rows[0];
};

// 🔹 Get all forms (for dashboard)
const getAllForms = async () => {
  const result = await pool.query(
    `SELECT * FROM forms ORDER BY created_at DESC`
  );
  return result.rows;
};

// 🔹 ✅ REQUIRED: Get only pending forms (for queue)
const getPendingForms = async () => {
  const result = await pool.query(
    `SELECT * FROM forms WHERE status = 'PENDING' ORDER BY created_at ASC`
  );
  return result.rows;
};

// 🔹 Update status
const updateStatus = async (id, status) => {
  await pool.query(
    `UPDATE forms SET status = $1 WHERE id = $2`,
    [status, id]
  );
};

module.exports = {
  createForm,
  getAllForms,
  getPendingForms, // ✅ IMPORTANT
  updateStatus,
};
