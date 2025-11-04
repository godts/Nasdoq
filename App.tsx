
import React, { useState, useEffect, useCallback } from 'react';
import { MarketStatus } from './types';
import Clock from './components/Clock';
import StatusIndicator from './components/StatusIndicator';
import TimezoneTable from './components/TimezoneTable';
import DSTCountdown from './components/DSTCountdown';

const App: React.FC = () => {
  const [currentTime, setCurrentTime] = useState(new Date());

  const localTimezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  const nasdaqTimezone = 'America/New_York';
  const kstTimezone = 'Asia/Seoul';

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const getMarketStatus = useCallback(
    (time: Date): MarketStatus => {
      const hour = parseInt(time.toLocaleTimeString('en-US', { timeZone: nasdaqTimezone, hour: '2-digit', hour12: false }));
      const minute = parseInt(time.toLocaleTimeString('en-US', { timeZone: nasdaqTimezone, minute: '2-digit' }));
      const dayShort = time.toLocaleDateString('en-US', { timeZone: nasdaqTimezone, weekday: 'short' });

      if (dayShort === 'Sat' || dayShort === 'Sun') {
        return MarketStatus.CLOSED;
      }
      
      const timeInMinutes = hour * 60 + minute;

      // Pre-Market: 4:00 AM - 9:30 AM ET (240 - 570 mins)
      if (timeInMinutes >= 240 && timeInMinutes < 570) {
        return MarketStatus.PRE_MARKET;
      }
      // Regular Market: 9:30 AM - 4:00 PM ET (570 - 960 mins)
      if (timeInMinutes >= 570 && timeInMinutes < 960) {
        return MarketStatus.OPEN;
      }
      // After-Hours: 4:00 PM - 8:00 PM ET (960 - 1200 mins)
      if (timeInMinutes >= 960 && timeInMinutes < 1200) {
        return MarketStatus.AFTER_HOURS;
      }
      
      return MarketStatus.CLOSED;
    },
    [nasdaqTimezone]
  );
  
  const marketStatus = getMarketStatus(currentTime);
  const localTimezoneLabel = localTimezone.split('/').pop()?.replace('_', ' ') || 'Local';

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 flex flex-col items-center justify-center p-4 font-sans">
      <div className="w-full max-w-5xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-cyan-400 tracking-tight">
            NASDAQ Time Converter
          </h1>
          <p className="text-gray-400 mt-2 text-lg">
            Real-time trading hours synchronized across timezones.
          </p>
        </header>

        <main>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <Clock time={currentTime} timezone={nasdaqTimezone} label="NASDAQ Time (ET)" />
            <Clock time={currentTime} timezone={localTimezone} label={`Your Time (${localTimezoneLabel})`} />
            <Clock time={currentTime} timezone={kstTimezone} label="Seoul Time (KST)" />
          </div>

          <StatusIndicator status={marketStatus} />
          
          <DSTCountdown />

          <TimezoneTable localTimezone={localTimezone} kstTimezone={kstTimezone} marketStatus={marketStatus} />

        </main>
        <footer className="text-center text-gray-500 mt-12 text-sm">
            <p>Market data is for informational purposes only. All times are automatically adjusted for Daylight Saving Time.</p>
            <p>&copy; {new Date().getFullYear()} NASDAQ Time Converter. All Rights Reserved.</p>
        </footer>
      </div>
    </div>
  );
};

export default App;
