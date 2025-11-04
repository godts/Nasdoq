
import React, { useState, useEffect } from 'react';

const DSTCountdown: React.FC = () => {
  const [message, setMessage] = useState('');

  useEffect(() => {
    const getDSTMessage = () => {
      const now = new Date();
      const year = now.getFullYear();

      // DST starts on the second Sunday in March at 2 AM
      const march1 = new Date(year, 2, 1);
      const firstSundayInMarch = 1 + (7 - march1.getDay()) % 7;
      const dstStart = new Date(year, 2, firstSundayInMarch + 7, 2, 0, 0);

      // DST ends on the first Sunday in November at 2 AM
      const nov1 = new Date(year, 10, 1);
      const firstSundayInNov = 1 + (7 - nov1.getDay()) % 7;
      const dstEnd = new Date(year, 10, firstSundayInNov, 2, 0, 0);

      let nextChangeDate: Date;
      let changeType: string;

      if (now < dstStart) {
        nextChangeDate = dstStart;
        changeType = 'begins';
      } else if (now >= dstStart && now < dstEnd) {
        nextChangeDate = dstEnd;
        changeType = 'ends';
      } else {
        // Find next year's DST start
        const nextYear = year + 1;
        const nextMarch1 = new Date(nextYear, 2, 1);
        const nextFirstSundayInMarch = 1 + (7 - nextMarch1.getDay()) % 7;
        nextChangeDate = new Date(nextYear, 2, nextFirstSundayInMarch + 7, 2, 0, 0);
        changeType = 'begins';
      }

      const diffTime = nextChangeDate.getTime() - now.getTime();
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      
      setMessage(`Daylight Saving Time ${changeType} in ${diffDays} day${diffDays !== 1 ? 's' : ''}.`);
    };

    getDSTMessage();
    const interval = setInterval(getDSTMessage, 1000 * 60 * 60 * 12); // Recalculate twice a day
    return () => clearInterval(interval);
  }, []);

  if (!message) return null;

  return (
    <div className="text-center bg-gray-800/50 p-3 rounded-lg mb-8 border border-gray-700">
      <p className="text-gray-300 italic">{message}</p>
    </div>
  );
};

export default DSTCountdown;
