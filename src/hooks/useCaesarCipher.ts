// src/hooks/useCaesarCipher.ts
import { useState, useCallback } from 'react';

export const useCaesarCipher = (initialShift = 3) => {
  const [shift, setShift] = useState<number>(initialShift);

  const cryptText = useCallback((text: string, shiftValue: number, decrypt = false): string => {
    const calculatedShift = decrypt ? (26 - (shiftValue % 26)) % 26 : shiftValue % 26;
    
    return text
      .split('')
      .map((char) => {
        if (char.match(/[a-z]/i)) {
          const code = char.charCodeAt(0);
          const base = code >= 65 && code <= 90 ? 65 : 97;
          return String.fromCharCode(((code - base + calculatedShift) % 26) + base);
        }
        return char;
      })
      .join('');
  }, []);

  return { shift, setShift, cryptText };
};
