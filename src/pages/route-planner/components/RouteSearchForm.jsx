import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';

const RouteSearchForm = ({ onSearch, isLoading }) => {
  const [searchData, setSearchData] = useState({
    from: '',
    to: '',
    departureTime: 'now',
    preferences: 'fastest'
  });

  const timeOptions = [
    { value: 'now', label: 'Leave Now' },
    { value: 'depart', label: 'Depart At' },
    { value: 'arrive', label: 'Arrive By' }
  ];

  const preferenceOptions = [
    { value: 'fastest', label: 'Fastest Route' },
    { value: 'least-crowded', label: 'Least Crowded' },
    { value: 'least-walking', label: 'Minimal Walking' },
    { value: 'accessible', label: 'Wheelchair Accessible' },
    { value: 'cheapest', label: 'Most Economical' }
  ];

  const handleInputChange = (field, value) => {
    setSearchData(prev => ({ ...prev, [field]: value }));
  };

  const handleSearch = () => {
    onSearch(searchData);
  };

  const swapLocations = () => {
    setSearchData(prev => ({
      ...prev,
      from: prev?.to,
      to: prev?.from
    }));
  };

  return (
    <div className="bg-card border border-border rounded-brand-lg p-6 shadow-subtle">
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
          <Icon name="Route" size={20} className="text-primary" />
        </div>
        <div>
          <h2 className="font-heading text-xl text-foreground">Plan Your Journey</h2>
          <p className="text-sm text-text-secondary">Smart route planning with real-time insights</p>
        </div>
      </div>
      <div className="space-y-4">
        {/* From/To Inputs */}
        <div className="relative">
          <Input
            label="From"
            type="text"
            placeholder="Enter starting location or use current location"
            value={searchData?.from}
            onChange={(e) => handleInputChange('from', e?.target?.value)}
            className="pr-12"
          />
          <Button
            variant="ghost"
            size="icon"
            className="absolute right-2 top-8"
            onClick={() => handleInputChange('from', 'Current Location')}
          >
            <Icon name="MapPin" size={16} />
          </Button>
        </div>

        <div className="flex justify-center">
          <Button
            variant="ghost"
            size="icon"
            onClick={swapLocations}
            className="touch-optimized"
          >
            <Icon name="ArrowUpDown" size={20} />
          </Button>
        </div>

        <div className="relative">
          <Input
            label="To"
            type="text"
            placeholder="Enter destination"
            value={searchData?.to}
            onChange={(e) => handleInputChange('to', e?.target?.value)}
          />
        </div>

        {/* Time and Preferences */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Select
            label="Departure Time"
            options={timeOptions}
            value={searchData?.departureTime}
            onChange={(value) => handleInputChange('departureTime', value)}
          />

          <Select
            label="Route Preference"
            options={preferenceOptions}
            value={searchData?.preferences}
            onChange={(value) => handleInputChange('preferences', value)}
          />
        </div>

        {/* Quick Location Buttons */}
        <div className="flex flex-wrap gap-2 pt-2">
          <span className="text-sm text-text-secondary">Quick locations:</span>
          {['Downtown', 'Airport', 'University', 'Mall']?.map((location) => (
            <Button
              key={location}
              variant="outline"
              size="xs"
              onClick={() => handleInputChange('to', location)}
            >
              {location}
            </Button>
          ))}
        </div>

        {/* Search Button */}
        <Button
          variant="default"
          size="lg"
          fullWidth
          loading={isLoading}
          onClick={handleSearch}
          iconName="Search"
          iconPosition="left"
          className="mt-6"
        >
          Find Best Routes
        </Button>
      </div>
    </div>
  );
};

export default RouteSearchForm;