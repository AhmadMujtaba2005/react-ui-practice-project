import { useEffect, useState } from 'react';
import { useToggle } from './components/ToggleDemo';
import PriceTracker from './components/PriceTracker';
import ResponsiveBox from './components/ResponsiveBox';
import CopyDemo from './components/CopyDemo';

const initialState = { counter: 0 };

export default function App() {
  const [state, setState] = useState(initialState);
  const { isClose, toggle, forceOpen } = useToggle();
  const { counter } = state;
  const incrementCounter = () => {setState(prev => ({ ...prev, counter: prev.counter + 1 })); };
   const [copied, setCopied] = useState(false);
    const [error, setError] = useState(null);
    const text = 'https://example.com/invite?ref=ahmad';
    const handleCopy = async () => {
      try {
          await navigator.clipboard.writeText(text);
          setCopied(true);
          setError(null);

            } catch (err) {
                setError('Failed to copy');
                setCopied(false);
            }
        };
    const [seconds, setSeconds] = useState(10);
    const [isRunning, setIsRunning] = useState(false);
    useEffect(() => {
        let interval; 
        if (isRunning && seconds > 0) { 
            interval = setInterval(() => {
                setSeconds(s => s - 1);
            }, 1000);
        }
        return () => clearInterval(interval); 
    }, [isRunning, seconds]);
    

  return (
    <div>
      <div className="card">
        <button onClick={toggle}>
          {isClose ? 'Close' : 'Open'} Panel
        </button>
        <button onClick={forceOpen}>Force Open</button>
        {isClose && <p>Hello from the panel!</p>}
      </div>
      <PriceTracker />
      <div className="card">
      <ResponsiveBox />
      </div>
      <div className="card">
       <code className="bg-gray-100 px-2 py-1 rounded">{text}</code>
        <button onClick={handleCopy} className="ml-2">
        {copied ? '✅ Copied!' : '📋 Copy'}
        </button>
        {error && <p className="text-red-500">{error}</p>}
    </div>
    <div className="card">
    <h2>{seconds}s</h2>
      <button onClick={() => setIsRunning(true)}>Start</button>
      <button onClick={() => setIsRunning(false)}>Pause</button>
      <button onClick={() => { setSeconds(10); setIsRunning(false); }}>Reset</button>
    </div>
    </div>
  );  
}