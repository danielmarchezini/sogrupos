import { useState, useEffect, useMemo } from 'react';

interface Group {
  id: string;
  [key: string]: any;
}

export const useGroupRotation = (groups: Group[], maxVisible: number = 6, rotationInterval: number = 30000) => {
  const [seed, setSeed] = useState(0);

  // Rotate groups every interval
  useEffect(() => {
    const timer = setInterval(() => {
      setSeed(prev => prev + 1);
    }, rotationInterval);

    return () => clearInterval(timer);
  }, [rotationInterval]);

  // Shuffle and limit groups
  const rotatedGroups = useMemo(() => {
    if (groups.length <= maxVisible) {
      return groups;
    }

    // Seeded shuffle for consistent rotation
    const shuffled = [...groups];
    let currentIndex = shuffled.length;
    const random = (seed: number, index: number) => {
      const x = Math.sin(seed * (index + 1)) * 10000;
      return x - Math.floor(x);
    };

    while (currentIndex > 0) {
      const randomIndex = Math.floor(random(seed, currentIndex) * currentIndex);
      currentIndex--;
      [shuffled[currentIndex], shuffled[randomIndex]] = [shuffled[randomIndex], shuffled[currentIndex]];
    }

    return shuffled.slice(0, maxVisible);
  }, [groups, maxVisible, seed]);

  return rotatedGroups;
};
