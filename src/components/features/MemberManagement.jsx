import React, { useState } from 'react';
import { Card, CardHeader, CardContent, CardTitle } from '../ui/Card';
import DataTable from '../ui/DataTable';
import Button from '../ui/Button';
import FormInput from '../ui/FormInput';
import { PlusIcon, EditIcon, TrashIcon } from 'lucide-react';
import { mockMembers } from '../../data/mockData';

const MemberManagement = () => {
  const [members, setMembers] = useState(mockMembers);
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingMember, setEditingMember] = useState(null);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    membershipStatus: ''
  });
  
  const columns = [
    {
      key: 'firstName',
      header: 'First Name',
    },
    {
      key: 'lastName',
      header: 'Last Name',
    },
    {
      key: 'email',
      header: 'Email',
    },
    {
      key: 'phone',
      header: 'Phone',
    },
    {
      key: 'joinDate',
      header: 'Join Date',
      render: (value) => new Date(value).toLocaleDateString()
    },
    {
      key: 'membershipStatus',
      header: 'Status',
      render: (value) => (
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
          value === 'active' ? 'bg-green-100 text-green-800' : 
          value === 'pending' ? 'bg-yellow-100 text-yellow-800' :
          'bg-red-100 text-red-800'
        }`}>
          {value}
        </span>
      )
    },
    {
      key: 'actions',
      header: 'Actions',
      render: (_, member) => (
        <div className="flex space-x-2">
          <button
            onClick={() => handleEdit(member)}
            className="p-1 text-blue-600 hover:bg-blue-100 rounded"
          >
            <EditIcon className="w-4 h-4" />
          </button>
          <button
            onClick={() => handleDelete(member.memberId)}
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
    
    if (editingMember) {
      setMembers(members.map(member => 
        member.memberId === editingMember.memberId 
          ? { ...member, ...formData, updatedAt: new Date().toISOString() }
          : member
      ));
      setEditingMember(null);
    } else {
      const newMember = {
        memberId: Date.now().toString(),
        clubId: '1',
        userId: `u${Date.now()}`,
        ...formData,
        joinDate: new Date().toISOString(),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      setMembers([...members, newMember]);
    }
    
    setFormData({
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      membershipStatus: ''
    });
    setShowAddForm(false);
  };
  
  const handleEdit = (member) => {
    setEditingMember(member);
    setFormData({
      firstName: member.firstName,
      lastName: member.lastName,
      email: member.email,
      phone: member.phone,
      membershipStatus: member.membershipStatus
    });
    setShowAddForm(true);
  };
  
  const handleDelete = (memberId) => {
    setMembers(members.filter(member => member.memberId !== memberId));
  };
  
  const handleCancel = () => {
    setShowAddForm(false);
    setEditingMember(null);
    setFormData({
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      membershipStatus: ''
    });
  };
  
  return (
    <div className="space-y-lg-custom">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="display">Member Management</h1>
          <p className="body text-muted">Manage club memberships and member information</p>
        </div>
        <Button 
          onClick={() => setShowAddForm(true)}
          className="flex items-center space-x-2"
        >
          <PlusIcon className="w-4 h-4" />
          <span>Add Member</span>
        </Button>
      </div>
      
      {showAddForm && (
        <Card>
          <CardHeader>
            <CardTitle>{editingMember ? 'Edit Member' : 'Add New Member'}</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-md-custom">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-md-custom">
                <FormInput
                  label="First Name"
                  value={formData.firstName}
                  onChange={(e) => setFormData({...formData, firstName: e.target.value})}
                  required
                />
                <FormInput
                  label="Last Name"
                  value={formData.lastName}
                  onChange={(e) => setFormData({...formData, lastName: e.target.value})}
                  required
                />
                <FormInput
                  label="Email"
                  variant="email"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  required
                />
                <FormInput
                  label="Phone"
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  required
                />
                <FormInput
                  label="Membership Status"
                  variant="select"
                  value={formData.membershipStatus}
                  onChange={(e) => setFormData({...formData, membershipStatus: e.target.value})}
                  options={[
                    { value: 'active', label: 'Active' },
                    { value: 'pending', label: 'Pending' },
                    { value: 'inactive', label: 'Inactive' }
                  ]}
                  required
                />
              </div>
              <div className="flex flex-col sm:flex-row gap-md-custom">
                <Button type="submit" className="sm:w-auto">
                  {editingMember ? 'Update Member' : 'Add Member'}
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
          <CardTitle>Members ({members.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <DataTable 
            data={members} 
            columns={columns} 
            variant="filterable"
          />
        </CardContent>
      </Card>
    </div>
  );
};

export default MemberManagement;