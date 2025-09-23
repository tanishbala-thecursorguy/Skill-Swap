import React, { useState, useEffect } from 'react';

interface ISTTimerProps {
  showDate?: boolean;
  showSeconds?: boolean;
  format?: '12h' | '24h';
  className?: string;
  style?: React.CSSProperties;
}

export default function ISTTimer({ 
  showDate = false, 
  showSeconds = true, 
  format = '12h',
  className = '',
  style = {}
}: ISTTimerProps) {
  const [currentTime, setCurrentTime] = useState<Date>(new Date());

  useEffect(() => {
    // Update time every second
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    // Initial update
    setCurrentTime(new Date());

    return () => clearInterval(timer);
  }, []);

  const formatISTTime = (date: Date) => {
    const options: Intl.DateTimeFormatOptions = {
      timeZone: 'Asia/Kolkata',
      hour: 'numeric',
      minute: '2-digit',
      hour12: format === '12h',
    };

    if (showSeconds) {
      options.second = '2-digit';
    }

    return date.toLocaleTimeString('en-IN', options);
  };

  const formatISTDate = (date: Date) => {
    const options: Intl.DateTimeFormatOptions = {
      timeZone: 'Asia/Kolkata',
      weekday: 'short',
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    };

    return date.toLocaleDateString('en-IN', options);
  };

  return (
    <div className={className} style={style}>
      <div className="flex flex-col items-center">
        {showDate && (
          <div className="text-sm opacity-80 mb-1">
            {formatISTDate(currentTime)}
          </div>
        )}
        <div className="flex items-center space-x-2">
          <div className="text-lg font-mono font-semibold">
            {formatISTTime(currentTime)}
          </div>
          <div className="text-xs opacity-70 bg-blue-100 text-blue-800 px-2 py-1 rounded-full">
            IST
          </div>
        </div>
      </div>
    </div>
  );
}
