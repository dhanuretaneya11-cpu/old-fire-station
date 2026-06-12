import React, { useState, useEffect } from 'react';
import { Clock, Calendar, AlertCircle } from 'lucide-react';
import { motion } from 'motion/react';

interface HoursStatusProps {
  customTime?: Date;
}

export default function HoursStatus({ customTime }: HoursStatusProps) {
  const [currentTime, setCurrentTime] = useState<Date>(customTime || new Date());

  useEffect(() => {
    if (customTime) {
      setCurrentTime(customTime);
      return;
    }
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 30000); // check status every 30 seconds
    return () => clearInterval(timer);
  }, [customTime]);

  const schedule: { [key: number]: { name: string; closed: boolean; open?: number; close?: number } } = {
    0: { name: 'Sunday', closed: true },
    1: { name: 'Monday', closed: true },
    2: { name: 'Tuesday', closed: false, open: 8, close: 16 }, // 8am - 4pm
    3: { name: 'Wednesday', closed: false, open: 8, close: 16 }, // 8am - 4pm
    4: { name: 'Thursday', closed: false, open: 8, close: 20 }, // 8am - 8pm
    5: { name: 'Friday', closed: false, open: 8, close: 21 }, // 8am - 9pm
    6: { name: 'Saturday', closed: false, open: 9, close: 16 }, // 9am - 4pm
  };

  const getStatus = () => {
    const day = currentTime.getDay();
    const hour = currentTime.getHours();
    const minute = currentTime.getMinutes();
    const decimalTime = hour + minute / 60;

    const todayHours = schedule[day];

    if (todayHours.closed || !todayHours.open || !todayHours.close) {
      // Find next open day
      let nextDayOffset = 1;
      let nextDay = (day + nextDayOffset) % 7;
      while (schedule[nextDay].closed) {
        nextDayOffset++;
        nextDay = (day + nextDayOffset) % 7;
      }
      const nextWeekDay = schedule[nextDay];
      return {
        isOpen: false,
        message: `Closed today`,
        subMessage: `Opens ${nextWeekDay.name} at ${nextWeekDay.open}:00 AM`,
        badgeColor: 'bg-[#B91C1C] text-[#F9F7F2] border-2 border-brand-dark'
      };
    }

    if (decimalTime < todayHours.open) {
      const remainingHours = Math.floor(todayHours.open - decimalTime);
      const remainingMinutes = Math.round((todayHours.open - decimalTime - remainingHours) * 60);
      const timeStr = remainingHours > 0 
        ? `${remainingHours}h ${remainingMinutes}m` 
        : `${remainingMinutes}m`;
      return {
        isOpen: false,
        message: 'Opening Soon',
        subMessage: `Opens at ${todayHours.open}:00 AM today (in ${timeStr})`,
        badgeColor: 'bg-transparent text-brand-dark border-2 border-brand-dark'
      };
    }

    if (decimalTime >= todayHours.close) {
      // Find next open day
      let nextDayOffset = 1;
      let nextDay = (day + nextDayOffset) % 7;
      while (schedule[nextDay].closed) {
        nextDayOffset++;
        nextDay = (day + nextDayOffset) % 7;
      }
      const nextWeekDay = schedule[nextDay];
      return {
        isOpen: false,
        message: 'Closed',
        subMessage: `Closed at ${todayHours.close > 12 ? todayHours.close - 12 : todayHours.close} PM. Opens ${nextWeekDay.name} at ${nextWeekDay.open}:00 AM`,
        badgeColor: 'bg-[#B91C1C] text-[#F9F7F2] border-2 border-brand-dark'
      };
    }

    // It is open!
    const remainingTime = todayHours.close - decimalTime;
    const remainingHours = Math.floor(remainingTime);
    const remainingMinutes = Math.round((remainingTime - remainingHours) * 60);

    let closingText = '';
    if (remainingHours > 0) {
      closingText = `${remainingHours}h ${remainingMinutes}m`;
    } else {
      closingText = `${remainingMinutes} mins`;
    }

    const nextClose = todayHours.close > 12 ? `${todayHours.close - 12} PM` : `${todayHours.close} AM`;

    return {
      isOpen: true,
      message: 'Now Open',
      subMessage: `Serving until ${nextClose} (closes in ${closingText})`,
      badgeColor: 'bg-[#F9F7F2] text-brand-dark border-2 border-brand-dark'
    };
  };

  const status = getStatus();
  const currentDayIndex = currentTime.getDay();

  return (
    <div id="hours-status-widget" className="bg-[#F9F7F2] border-2 border-brand-dark rounded-none p-6 shadow-[6px_6px_0px_0px_#1A1A1A] max-w-md w-full">
      <div className="flex justify-between items-start mb-6">
        <div>
          <h3 className="font-display font-black text-xl text-brand-dark flex items-center gap-2 uppercase tracking-tight">
            <Clock className="w-5 h-5 text-brand-red stroke-[2.5]" />
            Opening Hours
          </h3>
          <p className="font-mono text-xxs text-brand-dark uppercase tracking-widest mt-1 opacity-70">Live Venue Tracker</p>
        </div>
        
        <div className={`px-2.5 py-0.5 text-xxs font-mono font-black uppercase tracking-wider ${status.badgeColor}`}>
          {status.message}
        </div>
      </div>

      <div className="mb-6 p-4 bg-brand-dark text-[#F9F7F2] border-2 border-brand-dark">
        <p className="font-display text-sm font-black uppercase tracking-tight text-white mb-1.5">{status.message} — {status.subMessage}</p>
        <div className="text-white/60 font-mono text-[10px] uppercase tracking-wider flex items-center gap-1.5 leading-none">
          <Calendar className="w-3.5 h-3.5 text-brand-red" />
          <span>Local Time: {currentTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} • Salford, UK</span>
        </div>
      </div>

      <div className="space-y-1">
        {[2, 3, 4, 5, 6, 0, 1].map((dayIndex) => {
          const item = schedule[dayIndex];
          const isToday = currentDayIndex === dayIndex;
          
          return (
            <div 
              key={dayIndex}
              className={`flex items-center justify-between py-2 px-3 transition-all ${
                isToday 
                  ? 'bg-brand-dark text-white font-bold border-l-4 border-brand-red' 
                  : 'bg-transparent text-brand-dark opacity-80 hover:bg-brand-dark/5'
              }`}
            >
              <div className="flex items-center gap-2">
                <span className={`font-display text-xs uppercase tracking-wider ${isToday ? 'text-white font-black' : 'text-brand-dark font-bold'}`}>
                  {item.name}
                </span>
              </div>
              
              <div className="font-mono text-xs">
                {item.closed ? (
                  <span className={`uppercase font-black ${isToday ? 'text-brand-red' : 'text-brand-red/80'}`}>Closed</span>
                ) : (
                  <span className={isToday ? 'text-white font-black' : 'text-brand-dark font-medium'}>
                    {item.open}:00 AM - {item.close! > 12 ? `${item.close! - 12}:00 PM` : `${item.close!}:00 AM`}
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex items-center gap-2 mt-5 pt-4 border-t-2 border-brand-dark">
        <AlertCircle className="w-4 h-4 text-brand-red flex-shrink-0" />
        <p className="font-sans text-[11px] font-bold text-brand-dark/80 uppercase tracking-tight leading-normal">
          Kitchen closes 30 mins before closing time. Fresh sourdough rolls out from 8:00 AM Tue-Sat.
        </p>
      </div>
    </div>
  );
}
