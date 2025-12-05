import { useState, useEffect } from 'react';

const KONAMI_CODE = [
  'ArrowUp',
  'ArrowUp',
  'ArrowDown',
  'ArrowDown',
  'ArrowLeft',
  'ArrowRight',
  'ArrowLeft',
  'ArrowRight',
  'b',
  'a'
];

const useKonamiCode = () => {
  const [success, setSuccess] = useState(false);
  const [count, setCount] = useState(0);

  useEffect(() => {
    const handleKeyDown = (e) => {
      const key = e.key.toLowerCase();

      if (key !== KONAMI_CODE[count].toLowerCase()) {
        setCount(0);
        return;
      }

      setCount((state) => state + 1);

      if (count + 1 === KONAMI_CODE.length) {
        setSuccess(true);
        setCount(0);
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [count]);

  return success;
};

export default useKonamiCode;
