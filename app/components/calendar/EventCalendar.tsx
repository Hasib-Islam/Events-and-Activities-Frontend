'use client';

import { useState } from 'react';
import {
  format,
  startOfMonth,
  endOfMonth,
  eachDayOfInterval,
  isSameMonth,
  isSameDay,
  addMonths,
  subMonths,
} from 'date-fns';
import {
  ChevronLeft,
  ChevronRight,
  Calendar as CalendarIcon,
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import type { Event } from '@/lib/types';

interface EventCalendarProps {
  events: Event[];
  onDateClick?: (date: Date, events: Event[]) => void;
}

export default function EventCalendar({
  events,
  onDateClick,
}: EventCalendarProps) {
  const [currentDate, setCurrentDate] = useState(new Date());

  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(currentDate);
  const daysInMonth = eachDayOfInterval({ start: monthStart, end: monthEnd });

  const eventsByDate = events.reduce((acc, event) => {
    const dateKey = format(new Date(event.date), 'yyyy-MM-dd');
    if (!acc[dateKey]) {
      acc[dateKey] = [];
    }
    acc[dateKey].push(event);
    return acc;
  }, {} as Record<string, Event[]>);

  const handlePreviousMonth = () => {
    setCurrentDate(subMonths(currentDate, 1));
  };

  const handleNextMonth = () => {
    setCurrentDate(addMonths(currentDate, 1));
  };

  const handleToday = () => {
    setCurrentDate(new Date());
  };

  const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  return (
    <div className="glass-dark rounded-2xl p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <Button
            variant="outline"
            size="sm"
            onClick={handleToday}
            leftIcon={<CalendarIcon className="w-4 h-4" />}
          >
            Today
          </Button>
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={handlePreviousMonth}
              className="text-gray-400 hover:text-white"
            >
              <ChevronLeft className="w-5 h-5" />
            </Button>
            <h3 className="text-xl font-bold text-white">
              {format(currentDate, 'MMMM yyyy')}
            </h3>
            <Button
              variant="ghost"
              size="icon"
              onClick={handleNextMonth}
              className="text-gray-400 hover:text-white"
            >
              <ChevronRight className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-7 gap-2 mb-4">
        {daysOfWeek.map((day) => (
          <div key={day} className="text-center">
            <span className="text-sm font-semibold text-gray-500">{day}</span>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-2">
        {Array.from({ length: monthStart.getDay() }).map((_, index) => (
          <div
            key={`empty-${index}`}
            className="h-32 rounded-lg bg-dark-800/30"
          />
        ))}

        {daysInMonth.map((day) => {
          const dateKey = format(day, 'yyyy-MM-dd');
          const dayEvents = eventsByDate[dateKey] || [];
          const isToday = isSameDay(day, new Date());
          const isCurrentMonth = isSameMonth(day, currentDate);

          return (
            <button
              key={dateKey}
              onClick={() => onDateClick?.(day, dayEvents)}
              className={`h-32 rounded-lg p-2 flex flex-col transition-all duration-300 ${
                isToday
                  ? 'bg-primary-500/20 border border-primary-500/30'
                  : 'bg-dark-800/30 hover:bg-dark-700/50 border border-dark-700/50'
              } ${!isCurrentMonth ? 'opacity-40' : ''}`}
            >
              <div className="flex justify-between items-start">
                <span
                  className={`text-sm font-medium ${
                    isToday ? 'text-primary-400' : 'text-gray-400'
                  }`}
                >
                  {format(day, 'd')}
                </span>
                {dayEvents.length > 0 && (
                  <span className="text-xs px-2 py-1 rounded-full bg-primary-500/20 text-primary-400">
                    {dayEvents.length}
                  </span>
                )}
              </div>

              <div className="mt-2 space-y-1 overflow-y-auto flex-1">
                {dayEvents.slice(0, 2).map((event) => (
                  <div
                    key={event.id}
                    className="text-xs p-1.5 rounded bg-gradient-to-r from-primary-500/10 to-secondary-500/10 border border-primary-500/20"
                  >
                    <p className="font-medium text-white truncate">
                      {event.title}
                    </p>
                    <p className="text-gray-400 truncate">{event.time}</p>
                  </div>
                ))}
                {dayEvents.length > 2 && (
                  <div className="text-xs text-gray-500 text-center">
                    +{dayEvents.length - 2} more
                  </div>
                )}
              </div>
            </button>
          );
        })}
      </div>

      <div className="mt-6 pt-6 border-t border-dark-700">
        <div className="flex items-center gap-4 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-primary-500/20 border border-primary-500/30" />
            <span className="text-gray-400">Today</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-gradient-to-r from-primary-500/10 to-secondary-500/10 border border-primary-500/20" />
            <span className="text-gray-400">Event</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-primary-500/20" />
            <span className="text-gray-400">{events.length} total events</span>
          </div>
        </div>
      </div>
    </div>
  );
}
