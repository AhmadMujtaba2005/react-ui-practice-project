import { useState } from 'react';

export const useToggle = () => {
  const [isClose, setIsClose] = useState(false);

  const toggle = () => setIsClose(prev => !prev);
  const forceOpen = () => setIsClose(true);

  return { isClose, toggle, forceOpen };
};