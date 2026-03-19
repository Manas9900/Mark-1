import { useEffect, useRef, useState } from 'react';

export function useCountUp(endValue: number, duration: number = 2000) {
  const [count, setCount] = useState(0);
  const countRef = useRef(0);
  const intervalRef = useRef<NodeJS.Timeout>();

  useEffect(() => {
    const increment = endValue / (duration / 16);
    
    const updateCount = () => {
      countRef.current += increment;
      if (countRef.current >= endValue) {
        setCount(endValue);
        clearInterval(intervalRef.current);
      } else {
        setCount(Math.floor(countRef.current));
      }
    };

    intervalRef.current = setInterval(updateCount, 16);

    return () => clearInterval(intervalRef.current);
  }, [endValue, duration]);

  return count;
}
