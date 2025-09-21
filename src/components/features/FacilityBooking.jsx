import React, { useState } from 'react';
import { Card, CardHeader, CardContent, CardTitle } from '../ui/Card';
import DataTable from '../ui/DataTable';
import Button from '../ui/Button';
import FormInput from '../ui/FormInput';
import { PlusIcon, EditIcon, TrashIcon, MapPinIcon, ClockIcon, UserIcon } from 'lucide-react';
import { mockBookings, mockFacilities, mockMembers } from '../../data/mockData';
import { format } from 'date-fns';

const FacilityBooking = () => {
  const [bookings, setBookings] = useState(mockBookings);
  const [facilities] = useState(mockFacilities);
  const [members] = useState(mockMembers);
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingBooking, setEditingBooking] = useState(null);
  const [formData, setFormData] = useState({
    facilityId: '',
    memberId: '',
    startTime: '',
    endTime: '',
    purpose: ''
  });
  
  const getFacilityName = (facilityId) => {
    const facility = facilities.find(f => f.facilityId === facilityId);
    return facility ? facility.name : 'Unknown';
  };
  
  const getMemberName = (memberId) => {
    const member = members.find(m => m.memberId === memberId);
    return member ? `${member.firstName} ${member.lastName}` : 'Unknown';
  };
  
  const columns = [
    {
      key: 'facilityId',
      header: 'Facility',
      render: (value) => (
        <div className="flex items-center space-x-1">
          <MapPinIcon className="w-4 h-4 text-muted" />
          <span>{getFacilityName(value)}</span>
        </div>
      )
    },
    {
      key: 'memberId',
      header: 'Member',
      render: (value) => (
        <div className="flex items-center space-x-1">
          <UserIcon className="w-4 h-4 text-muted" />
          <span>{getMemberName(value)}</span>
        </div>
      )
    },
    {
      key: 'startTime',
      header: 'Date & Time',
      render: (value, booking) => (
        <div className="flex flex-col space-y-1">
          <span className="text-sm">{format(new Date(value), 'MMM dd, yyyy')}</span>
          <div className="flex items-center space-x-1">
            <ClockIcon className="w-4 h-4 text-muted" />
            <span className="text-sm">
              {format(new Date(value), 'HH:mm')} - {format(new Date(booking.endTime), 'HH:mm')}
            </span>
          </div>
        </div>
      )
    },
    {
      key: 'purpose',
      header: 'Purpose',
    },
    {
      key: 'actions',
      header: 'Actions',
      render: (_, booking) => (
        <div className="flex space-x-2">
          <button
            onClick={() => handleEdit(booking)}
            className="p-1 text-blue-600 hover:bg-blue-100 rounded"
          >
            <EditIcon className="w-4 h-4" />
          </button>
          <button
            onClick={() => handleDelete(booking.bookingId)}
            className="p-1 text-red-600 hover:bg-red-100 rounded"
          >
            <TrashIcon className="w-4 h-4" />
          </button>
        </div>
      )
    }
  ];
  
  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (editingBooking) {
      setBookings(bookings.map(booking => 
        booking.bookingId === editingBooking.bookingId 
          ? { ...booking, ...formData, updatedAt: new Date().toISOString() }
          : booking
      ));
      setEditingBooking(null);
    } else {
      const newBooking = {
        bookingId: Date.now().toString(),
        ...formData,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      setBookings([...bookings, newBooking]);
    }
    
    setFormData({
      facilityId: '',
      memberId: '',
      startTime: '',
      endTime: '',
      purpose: ''
    });
    setShowAddForm(false);
  };
  
  const handleEdit = (booking) => {
    setEditingBooking(booking);
    setFormData({
      facilityId: booking.facilityId,
      memberId: booking.memberId,
      startTime: booking.startTime.slice(0, 16),
      endTime: booking.endTime.slice(0, 16),
      purpose: booking.purpose
    });
    setShowAddForm(true);
  };
  
  const handleDelete = (bookingId) => {
    setBookings(bookings.filter(booking => booking.bookingId !== bookingId));
  };
  
  const handleCancel = () => {
    setShowAddForm(false);
    setEditingBooking(null);
    setFormData({
      facilityId: '',
      memberId: '',
      startTime: '',
      endTime: '',
      purpose: ''
    });
  };
  
  return (
    <div className="space-y-lg-custom">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="display">Facility Booking</h1>
          <p className="body text-muted">Manage facility reservations and schedules</p>
        </div>
        <Button 
          onClick={() => setShowAddForm(true)}
          className="flex items-center space-x-2"
        >
          <PlusIcon className="w-4 h-4" />
          <span>New Booking</span>
        </Button>
      </div>
      
      {/* Facilities Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-md-custom">
        {facilities.map((facility) => (
          <Card key={facility.facilityId}>
            <CardContent className="p-md-custom">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-semibold">{facility.name}</h3>
                  <p className="caption">{facility.description}</p>
                  <p className="text-sm text-muted mt-1">Capacity: {facility.capacity}</p>
                </div>
                <MapPinIcon className="w-6 h-6 text-muted" />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
      
      {showAddForm && (
        <Card>
          <CardHeader>
            <CardTitle>{editingBooking ? 'Edit Booking' : 'New Facility Booking'}</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-md-custom">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-md-custom">
                <FormInput
                  label="Facility"
                  variant="select"
                  value={formData.facilityId}
                  onChange={(e) => setFormData({...formData, facilityId: e.target.value})}
                  options={facilities.map(f => ({ value: f.facilityId, label: f.name }))}
                  required
                />
                <FormInput
                  label="Member"
                  variant="select"
                  value={formData.memberId}
                  onChange={(e) => setFormData({...formData, memberId: e.target.value})}
                  options={members.map(m => ({ 
                    value: m.memberId, 
                    label: `${m.firstName} ${m.lastName}` 
                  }))}
                  required
                />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-md-custom">
                <FormInput
                  label="Start Time"
                  variant="datetime-local"
                  value={formData.startTime}
                  onChange={(e) => setFormData({...formData, startTime: e.target.value})}
                  required
                />
                <FormInput
                  label="End Time"
                  variant="datetime-local"
                  value={formData.endTime}
                  onChange={(e) => setFormData({...formData, endTime: e.target.value})}
                  required
                />
              </div>
              
              <FormInput
                label="Purpose"
                variant="textarea"
                value={formData.purpose}
                onChange={(e) => setFormData({...formData, purpose: e.target.value})}
                placeholder="Describe the purpose of this booking..."
                required
              />
              
              <div className="flex flex-col sm:flex-row gap-md-custom">
                <Button type="submit" className="sm:w-auto">
                  {editingBooking ? 'Update Booking' : 'Create Booking'}
                </Button>
                <Button type="button" variant="secondary" onClick={handleCancel} className="sm:w-auto">
                  Cancel
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}
      
      <Card>
        <CardHeader>
          <CardTitle>Current Bookings ({bookings.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <DataTable 
            data={bookings} 
            columns={columns} 
            variant="filterable"
          />
        </CardContent>
      </Card>
    </div>
  );
};

export default FacilityBooking;