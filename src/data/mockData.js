// Mock data for demonstration
export const mockClub = {
  clubId: '1',
  name: 'Riverside Tennis Club',
  createdAt: '2024-01-01',
  updatedAt: '2024-01-15'
};

export const mockMembers = [
  {
    memberId: '1',
    clubId: '1',
    userId: 'u1',
    firstName: 'John',
    lastName: 'Doe',
    email: 'john.doe@email.com',
    phone: '+1-555-0123',
    joinDate: '2024-01-15',
    membershipStatus: 'active',
    createdAt: '2024-01-15',
    updatedAt: '2024-01-15'
  },
  {
    memberId: '2',
    clubId: '1',
    userId: 'u2',
    firstName: 'Sarah',
    lastName: 'Wilson',
    email: 'sarah.wilson@email.com',
    phone: '+1-555-0124',
    joinDate: '2024-02-01',
    membershipStatus: 'active',
    createdAt: '2024-02-01',
    updatedAt: '2024-02-01'
  },
  {
    memberId: '3',
    clubId: '1',
    userId: 'u3',
    firstName: 'Mike',
    lastName: 'Johnson',
    email: 'mike.johnson@email.com',
    phone: '+1-555-0125',
    joinDate: '2024-01-20',
    membershipStatus: 'pending',
    createdAt: '2024-01-20',
    updatedAt: '2024-01-20'
  }
];

export const mockEvents = [
  {
    eventId: '1',
    clubId: '1',
    title: 'Weekly Tennis Practice',
    description: 'Regular practice session for all skill levels',
    startTime: '2024-01-25T18:00:00',
    endTime: '2024-01-25T20:00:00',
    location: 'Court 1 & 2',
    rsvpDeadline: '2024-01-24T12:00:00',
    createdAt: '2024-01-20',
    updatedAt: '2024-01-20'
  },
  {
    eventId: '2',
    clubId: '1',
    title: 'Club Championship',
    description: 'Annual club tournament - singles and doubles',
    startTime: '2024-02-10T09:00:00',
    endTime: '2024-02-10T18:00:00',
    location: 'All Courts',
    rsvpDeadline: '2024-02-05T23:59:59',
    createdAt: '2024-01-15',
    updatedAt: '2024-01-15'
  },
  {
    eventId: '3',
    clubId: '1',
    title: 'Social BBQ Night',
    description: 'End of season celebration with food and drinks',
    startTime: '2024-03-15T18:30:00',
    endTime: '2024-03-15T22:00:00',
    location: 'Clubhouse Patio',
    rsvpDeadline: '2024-03-12T18:00:00',
    createdAt: '2024-02-28',
    updatedAt: '2024-02-28'
  }
];

export const mockFacilities = [
  {
    facilityId: '1',
    clubId: '1',
    name: 'Court 1',
    description: 'Main tennis court with professional surface',
    capacity: 4,
    createdAt: '2024-01-01',
    updatedAt: '2024-01-01'
  },
  {
    facilityId: '2',
    clubId: '1',
    name: 'Court 2',
    description: 'Secondary tennis court',
    capacity: 4,
    createdAt: '2024-01-01',
    updatedAt: '2024-01-01'
  },
  {
    facilityId: '3',
    clubId: '1',
    name: 'Clubhouse',
    description: 'Meeting room and social area',
    capacity: 30,
    createdAt: '2024-01-01',
    updatedAt: '2024-01-01'
  }
];

export const mockBookings = [
  {
    bookingId: '1',
    facilityId: '1',
    memberId: '1',
    startTime: '2024-01-24T10:00:00',
    endTime: '2024-01-24T12:00:00',
    purpose: 'Singles practice',
    createdAt: '2024-01-22',
    updatedAt: '2024-01-22'
  },
  {
    bookingId: '2',
    facilityId: '2',
    memberId: '2',
    startTime: '2024-01-24T14:00:00',
    endTime: '2024-01-24T16:00:00',
    purpose: 'Doubles match',
    createdAt: '2024-01-23',
    updatedAt: '2024-01-23'
  }
];

export const mockMessages = [
  {
    messageId: '1',
    clubId: '1',
    senderId: 'admin',
    content: 'Welcome to the new ClubConnect platform! Please update your profile information.',
    timestamp: '2024-01-20T10:00:00',
    type: 'announcement'
  },
  {
    messageId: '2',
    clubId: '1',
    senderId: '1',
    content: 'Looking for a doubles partner for this weekend. Anyone interested?',
    timestamp: '2024-01-22T15:30:00',
    type: 'discussion'
  },
  {
    messageId: '3',
    clubId: '1',
    senderId: 'admin',
    content: 'Court maintenance scheduled for next Tuesday. Courts 1-2 will be unavailable.',
    timestamp: '2024-01-23T09:00:00',
    type: 'announcement'
  }
];

export const mockPayments = [
  {
    paymentId: '1',
    memberId: '1',
    amount: 150.00,
    status: 'completed',
    paymentDate: '2024-01-15',
    type: 'membership'
  },
  {
    paymentId: '2',
    memberId: '2',
    amount: 25.00,
    status: 'completed',
    paymentDate: '2024-02-01',
    type: 'event'
  },
  {
    paymentId: '3',
    memberId: '3',
    amount: 150.00,
    status: 'pending',
    paymentDate: '2024-01-20',
    type: 'membership'
  }
];