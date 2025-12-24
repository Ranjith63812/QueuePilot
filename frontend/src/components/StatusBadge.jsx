const StatusBadge = ({ status }) => {
  const colors = {
    PENDING: '#f59e0b',
    PROCESSING: '#3b82f6',
    COMPLETED: '#10b981',
    FAILED: '#ef4444',
  };

  return (
    <span
      style={{
        padding: '4px 10px',
        borderRadius: '12px',
        color: 'white',
        fontSize: '12px',
        background: colors[status] || '#6b7280',
      }}
    >
      {status}
    </span>
  );
};

export default StatusBadge;
