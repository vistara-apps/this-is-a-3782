import React, { useState } from 'react';
import { Card, CardHeader, CardContent, CardTitle } from '../ui/Card';
import DataTable from '../ui/DataTable';
import Button from '../ui/Button';
import FormInput from '../ui/FormInput';
import { PlusIcon, EditIcon, TrashIcon, CalendarIcon, ClockIcon, MapPinIcon } from 'lucide-react';
import { mockEvents } from '../../data/mockData';
import { format } from 'date-fns';

const EventScheduling = () => {
  const [events, setEvents] = useState(mockEvents);
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingEvent, setEditingEvent] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    startTime: '',
    endTime: '',
    location: '',
    rsvpDeadline: ''
  });
  
  const columns = [
    {
      key: 'title',
      header: 'Event Title',
      render: (value, event) => (
        <div>
          <p className="font-medium">{value}</p>
          <p className="text-sm text-muted">{event.description}</p>
        </div>
      )
    },
    {
      key: 'startTime',
      header: 'Date & Time',
      render: (value, event) => (
        <div className="flex flex-col space-y-1">
          <div className="flex items-center space-x-1">
            <CalendarIcon className="w-4 h-4 text-muted" />
            <span className="text-sm">{format(new Date(value), 'MMM dd, yyyy')}</span>
          </div>
          <div className="flex items-center space-x-1">
            <ClockIcon className="w-4 h-4 text-muted" />
            <span className="text-sm">
              {format(new Date(value), 'HH:mm')} - {format(new Date(event.endTime), 'HH:mm')}
            </span>
          </div>
        </div>
      )
    },
    {
      key: 'location',
      header: 'Location',
      render: (value) => (
        <div className="flex items-center space-x-1">
          <MapPinIcon className="w-4 h-4 text-muted" />
          <span className="text-sm">{value}</span>
        </div>
      )
    },
    {
      key: 'rsvpDeadline',
      header: 'RSVP Deadline',
      render: (value) => format(new Date(value), 'MMM dd, HH:mm')
    },
    {
      key: 'actions',
      header: 'Actions',
      render: (_, event) => (
        <div className="flex space-x-2">
          <button
            onClick={() => handleEdit(event)}
            className="p-1 text-blue-600 hover:bg-blue-100 rounded"
          >
            <EditIcon className="w-4 h-4" />
          </button>
          <button
            onClick={() => handleDelete(event.eventId)}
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
    
    if (editingEvent) {
      setEvents(events.map(event => 
        event.eventId === editingEvent.eventId 
          ? { ...event, ...formData, updatedAt: new Date().toISOString() }
          : event
      ));
      setEditingEvent(null);
    } else {
      const newEvent = {
        eventId: Date.now().toString(),
        clubId: '1',
        ...formData,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      setEvents([...events, newEvent]);
    }
    
    setFormData({
      title: '',
      description: '',
      startTime: '',
      endTime: '',
      location: '',
      rsvpDeadline: ''
    });
    setShowAddForm(false);
  };
  
  const handleEdit = (event) => {
    setEditingEvent(event);
    setFormData({
      title: event.title,
      description: event.description,
      startTime: event.startTime.slice(0, 16), // Format for datetime-local input
      endTime: event.endTime.slice(0, 16),
      location: event.location,
      rsvpDeadline: event.rsvpDeadline.slice(0, 16)
    });
    setShowAddForm(true);
  };
  
  const handleDelete = (eventId) => {
    setEvents(events.filter(event => event.eventId !== eventId));
  };
  
  const handleCancel = () => {
    setShowAddForm(false);
    setEditingEvent(null);
    setFormData({
      title: '',
      description: '',
      startTime: '',
      endTime: '',
      location: '',
      rsvpDeadline: ''
    });
  };
  
  return (
    <div className="space-y-lg-custom">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="display">Event Scheduling</h1>
          <p className="body text-muted">Create and manage club events and activities</p>
        </div>
        <Button 
          onClick={() => setShowAddForm(true)}
          className="flex items-center space-x-2"
        >
          <PlusIcon className="w-4 h-4" />
          <span>Create Event</span>
        </Button>
      </div>
      
      {showAddForm && (
        <Card>
          <CardHeader>
            <CardTitle>{editingEvent ? 'Edit Event' : 'Create New Event'}</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-md-custom">
              <FormInput
                label="Event Title"
                value={formData.title}
                onChange={(e) => setFormData({...formData, title: e.target.value})}
                required
              />
              
              <FormInput
                label="Description"
                variant="textarea"
                value={formData.description}
                onChange={(e) => setFormData({...formData, description: e.target.value})}
                required
              />
              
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
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-md-custom">
                <FormInput
                  label="Location"
                  value={formData.location}
                  onChange={(e) => setFormData({...formData, location: e.target.value})}
                  required
                />
                <FormInput
                  label="RSVP Deadline"
                  variant="datetime-local"
                  value={formData.rsvpDeadline}
                  onChange={(e) => setFormData({...formData, rsvpDeadline: e.target.value})}
                  required
                />
              </div>
              
              <div className="flex flex-col sm:flex-row gap-md-custom">
                <Button type="submit" className="sm:w-auto">
                  {editingEvent ? 'Update Event' : 'Create Event'}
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
          <CardTitle>Upcoming Events ({events.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <DataTable 
            data={events} 
            columns={columns} 
            variant="filterable"
          />
        </CardContent>
      </Card>
    </div>
  );
};

export default EventScheduling;