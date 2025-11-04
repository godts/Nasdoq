
import React from 'react';
import { MarketStatus } from '../types';

interface StatusIndicatorProps {
  status: MarketStatus;
}

const statusConfig = {
  [MarketStatus.OPEN]: {
    text: 'Market is Open',
    color: 'bg-green-500',
    shadow: 'shadow-[0_0_15px_rgba(34,197,94,0.7)]',
  },
  [MarketStatus.CLOSED]: {
    text: 'Market is Closed',
    color: 'bg-red-500',
    shadow: 'shadow-[0_0_15px_rgba(239,68,68,0.7)]',
  },
  [MarketStatus.PRE_MARKET]: {
    text: 'Pre-Market Trading',
    color: 'bg-yellow-500',
    shadow: 'shadow-[0_0_15px_rgba(234,179,8,0.7)]',
  },
  [MarketStatus.AFTER_HOURS]: {
    text: 'After-Hours Trading',
    color: 'bg-blue-500',
    shadow: 'shadow-[0_0_15px_rgba(59,130,246,0.7)]',
  },
};

const StatusIndicator: React.FC<StatusIndicatorProps> = ({ status }) => {
  const config = statusConfig[status];

  return (
    <div className="bg-gray-800 p-6 rounded-lg shadow-lg flex items-center justify-center space-x-4 mb-8 border border-gray-700">
      <div className={`relative w-5 h-5 rounded-full ${config.color}`}>
        <div className={`absolute -inset-1 rounded-full ${config.color} ${config.shadow} opacity-75 animate-pulse`}></div>
      </div>
      <span className="text-2xl font-semibold text-white">{config.text}</span>
    </div>
  );
};

export default StatusIndicator;
