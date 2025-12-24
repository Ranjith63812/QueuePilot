const FormModel = require('../models/form.model');
const { runAutomation } = require('../automation/playwrightRunner');

let isProcessing = false;

const processQueue = async () => {
  if (isProcessing) return;

  isProcessing = true;

  try {
    const pendingForms = await FormModel.getPendingForms();

    for (const form of pendingForms) {
      try {
        // 🔹 Set status to PROCESSING
        await FormModel.updateStatus(form.id, 'PROCESSING');
        console.log(`▶️ Processing form ID: ${form.id}`);

        // 🔹 Run automation
        await runAutomation(form);

        // 🔹 Mark completed
        await FormModel.updateStatus(form.id, 'COMPLETED');
        console.log(`✅ Completed form ID: ${form.id}`);
      } catch (err) {
        await FormModel.updateStatus(form.id, 'FAILED');
        console.error(`❌ Failed form ID: ${form.id}`);
      }
    }
  } finally {
    isProcessing = false;
  }
};

module.exports = { processQueue };
