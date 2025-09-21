import React from 'react';
import { Card, CardHeader, CardContent, CardTitle } from '../ui/Card';
import { UsersIcon, CalendarIcon, MapPinIcon, CreditCardIcon } from 'lucide-react';
import { mockMembers, mockEvents, mockBookings, mockPayments } from '../../data/mockData';

const Dashboard = () => {
  const stats = [
    {
      title: 'Active Members',
      value: mockMembers.filter(m => m.membershipStatus === 'active').length,
      icon: UsersIcon,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100'
    },
    {
      title: 'Upcoming Events',
      value: mockEvents.filter(e => new Date(e.startTime) > new Date()).length,
      icon: CalendarIcon,
      color: 'text-green-600',
      bgColor: 'bg-green-100'
    },
    {
      title: 'Today\'s Bookings',
      value: mockBookings.filter(b => {
        const today = new Date().toDateString();
        return new Date(b.startTime).toDateString() === today;
      }).length,
      icon: MapPinIcon,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100'
    },
    {
      title: 'Pending Payments',
      value: mockPayments.filter(p => p.status === 'pending').length,
      icon: CreditCardIcon,
      color: 'text-orange-600',
      bgColor: 'bg-orange-100'
    }
  ];
  
  const recentActivity = [
    'New member Sarah Wilson joined the club',
    'Court 1 booked for tomorrow 2-4 PM',
    'Weekly Tennis Practice rescheduled',
    'Club Championship registration opens'
  ];
  
  return (
    <div className="space-y-lg-custom">
      {/* Welcome Section */}
      <div>
        <h1 className="display mb-2">Dashboard</h1>
        <p className="body text-muted">Welcome back! Here's what's happening at your club.</p>
      </div>
      
      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-md-custom">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index}>
              <CardContent className="flex items-center p-md-custom">
                <div className={`p-3 rounded-lg ${stat.bgColor} mr-4`}>
                  <Icon className={`w-6 h-6 ${stat.color}`} />
                </div>
                <div>
                  <p className="caption">Total {stat.title}</p>
                  <p className="heading">{stat.value}</p>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
      
      {/* Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-lg-custom">
        {/* Recent Activity */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-sm-custom">
              {recentActivity.map((activity, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0"></div>
                  <p className="body">{activity}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
        
        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-sm-custom">
              <button className="p-4 border border-gray-200 rounded-md-custom hover:bg-gray-50 text-center">
                <UsersIcon className="w-8 h-8 mx-auto mb-2 text-primary" />
                <p className="body">Add Member</p>
              </button>
              <button className="p-4 border border-gray-200 rounded-md-custom hover:bg-gray-50 text-center">
                <CalendarIcon className="w-8 h-8 mx-auto mb-2 text-primary" />
                <p className="body">Create Event</p>
              </button>
              <button className="p-4 border border-gray-200 rounded-md-custom hover:bg-gray-50 text-center">
                <MapPinIcon className="w-8 h-8 mx-auto mb-2 text-primary" />
                <p className="body">Book Facility</p>
              </button>
              <button className="p-4 border border-gray-200 rounded-md-custom hover:bg-gray-50 text-center">
                <CreditCardIcon className="w-8 h-8 mx-auto mb-2 text-primary" />
                <p className="body">Process Payment</p>
              </button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;