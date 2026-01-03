"use client";

import { useState, useEffect } from 'react';
import { Clock } from 'lucide-react';

export default function CountdownTimer({ initialSeconds }: { initialSeconds: number }) {
  const [secondsLeft, setSecondsLeft] = useState(initialSeconds);

  useEffect(() => {
    if (secondsLeft <= 0) return;

    const intervalId = setInterval(() => {
      setSecondsLeft(secondsLeft - 1);
    }, 1000);

    return () => clearInterval(intervalId);
  }, [secondsLeft]);

  const formatTime = (totalSeconds: number) => {
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    
    return { hours, minutes, seconds };
  };

  const { hours, minutes, seconds } = formatTime(secondsLeft);

  return (
    <div className="text-center">
      <h3 className="text-lg font-semibold text-muted-foreground mb-4 flex items-center justify-center gap-2">
        <Clock className="w-5 h-5"/>
        Estimated Waiting Time
      </h3>
      <div className="flex justify-center items-center gap-4">
        {hours > 0 && (
          <div className="text-center p-4 rounded-lg bg-gray-100 w-24">
            <p className="text-4xl font-bold text-primary">{String(hours).padStart(2, '0')}</p>
            <p className="text-sm text-muted-foreground">Hours</p>
          </div>
        )}
        <div className="text-center p-4 rounded-lg bg-gray-100 w-24">
          <p className="text-4xl font-bold text-primary">{String(minutes).padStart(2, '0')}</p>
          <p className="text-sm text-muted-foreground">Minutes</p>
        </div>
        <div className="text-center p-4 rounded-lg bg-gray-100 w-24">
          <p className="text-4xl font-bold text-primary">{String(seconds).padStart(2, '0')}</p>
          <p className="text-sm text-muted-foreground">Seconds</p>
        </div>
      </div>
      <p className="text-xs text-muted-foreground mt-4">This is an estimate. Your turn may be sooner or later.</p>
    </div>
  );
}
