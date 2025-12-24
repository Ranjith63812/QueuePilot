import { useEffect, useState } from 'react';
import { getLogs } from '../services/api';

const LogsModal = ({ formId, onClose }) => {
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    getLogs(formId).then(setLogs);
  }, [formId]);

  return (
    <div style={overlay}>
      <div style={modal}>
        <h3>Execution Logs (Task {formId})</h3>

        <div style={logBox}>
          {logs.map((log) => {
            let color = '#374151';
            if (log.step.includes('ERROR')) color = '#dc2626';
            if (log.step.includes('WARN')) color = '#f59e0b';
            if (log.step.includes('FILL')) color = '#2563eb';
            if (log.step.includes('SUBMIT')) color = '#059669';

            return (
              <div key={log.id} style={{ ...logItem, color }}>
                <strong>{log.step}</strong> — {log.message}
              </div>
            );
          })}
        </div>

        <button style={closeBtn} onClick={onClose}>
          Close
        </button>
      </div>
    </div>
  );
};

const overlay = {
  position: 'fixed',
  inset: 0,
  background: 'rgba(0,0,0,0.4)',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
};

const modal = {
  background: '#fff',
  padding: '20px',
  borderRadius: '10px',
  width: '520px',
  boxShadow: '0 20px 40px rgba(0,0,0,0.15)',
};

const logBox = {
  maxHeight: '300px',
  overflowY: 'auto',
  border: '1px solid #ddd',
  padding: '10px',
  marginBottom: '15px',
};

const logItem = {
  fontSize: '13px',
  padding: '6px 0',
  borderBottom: '1px solid #eee',
};

const closeBtn = {
  padding: '6px 12px',
  background: '#374151',
  color: 'white',
  border: 'none',
  borderRadius: '6px',
  cursor: 'pointer',
};

export default LogsModal;
