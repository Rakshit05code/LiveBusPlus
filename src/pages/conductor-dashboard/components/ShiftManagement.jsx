import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ShiftManagement = ({ currentShift, onShiftUpdate }) => {
  const [shiftStatus, setShiftStatus] = useState(currentShift?.status || 'off-duty');
  const [shiftStartTime, setShiftStartTime] = useState(currentShift?.startTime || null);
  const [breakStartTime, setBreakStartTime] = useState(null);
  const [totalHours, setTotalHours] = useState(0);

  useEffect(() => {
    let interval;
    if (shiftStatus === 'on-duty' && shiftStartTime) {
      interval = setInterval(() => {
        const now = new Date();
        const start = new Date(shiftStartTime);
        const hours = (now - start) / (1000 * 60 * 60);
        setTotalHours(hours);
      }, 60000);
    }
    return () => clearInterval(interval);
  }, [shiftStatus, shiftStartTime]);

  const handleClockIn = () => {
    const now = new Date();
    setShiftStartTime(now);
    setShiftStatus('on-duty');
    onShiftUpdate({
      status: 'on-duty',
      startTime: now,
      conductorId: 'COND-001',
      busNumber: 'BUS-247'
    });
  };

  const handleClockOut = () => {
    setShiftStatus('off-duty');
    setShiftStartTime(null);
    setTotalHours(0);
    onShiftUpdate({
      status: 'off-duty',
      endTime: new Date(),
      totalHours: totalHours?.toFixed(2)
    });
  };

  const handleBreakStart = () => {
    setBreakStartTime(new Date());
    setShiftStatus('on-break');
  };

  const handleBreakEnd = () => {
    setBreakStartTime(null);
    setShiftStatus('on-duty');
  };

  const formatTime = (date) => {
    return date ? new Date(date)?.toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit' 
    }) : '--:--';
  };

  return (
    <div className="bg-card rounded-brand-lg border border-border p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className={`w-3 h-3 rounded-full ${
            shiftStatus === 'on-duty' ? 'bg-transit-green pulse-live' :
            shiftStatus === 'on-break'? 'bg-warning' : 'bg-muted'
          }`}></div>
          <h2 className="font-heading text-xl text-foreground">Shift Management</h2>
        </div>
        <div className="text-right">
          <p className="text-sm text-text-secondary">Conductor ID</p>
          <p className="font-mono font-medium text-foreground">COND-001</p>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-muted rounded-brand-md p-4">
          <div className="flex items-center space-x-2 mb-2">
            <Icon name="Clock" size={16} className="text-text-secondary" />
            <span className="text-sm text-text-secondary">Shift Start</span>
          </div>
          <p className="font-mono text-lg font-medium text-foreground">
            {formatTime(shiftStartTime)}
          </p>
        </div>

        <div className="bg-muted rounded-brand-md p-4">
          <div className="flex items-center space-x-2 mb-2">
            <Icon name="Timer" size={16} className="text-text-secondary" />
            <span className="text-sm text-text-secondary">Hours Worked</span>
          </div>
          <p className="font-mono text-lg font-medium text-foreground">
            {totalHours?.toFixed(1)}h
          </p>
        </div>

        <div className="bg-muted rounded-brand-md p-4">
          <div className="flex items-center space-x-2 mb-2">
            <Icon name="MapPin" size={16} className="text-text-secondary" />
            <span className="text-sm text-text-secondary">Current Route</span>
          </div>
          <p className="font-mono text-lg font-medium text-foreground">
            Route 42A
          </p>
        </div>
      </div>
      <div className="flex flex-wrap gap-3">
        {shiftStatus === 'off-duty' && (
          <Button
            variant="default"
            onClick={handleClockIn}
            iconName="Play"
            iconPosition="left"
            iconSize={16}
            className="touch-optimized"
          >
            Clock In
          </Button>
        )}

        {shiftStatus === 'on-duty' && (
          <>
            <Button
              variant="outline"
              onClick={handleBreakStart}
              iconName="Pause"
              iconPosition="left"
              iconSize={16}
              className="touch-optimized"
            >
              Start Break
            </Button>
            <Button
              variant="destructive"
              onClick={handleClockOut}
              iconName="Square"
              iconPosition="left"
              iconSize={16}
              className="touch-optimized"
            >
              Clock Out
            </Button>
          </>
        )}

        {shiftStatus === 'on-break' && (
          <Button
            variant="success"
            onClick={handleBreakEnd}
            iconName="Play"
            iconPosition="left"
            iconSize={16}
            className="touch-optimized"
          >
            End Break
          </Button>
        )}
      </div>
      {shiftStatus === 'on-break' && breakStartTime && (
        <div className="mt-4 p-3 bg-warning/10 border border-warning/20 rounded-brand-md">
          <div className="flex items-center space-x-2">
            <Icon name="Coffee" size={16} className="text-warning" />
            <span className="text-sm text-warning font-medium">
              Break started at {formatTime(breakStartTime)}
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

export default ShiftManagement;