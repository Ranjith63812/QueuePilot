const pool = require('../config/db');

const createLog = async (formId, step, message) => {
  const query = `
    INSERT INTO logs (form_id, step, message)
    VALUES ($1, $2, $3);
  `;

  await pool.query(query, [formId, step, message]);
};

const getLogsByFormId = async (formId) => {
  const result = await pool.query(
    'SELECT * FROM logs WHERE form_id = $1 ORDER BY created_at ASC',
    [formId]
  );
  return result.rows;
};

module.exports = {
  createLog,
  getLogsByFormId,
};
