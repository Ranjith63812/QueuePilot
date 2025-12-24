const ProgressBar = () => (
  <div style={{ background: '#e5e7eb', height: '8px', borderRadius: '6px' }}>
    <div
      style={{
        width: '60%',
        height: '100%',
        background: '#3b82f6',
        borderRadius: '6px',
        animation: 'pulse 1.5s infinite',
      }}
    />
  </div>
);

export default ProgressBar;
