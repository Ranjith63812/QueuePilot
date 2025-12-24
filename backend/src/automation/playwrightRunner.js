const { chromium } = require('playwright');
const LogModel = require('../models/log.model');

const runAutomation = async (form) => {
  const browser = await chromium.launch({
    headless: false, // keep false for demo
    slowMo: 500,
  });

  const page = await browser.newPage();

  try {
    // ===============================
    // START
    // ===============================
    await LogModel.createLog(form.id, 'START', 'Automation started');

    // Demo delay to clearly show PROCESSING
    await new Promise((res) => setTimeout(res, 3000));

    // ===============================
    // NAVIGATE
    // ===============================
    await page.goto(form.form_url, { waitUntil: 'load' });
    await LogModel.createLog(form.id, 'NAVIGATE', 'Form page opened');

    // ===============================
    // PAYLOAD EXTRACTION
    // ===============================
    const requiredFields = form.payload.requiredFields || [];
    const data = form.payload.data || {};

    // ===============================
    // REQUIRED FIELD VALIDATION (SCHEMA-BASED)
    // ===============================
    for (const field of requiredFields) {
      if (!data[field] || data[field].toString().trim() === '') {
        await LogModel.createLog(
          form.id,
          'REQUIRED_MISSING',
          `Required field not provided in payload: ${field}`
        );
        throw new Error(`Required field missing: ${field}`);
      }
    }

    await LogModel.createLog(
      form.id,
      'VALIDATION',
      'All required fields are provided in payload'
    );

    // ===============================
    // IFRAME DETECTION (FOR FORMSITE)
    // ===============================
    let context = page;
    const frames = page.frames();

    if (frames.length > 1) {
      for (const frame of frames) {
        const hasInput = await frame.$('input, textarea, select');
        if (hasInput) {
          context = frame;
          await LogModel.createLog(
            form.id,
            'IFRAME',
            'Form detected inside iframe'
          );
          break;
        }
      }
    }

    // ===============================
    // SMART FIELD FILLING
    // ===============================
    for (const key in data) {
      const value = data[key].toString();

      const selectors = [
        `input[name="${key}"]`,
        `textarea[name="${key}"]`,
        `select[name="${key}"]`,
        `input#${key}`,
        `textarea#${key}`,
        `select#${key}`,
      ];

      let filled = false;

      for (const selector of selectors) {
        const element = await context.$(selector);
        if (element) {
          const tag = await element.evaluate(el =>
            el.tagName.toLowerCase()
          );

          if (tag === 'select') {
            await element.selectOption({ label: value });
          } else {
            const type = await element.getAttribute('type');
            if (type === 'file') {
              // Use uploaded attachment path if available, otherwise use payload value
              const filePath = form.payload.attachment_path || value;
              if (filePath) {
                await element.setInputFiles(filePath);
                await LogModel.createLog(form.id, 'FILE_UPLOAD', `Uploaded file: ${filePath}`);
              } else {
                await LogModel.createLog(form.id, 'SKIP', `No file provided for upload field ${key}`);
              }
            } else {
              await element.fill(value);
            }
          }

          await LogModel.createLog(
            form.id,
            'FILL',
            `Filled ${key} using ${selector}`
          );
          filled = true;
          break;
        }
      }

      if (!filled) {
        await LogModel.createLog(
          form.id,
          'SKIP',
          `No matching field found for ${key}`
        );
      }
    }

    // ===============================
    // SMART FILE UPLOAD (FALLBACK)
    // ===============================
    // If we have an uploaded file but it wasn't used in the loop above (because the key was missing)
    // We try to find the first file input and upload it there.
    if (form.payload.attachment_path) {
      const fileInput = await context.$('input[type="file"]');
      if (fileInput) {
        // Check if it already has a value (length > 0)
        const existingValue = await fileInput.evaluate(el => el.files.length);
        if (existingValue === 0) {
          await fileInput.setInputFiles(form.payload.attachment_path);
          await LogModel.createLog(
            form.id,
            'AUTO_UPLOAD',
            `Automatically uploaded attachment to found file input`
          );
        }
      }
    }

    // ===============================
    // VALIDATE REQUIRED FIELDS ON PAGE
    // ===============================
    // Strategy: Find all inputs/selects/textareas, then check if they are "required"
    // based on common patterns (HTML5 attribute, ARIA, or parent class).
    const candidateInputs = await context.$$('input:not([type="hidden"]), textarea, select');

    for (const el of candidateInputs) {
      const isVisible = await el.isVisible();
      if (!isVisible) continue;

      // Check if "required" in a way Formsite (and others) use:
      // 1. HTML5 required attribute
      // 2. aria-required="true"
      // 3. Parent container has "required" class (Formsite specific)
      // 4. Label or sibling contains a "required_star" or similar

      const isHtmlRequired = await el.getAttribute('required') !== null;
      const isAriaRequired = await el.getAttribute('aria-required') === 'true';

      // Check parent classes for "required"
      const isClassRequired = await el.evaluate(node => {
        const parent = node.closest('.required') || node.closest('.is-required');
        const hasStar = !!node.closest('.question_container')?.querySelector('.required_star') || !!node.parentElement?.querySelector('.icon_required');
        return !!parent || hasStar;
      });

      if (isHtmlRequired || isAriaRequired || isClassRequired) {
        const value = await el.inputValue();
        const name = await el.getAttribute('name') || await el.getAttribute('id') || 'unknown_field';

        if (!value || value.toString().trim() === '') {
          await LogModel.createLog(
            form.id,
            'Validation Failed',
            `Field '${name}' detected as required but is empty.`
          );
          throw new Error(`Form validation failed: Required field '${name}' is empty.`);
        }
      }
    }

    // ===============================
    // UNIVERSAL SUBMIT HANDLING
    // ===============================
    let submitButton =
      (await context.$('button[type="submit"]')) ||
      (await context.$('input[type="submit"]')) ||
      (await context.$('form button'));

    if (!submitButton) {
      try {
        submitButton = await context
          .getByRole('button', { name: /submit|send|order|next/i })
          .first();
      } catch (_) { }
    }

    if (!submitButton) {
      await LogModel.createLog(
        form.id,
        'SUBMIT_SKIP',
        'Submit button not found'
      );
      throw new Error('Submit button not found');
    }

    await submitButton.click();
    await LogModel.createLog(
      form.id,
      'SUBMIT',
      'Submit button clicked'
    );

    // ===============================
    // SUCCESS
    // ===============================
    await browser.close();
    return true;
  } catch (error) {
    await LogModel.createLog(form.id, 'ERROR', error.message);
    await browser.close();
    throw error;
  }
};

module.exports = { runAutomation };
