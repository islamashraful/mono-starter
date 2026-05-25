import { useEffect, useState } from 'react';
import { Button } from './components/ui/button';

function App() {
   const [status, setStatus] = useState('');

   useEffect(() => {
      fetch('/api/health')
         .then((res) => res.json())
         .then((data) => setStatus(data.status));
   }, []);

   return (
      <div className="flex min-h-dvh flex-col items-center justify-center gap-4 p-4">
         <p className="font-bold">Server status: {status || 'Loading...'}</p>
         <Button>Get Started</Button>
      </div>
   );
}

export default App;
