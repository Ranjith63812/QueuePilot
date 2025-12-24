import { useEffect, useState } from 'react';
import { getForms } from '../services/api';
import StatusBadge from '../components/StatusBadge';
import ProgressBar from '../components/ProgressBar';
import LogsModal from '../components/LogsModal';

const FormList = () => {
  const [forms, setForms] = useState([]);
  const [selectedId, setSelectedId] = useState(null);

  const loadForms = async () => setForms(await getForms());

  useEffect(() => {
    loadForms();
    const i = setInterval(loadForms, 5000);
    return () => clearInterval(i);
  }, []);

  return (
    <div>
      <div style={header}>
        <h2>Automation Queue</h2>
        <span style={{ fontSize: '13px', color: '#6b7280' }}>
          Auto-refresh enabled
        </span>
      </div>

      <table style={table}>
        <thead>
          <tr style={{ background: '#f3f4f6' }}>
            <th style={th}>ID</th>
            <th style={th}>Form</th>
            <th style={th}>URL</th>
            <th style={th}>Status</th>
            <th style={th}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {forms.map((f) => (
            <tr
              key={f.id}
              onMouseEnter={(e) => (e.currentTarget.style.background = '#f9fafb')}
              onMouseLeave={(e) => (e.currentTarget.style.background = 'white')}
            >
              <td style={td}>{f.id}</td>
              <td style={td}>{f.form_name}</td>
              <td style={td}>{f.form_url}</td>
              <td style={td}>
                {f.status === 'PROCESSING' ? (
                  <ProgressBar />
                ) : (
                  <StatusBadge status={f.status} />
                )}
              </td>
              <td style={td}>
                <button style={btn} onClick={() => setSelectedId(f.id)}>
                  View Logs
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {selectedId && (
        <LogsModal formId={selectedId} onClose={() => setSelectedId(null)} />
      )}
    </div>
  );
};

const header = {
  display: 'flex',
  justifyContent: 'space-between',
  marginBottom: '15px',
};

const table = {
  width: '100%',
  borderCollapse: 'collapse',
  background: '#fff',
};

const th = { padding: '10px', borderBottom: '1px solid #ddd' };
const td = { padding: '10px', borderBottom: '1px solid #eee' };

const btn = {
  padding: '6px 10px',
  background: '#2563eb',
  color: 'white',
  border: 'none',
  borderRadius: '6px',
  cursor: 'pointer',
};

export default FormList;
