const LogModel = require('../models/log.model');

const getLogsByFormId = async (req, res) => {
  try {
    const { formId } = req.params;
    const logs = await LogModel.getLogsByFormId(formId);
    res.json(logs);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch logs' });
  }
};

module.exports = { getLogsByFormId };
 