const API_BASE = 'http://localhost:5000/api';

export const createForm = async (data) => {
  const isFormData = data instanceof FormData;
  const headers = isFormData ? {} : { 'Content-Type': 'application/json' };
  const body = isFormData ? data : JSON.stringify(data);

  const res = await fetch(`${API_BASE}/forms`, {
    method: 'POST',
    headers,
    body,
  });
  return res.json();
};

export const getForms = async () => {
  const res = await fetch(`${API_BASE}/forms`);
  return res.json();
};

export const getLogs = async (formId) => {
  const res = await fetch(`${API_BASE}/logs/${formId}`);
  return res.json();
};
