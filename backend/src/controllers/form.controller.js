const FormModel = require('../models/form.model');
const { processQueue } = require('../queue/taskQueue');

// 🔹 Create new form task
const createForm = async (req, res) => {
  try {
    let { form_name, form_url, payload } = req.body;

    // Parse payload if it's a string (which it will be from FormData)
    if (typeof payload === 'string') {
      try {
        payload = JSON.parse(payload);
      } catch (e) {
        return res.status(400).json({ message: 'Invalid JSON payload' });
      }
    }

    // Inject file path if uploaded
    if (req.file) {
      payload.attachment_path = req.file.path;
    }

    const form = await FormModel.createForm({
      form_name,
      form_url,
      payload
    });

    // Trigger queue after creating task
    processQueue();

    res.status(201).json(form);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Failed to create form task' });
  }
};

// 🔹 Get all forms (for dashboard)
const getForms = async (req, res) => {
  try {
    const forms = await FormModel.getAllForms();
    res.json(forms);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch forms' });
  }
};

module.exports = {
  createForm,
  getForms, // ✅ MUST be exported
};
