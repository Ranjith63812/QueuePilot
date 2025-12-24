import AddForm from './pages/AddForm';
import FormList from './pages/FormList';

function App() {
  return (
    <div style={container}>
      <div style={card}>
        <h1>Multi-Form Automation Dashboard</h1>
        <p style={{ color: '#6b7280' }}>
          Queue-based browser automation with real-time monitoring
        </p>

        <AddForm />
        <hr style={{ margin: '30px 0' }} />
        <FormList />
      </div>
    </div>
  );
}

const container = {
  minHeight: '100vh',
  background: '#f9fafb',
  padding: '30px',
};

const card = {
  maxWidth: '1100px',
  margin: 'auto',
  background: '#fff',
  padding: '25px',
  borderRadius: '12px',
  boxShadow: '0 10px 25px rgba(0,0,0,0.08)',
};

export default App;
