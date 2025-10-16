import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const DigitalTicketing = ({ onTicketSale }) => {
  const [scannerActive, setScannerActive] = useState(false);
  const [dailyStats, setDailyStats] = useState({
    totalSales: 1247.50,
    ticketsSold: 89,
    digitalPayments: 67,
    cashPayments: 22
  });
  const [recentTransactions, setRecentTransactions] = useState([
    { id: 1, type: 'QR Scan', amount: 2.50, method: 'Digital', time: '2:25 PM', status: 'completed' },
    { id: 2, type: 'Cash Fare', amount: 3.00, method: 'Cash', time: '2:23 PM', status: 'completed' },
    { id: 3, type: 'Student Pass', amount: 1.50, method: 'Digital', time: '2:20 PM', status: 'completed' },
    { id: 4, type: 'Senior Discount', amount: 1.25, method: 'Cash', time: '2:18 PM', status: 'completed' }
  ]);

  const fareTypes = [
    { id: 'adult', name: 'Adult Fare', price: 2.50, icon: 'User' },
    { id: 'student', name: 'Student', price: 1.50, icon: 'GraduationCap' },
    { id: 'senior', name: 'Senior', price: 1.25, icon: 'Users' },
    { id: 'child', name: 'Child', price: 1.00, icon: 'Baby' }
  ];

  const handleQRScan = () => {
    setScannerActive(true);
    // Simulate QR scan process
    setTimeout(() => {
      const newTransaction = {
        id: Date.now(),
        type: 'QR Scan',
        amount: 2.50,
        method: 'Digital',
        time: new Date()?.toLocaleTimeString('en-US', { 
          hour: '2-digit', 
          minute: '2-digit' 
        }),
        status: 'completed'
      };
      
      setRecentTransactions(prev => [newTransaction, ...prev?.slice(0, 4)]);
      setDailyStats(prev => ({
        ...prev,
        totalSales: prev?.totalSales + 2.50,
        ticketsSold: prev?.ticketsSold + 1,
        digitalPayments: prev?.digitalPayments + 1
      }));
      
      setScannerActive(false);
      onTicketSale(newTransaction);
    }, 2000);
  };

  const handleCashFare = (fareType) => {
    const newTransaction = {
      id: Date.now(),
      type: fareType?.name,
      amount: fareType?.price,
      method: 'Cash',
      time: new Date()?.toLocaleTimeString('en-US', { 
        hour: '2-digit', 
        minute: '2-digit' 
      }),
      status: 'completed'
    };
    
    setRecentTransactions(prev => [newTransaction, ...prev?.slice(0, 4)]);
    setDailyStats(prev => ({
      ...prev,
      totalSales: prev?.totalSales + fareType?.price,
      ticketsSold: prev?.ticketsSold + 1,
      cashPayments: prev?.cashPayments + 1
    }));
    
    onTicketSale(newTransaction);
  };

  return (
    <div className="bg-card rounded-brand-lg border border-border p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-heading text-xl text-foreground">Digital Ticketing</h2>
        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 bg-transit-green rounded-full pulse-live"></div>
          <span className="text-sm text-text-secondary">System Online</span>
        </div>
      </div>
      {/* Daily Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-muted rounded-brand-md p-3">
          <div className="flex items-center space-x-2 mb-1">
            <Icon name="DollarSign" size={14} className="text-success" />
            <span className="text-xs text-text-secondary">Total Sales</span>
          </div>
          <p className="font-mono text-lg font-medium text-foreground">
            ${dailyStats?.totalSales?.toFixed(2)}
          </p>
        </div>

        <div className="bg-muted rounded-brand-md p-3">
          <div className="flex items-center space-x-2 mb-1">
            <Icon name="Ticket" size={14} className="text-primary" />
            <span className="text-xs text-text-secondary">Tickets Sold</span>
          </div>
          <p className="font-mono text-lg font-medium text-foreground">
            {dailyStats?.ticketsSold}
          </p>
        </div>

        <div className="bg-muted rounded-brand-md p-3">
          <div className="flex items-center space-x-2 mb-1">
            <Icon name="Smartphone" size={14} className="text-secondary" />
            <span className="text-xs text-text-secondary">Digital</span>
          </div>
          <p className="font-mono text-lg font-medium text-foreground">
            {dailyStats?.digitalPayments}
          </p>
        </div>

        <div className="bg-muted rounded-brand-md p-3">
          <div className="flex items-center space-x-2 mb-1">
            <Icon name="Banknote" size={14} className="text-warning" />
            <span className="text-xs text-text-secondary">Cash</span>
          </div>
          <p className="font-mono text-lg font-medium text-foreground">
            {dailyStats?.cashPayments}
          </p>
        </div>
      </div>
      {/* QR Scanner */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-medium text-sm text-foreground">QR Code Scanner</h3>
          <Button
            variant={scannerActive ? "destructive" : "default"}
            size="sm"
            onClick={scannerActive ? () => setScannerActive(false) : handleQRScan}
            iconName={scannerActive ? "Square" : "QrCode"}
            iconPosition="left"
            iconSize={16}
            loading={scannerActive}
            className="touch-optimized"
          >
            {scannerActive ? 'Stop Scan' : 'Scan QR Code'}
          </Button>
        </div>
        
        {scannerActive && (
          <div className="bg-primary/10 border-2 border-dashed border-primary rounded-brand-md p-8 text-center">
            <Icon name="QrCode" size={48} className="text-primary mx-auto mb-3" />
            <p className="text-primary font-medium">Scanning for QR codes...</p>
            <p className="text-sm text-text-secondary mt-1">Point camera at passenger's ticket</p>
          </div>
        )}
      </div>
      {/* Cash Fare Options */}
      <div className="mb-6">
        <h3 className="font-medium text-sm text-foreground mb-3">Cash Fare Collection</h3>
        <div className="grid grid-cols-2 gap-3">
          {fareTypes?.map((fare) => (
            <Button
              key={fare?.id}
              variant="outline"
              onClick={() => handleCashFare(fare)}
              iconName={fare?.icon}
              iconPosition="left"
              iconSize={16}
              className="touch-optimized justify-start"
            >
              <div className="flex-1 text-left">
                <div className="font-medium">{fare?.name}</div>
                <div className="text-xs text-text-secondary">${fare?.price?.toFixed(2)}</div>
              </div>
            </Button>
          ))}
        </div>
      </div>
      {/* Recent Transactions */}
      <div>
        <h3 className="font-medium text-sm text-foreground mb-3">Recent Transactions</h3>
        <div className="space-y-2">
          {recentTransactions?.map((transaction) => (
            <div key={transaction?.id} className="flex items-center justify-between p-3 bg-muted rounded-brand-md">
              <div className="flex items-center space-x-3">
                <div className={`w-2 h-2 rounded-full ${
                  transaction?.method === 'Digital' ? 'bg-secondary' : 'bg-warning'
                }`}></div>
                <div>
                  <p className="font-medium text-sm text-foreground">{transaction?.type}</p>
                  <p className="text-xs text-text-secondary">{transaction?.time}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-mono font-medium text-success">${transaction?.amount?.toFixed(2)}</p>
                <p className="text-xs text-text-secondary">{transaction?.method}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DigitalTicketing;