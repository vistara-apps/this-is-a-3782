import React, { useState } from 'react';
import { Card, CardHeader, CardContent, CardTitle } from '../ui/Card';
import DataTable from '../ui/DataTable';
import Button from '../ui/Button';
import FormInput from '../ui/FormInput';
import { PlusIcon, CreditCardIcon, CheckCircleIcon, ClockIcon, XCircleIcon } from 'lucide-react';
import { mockPayments, mockMembers } from '../../data/mockData';
import { format } from 'date-fns';

const PaymentManagement = () => {
  const [payments, setPayments] = useState(mockPayments);
  const [members] = useState(mockMembers);
  const [showAddForm, setShowAddForm] = useState(false);
  const [formData, setFormData] = useState({
    memberId: '',
    amount: '',
    type: '',
    description: ''
  });
  
  const getMemberName = (memberId) => {
    const member = members.find(m => m.memberId === memberId);
    return member ? `${member.firstName} ${member.lastName}` : 'Unknown';
  };
  
  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed':
        return <CheckCircleIcon className="w-4 h-4 text-green-600" />;
      case 'pending':
        return <ClockIcon className="w-4 h-4 text-yellow-600" />;
      case 'failed':
        return <XCircleIcon className="w-4 h-4 text-red-600" />;
      default:
        return <ClockIcon className="w-4 h-4 text-gray-600" />;
    }
  };
  
  const columns = [
    {
      key: 'memberId',
      header: 'Member',
      render: (value) => getMemberName(value)
    },
    {
      key: 'amount',
      header: 'Amount',
      render: (value) => `$${value.toFixed(2)}`
    },
    {
      key: 'type',
      header: 'Type',
      render: (value) => (
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
          value === 'membership' ? 'bg-blue-100 text-blue-800' : 'bg-purple-100 text-purple-800'
        }`}>
          {value}
        </span>
      )
    },
    {
      key: 'status',
      header: 'Status',
      render: (value) => (
        <div className="flex items-center space-x-1">
          {getStatusIcon(value)}
          <span className={`text-sm font-medium ${
            value === 'completed' ? 'text-green-600' :
            value === 'pending' ? 'text-yellow-600' :
            'text-red-600'
          }`}>
            {value}
          </span>
        </div>
      )
    },
    {
      key: 'paymentDate',
      header: 'Date',
      render: (value) => format(new Date(value), 'MMM dd, yyyy')
    },
    {
      key: 'actions',
      header: 'Actions',
      render: (_, payment) => (
        <div className="flex space-x-2">
          {payment.status === 'pending' && (
            <>
              <Button
                size="sm"
                variant="accent"
                onClick={() => handleStatusChange(payment.paymentId, 'completed')}
              >
                Approve
              </Button>
              <Button
                size="sm"
                variant="destructive"
                onClick={() => handleStatusChange(payment.paymentId, 'failed')}
              >
                Decline
              </Button>
            </>
          )}
        </div>
      )
    }
  ];
  
  const handleSubmit = (e) => {
    e.preventDefault();
    
    const newPayment = {
      paymentId: Date.now().toString(),
      ...formData,
      amount: parseFloat(formData.amount),
      status: 'pending',
      paymentDate: new Date().toISOString().split('T')[0]
    };
    
    setPayments([newPayment, ...payments]);
    setFormData({
      memberId: '',
      amount: '',
      type: '',
      description: ''
    });
    setShowAddForm(false);
  };
  
  const handleStatusChange = (paymentId, newStatus) => {
    setPayments(payments.map(payment => 
      payment.paymentId === paymentId 
        ? { ...payment, status: newStatus }
        : payment
    ));
  };
  
  const handleCancel = () => {
    setShowAddForm(false);
    setFormData({
      memberId: '',
      amount: '',
      type: '',
      description: ''
    });
  };
  
  // Calculate totals
  const totalRevenue = payments
    .filter(p => p.status === 'completed')
    .reduce((sum, p) => sum + p.amount, 0);
    
  const pendingAmount = payments
    .filter(p => p.status === 'pending')
    .reduce((sum, p) => sum + p.amount, 0);
  
  return (
    <div className="space-y-lg-custom">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="display">Payment Management</h1>
          <p className="body text-muted">Process member payments and track revenue</p>
        </div>
        <Button 
          onClick={() => setShowAddForm(true)}
          className="flex items-center space-x-2"
        >
          <PlusIcon className="w-4 h-4" />
          <span>Record Payment</span>
        </Button>
      </div>
      
      {/* Payment Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-md-custom">
        <Card>
          <CardContent className="flex items-center p-md-custom">
            <div className="p-3 rounded-lg bg-green-100 mr-4">
              <CheckCircleIcon className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <p className="caption">Total Revenue</p>
              <p className="heading">${totalRevenue.toFixed(2)}</p>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="flex items-center p-md-custom">
            <div className="p-3 rounded-lg bg-yellow-100 mr-4">
              <ClockIcon className="w-6 h-6 text-yellow-600" />
            </div>
            <div>
              <p className="caption">Pending Payments</p>
              <p className="heading">${pendingAmount.toFixed(2)}</p>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="flex items-center p-md-custom">
            <div className="p-3 rounded-lg bg-blue-100 mr-4">
              <CreditCardIcon className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <p className="caption">Total Transactions</p>
              <p className="heading">{payments.length}</p>
            </div>
          </CardContent>
        </Card>
      </div>
      
      {showAddForm && (
        <Card>
          <CardHeader>
            <CardTitle>Record New Payment</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-md-custom">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-md-custom">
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
                <FormInput
                  label="Payment Type"
                  variant="select"
                  value={formData.type}
                  onChange={(e) => setFormData({...formData, type: e.target.value})}
                  options={[
                    { value: 'membership', label: 'Membership Fee' },
                    { value: 'event', label: 'Event Registration' },
                    { value: 'equipment', label: 'Equipment Rental' },
                    { value: 'other', label: 'Other' }
                  ]}
                  required
                />
              </div>
              
              <FormInput
                label="Amount ($)"
                variant="number"
                step="0.01"
                min="0"
                value={formData.amount}
                onChange={(e) => setFormData({...formData, amount: e.target.value})}
                required
              />
              
              <FormInput
                label="Description (Optional)"
                variant="textarea"
                value={formData.description}
                onChange={(e) => setFormData({...formData, description: e.target.value})}
                placeholder="Additional payment details..."
              />
              
              <div className="flex flex-col sm:flex-row gap-md-custom">
                <Button type="submit" className="sm:w-auto">
                  Record Payment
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
          <CardTitle>Payment History ({payments.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <DataTable 
            data={payments} 
            columns={columns} 
            variant="filterable"
          />
        </CardContent>
      </Card>
    </div>
  );
};

export default PaymentManagement;