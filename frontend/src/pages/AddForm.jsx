import { useState } from 'react';
import { createForm } from '../services/api';

const AddForm = () => {
  const [formName, setFormName] = useState('');
  const [formUrl, setFormUrl] = useState('');
  const [payload, setPayload] = useState('');
  const [file, setFile] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      // Validate JSON (just to be sure, though we send as string)
      JSON.parse(payload);

      const formData = new FormData();
      formData.append('form_name', formName);
      formData.append('form_url', formUrl);
      formData.append('payload', payload);

      if (file) {
        formData.append('attachment', file);
      }

      await createForm(formData); // API service must handle FormData automatically

      setFormName('');
      setFormUrl('');
      setPayload('');
      setFile(null);
      alert('Task added to queue');
    } catch (err) {
      alert('Invalid JSON payload or upload failed');
      console.error(err);
    }
  };

  return (
    <div style={card}>
      <h2 style={{ marginBottom: '5px' }}>Add Automation Task</h2>
      <p style={subtitle}>
        Create a new form automation job and add it to the execution queue
      </p>

      <form onSubmit={handleSubmit}>
        <div style={field}>
          <label style={label}>Form Name</label>
          <input
            style={input}
            value={formName}
            onChange={(e) => setFormName(e.target.value)}
            placeholder="Eg: Sample Registration Form"
            required
          />
        </div>

        <div style={field}>
          <label style={label}>Form URL</label>
          <input
            style={input}
            value={formUrl}
            onChange={(e) => setFormUrl(e.target.value)}
            placeholder="https://example.com/form"
            required
          />
        </div>

        <div style={field}>
          <label style={label}>Payload (JSON)</label>
          <textarea
            style={textarea}
            rows={6}
            value={payload}
            onChange={(e) => setPayload(e.target.value)}
            placeholder={`{\n  "firstname": "Ranjith",\n  "lastname": "Kumar"\n}`}
            required
          />
        </div>

        <div style={field}>
          <label style={label}>Upload Attachment (Optional)</label>
          <div style={fileUploadContainer}>
            <input
              type="file"
              onChange={(e) => setFile(e.target.files[0])}
              style={{ fontSize: '14px' }}
            />
          </div>
        </div>

        <button style={button} type="submit">
          ➕ Add Task to Queue
        </button>
      </form>
    </div>
  );
};

/* 🎨 Styles */

const card = {
  background: '#f9fafb',
  padding: '20px',
  borderRadius: '10px',
  border: '1px solid #e5e7eb',
};

const subtitle = {
  fontSize: '13px',
  color: '#6b7280',
  marginBottom: '20px',
};

const field = {
  marginBottom: '15px',
};

const label = {
  display: 'block',
  fontSize: '13px',
  marginBottom: '6px',
  color: '#374151',
};

const input = {
  width: '100%',
  padding: '10px',
  borderRadius: '6px',
  border: '1px solid #d1d5db',
  fontSize: '14px',
};

const textarea = {
  width: '100%',
  padding: '10px',
  borderRadius: '6px',
  border: '1px solid #d1d5db',
  fontSize: '14px',
  fontFamily: 'monospace',
};

const fileUploadContainer = {
  border: '1px dashed #d1d5db',
  padding: '20px',
  borderRadius: '6px',
  textAlign: 'center',
  background: '#ffffff',
};

const button = {
  marginTop: '10px',
  padding: '10px 16px',
  background: '#2563eb',
  color: 'white',
  border: 'none',
  borderRadius: '8px',
  fontSize: '14px',
  cursor: 'pointer',
};

export default AddForm;
