
import React from 'react';

interface ClockProps {
  time: Date;
  timezone: string;
  label: string;
}

const Clock: React.FC<ClockProps> = ({ time, timezone, label }) => {
  const timeOptions: Intl.DateTimeFormatOptions = {
    timeZone: timezone,
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  };

  const dateOptions: Intl.DateTimeFormatOptions = {
    timeZone: timezone,
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  };

  const formattedTime = new Intl.DateTimeFormat('en-US', timeOptions).format(time);
  const formattedDate = new Intl.DateTimeFormat('en-US', dateOptions).format(time);

  return (
    <div className="bg-gray-800 p-6 rounded-lg shadow-lg text-center border border-gray-700">
      <h2 className="text-lg text-cyan-400 font-semibold mb-2">{label}</h2>
      <div className="text-5xl font-mono tracking-wider text-white">
        {formattedTime.split(' ')[0]}
        <span className="text-3xl text-gray-400 align-baseline ml-2">{formattedTime.split(' ')[1]}</span>
      </div>
      <p className="text-gray-400 mt-2">{formattedDate}</p>
    </div>
  );
};

export default Clock;
