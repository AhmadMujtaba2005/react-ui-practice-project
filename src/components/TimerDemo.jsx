import { useState, useEffect } from 'react';
export default function TimerDemo() {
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

}