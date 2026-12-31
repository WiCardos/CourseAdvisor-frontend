import { useEffect, useState } from 'react';

const apiBaseUrl = import.meta.env.VITE_API_URL ?? 'http://localhost:8080';

export default function App() {
  const [healthStatus, setHealthStatus] = useState<'checking' | 'UP' | 'unreachable'>('checking');

  useEffect(() => {
    let active = true;

    fetch(`${apiBaseUrl}/actuator/health`)
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error('bad status'))))
      .then((data: { status?: string }) => {
        if (active) {
          setHealthStatus(data.status === 'UP' ? 'UP' : 'unreachable');
        }
      })
      .catch(() => {
        if (active) {
          setHealthStatus('unreachable');
        }
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <main style={{ fontFamily: 'system-ui, sans-serif', padding: '2rem' }}>
      <h1>CourseAdvisor</h1>
      <p>Backend status: {healthStatus}</p>
    </main>
  );
}