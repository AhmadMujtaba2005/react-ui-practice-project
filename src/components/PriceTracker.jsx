import { useState } from 'react';   

export default function PriceTracker() 
{
    const [price, setPrice] = useState(50);
    const [prevPrice, setPrevPrice] = useState(null);

    const updatePrice = (newPrice) => {
        setPrevPrice(price); 
        setPrice(newPrice);
    };
    return (
        <div className="card">
            <p>Current: ${price}</p>
            <p>Previous: ${prevPrice ?? 'N/A'}</p>
            <button onClick={() => updatePrice(price + 10)}>+ $10</button>
        </div>
            );
}