import { useState, useEffect } from 'react';

export default function ResponsiveBox() {
const [width, setWidth] = useState(window.innerWidth);
const [height, setHeight] = useState(window.innerHeight);

useEffect(() => {
    const handleResize = () => {
        setWidth(window.innerWidth);
        setHeight(window.innerHeight);
    };
    window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
}, []);

    const isMobile = width < 768;
    return (
        <div className={`card ${isMobile ? 'mobile' : 'desktop'}`}>
            {isMobile ? '📱 Mobile Layout' : '🖥 Desktop Layout'}
            <p>{width} × {height}px</p>
        </div>
);
}