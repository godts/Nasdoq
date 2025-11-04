
import React from 'react';
import { MarketStatus } from '../types';

interface TimezoneTableProps {
  localTimezone: string;
  kstTimezone: string;
  marketStatus: MarketStatus;
}

const tradingSessions = [
  {
    session: 'Pre-Market',
    etTime: { start: { h: 4, m: 0 }, end: { h: 9, m: 30 } },
    color: 'text-yellow-400',
    status: MarketStatus.PRE_MARKET,
  },
  {
    session: 'Regular Hours',
    etTime: { start: { h: 9, m: 30 }, end: { h: 16, m: 0 } },
    color: 'text-green-400',
    status: MarketStatus.OPEN,
  },
  {
    session: 'After-Hours',
    etTime: { start: { h: 16, m: 0 }, end: { h: 20, m: 0 } },
    color: 'text-blue-400',
    status: MarketStatus.AFTER_HOURS,
  },
];

const getETOffset = (date: Date): string => {
    const year = date.getFullYear();
    // DST starts on the second Sunday in March
    const march1 = new Date(year, 2, 1);
    const firstSundayInMarch = 1 + (7 - march1.getDay()) % 7;
    const dstStart = new Date(year, 2, firstSundayInMarch + 7);

    // DST ends on the first Sunday in November
    const nov1 = new Date(year, 10, 1);
    const firstSundayInNov = 1 + (7 - nov1.getDay()) % 7;
    const dstEnd = new Date(year, 10, firstSundayInNov);
    
    if (date >= dstStart && date < dstEnd) {
        return '-04:00'; // EDT
    }
    return '-05:00'; // EST
};

const formatTimeInTimezone = (hours: number, minutes: number, timezone: string): string => {
    const now = new Date();
    const etOffset = getETOffset(now);
    const etDatePart = now.toLocaleDateString('en-CA', { timeZone: 'America/New_York' }); // YYYY-MM-DD
    const timeStr = `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:00`;
    
    // Create a date object from an ISO string that specifies the ET offset
    const dateForConversion = new Date(`${etDatePart}T${timeStr}${etOffset}`);

    return new Intl.DateTimeFormat('en-US', {
        timeZone: timezone,
        hour: 'numeric',
        minute: 'numeric',
        hour12: true,
    }).format(dateForConversion);
};

const formatTime12hr = ({ h, m }: { h: number; m: number }): string => {
    const ampm = h >= 12 ? 'PM' : 'AM';
    const hour12 = h % 12 || 12;
    const minuteStr = m.toString().padStart(2, '0');
    return `${hour12}:${minuteStr} ${ampm}`;
};

const TimezoneTable: React.FC<TimezoneTableProps> = ({ localTimezone, kstTimezone, marketStatus }) => {
  return (
    <>
      {/* Desktop Table */}
      <div className="hidden md:block bg-gray-800 rounded-lg shadow-lg overflow-hidden border border-gray-700">
        <table className="w-full text-left">
          <thead className="bg-gray-700/50">
            <tr>
              <th className="p-4 text-sm font-semibold text-cyan-400 tracking-wider">Trading Session</th>
              <th className="p-4 text-sm font-semibold text-cyan-400 tracking-wider">NASDAQ Time (ET)</th>
              <th className="p-4 text-sm font-semibold text-cyan-400 tracking-wider">Your Local Time</th>
              <th className="p-4 text-sm font-semibold text-cyan-400 tracking-wider">Seoul Time (KST)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-700">
            {tradingSessions.map((sessionData) => (
              <tr key={sessionData.session} className={`transition-colors duration-200 ${marketStatus === sessionData.status ? 'bg-cyan-900/50' : 'hover:bg-gray-700/50'}`}>
                <td className={`p-4 font-semibold ${sessionData.color}`}>{sessionData.session}</td>
                <td className="p-4 font-mono">{`${formatTime12hr(sessionData.etTime.start)} - ${formatTime12hr(sessionData.etTime.end)}`}</td>
                <td className="p-4 font-mono">
                  {`${formatTimeInTimezone(sessionData.etTime.start.h, sessionData.etTime.start.m, localTimezone)} - ${formatTimeInTimezone(sessionData.etTime.end.h, sessionData.etTime.end.m, localTimezone)}`}
                </td>
                <td className="p-4 font-mono">
                  {`${formatTimeInTimezone(sessionData.etTime.start.h, sessionData.etTime.start.m, kstTimezone)} - ${formatTimeInTimezone(sessionData.etTime.end.h, sessionData.etTime.end.m, kstTimezone)}`}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      {/* Mobile Cards */}
      <div className="md:hidden space-y-4">
        {tradingSessions.map((sessionData) => (
          <div key={sessionData.session} className={`bg-gray-800 rounded-lg shadow-lg p-4 border border-gray-700 transition-all duration-200 ${marketStatus === sessionData.status ? 'ring-2 ring-cyan-400' : ''}`}>
            <h3 className={`text-lg font-bold ${sessionData.color} mb-3`}>{sessionData.session}</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between items-center">
                <span className="text-gray-400">NASDAQ (ET):</span>
                <span className="font-mono text-right">{`${formatTime12hr(sessionData.etTime.start)} - ${formatTime12hr(sessionData.etTime.end)}`}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-400">Your Time:</span>
                <span className="font-mono text-right">{`${formatTimeInTimezone(sessionData.etTime.start.h, sessionData.etTime.start.m, localTimezone)} - ${formatTimeInTimezone(sessionData.etTime.end.h, sessionData.etTime.end.m, localTimezone)}`}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-400">Seoul (KST):</span>
                <span className="font-mono text-right">{`${formatTimeInTimezone(sessionData.etTime.start.h, sessionData.etTime.start.m, kstTimezone)} - ${formatTimeInTimezone(sessionData.etTime.end.h, sessionData.etTime.end.m, kstTimezone)}`}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

export default TimezoneTable;
