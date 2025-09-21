import React, { useState } from 'react';
import { Card, CardHeader, CardContent, CardTitle } from '../ui/Card';
import Button from '../ui/Button';
import FormInput from '../ui/FormInput';
import { MessageCircleIcon, MegaphoneIcon, UsersIcon, SendIcon } from 'lucide-react';
import { mockMessages, mockMembers } from '../../data/mockData';
import { format } from 'date-fns';

const MessageHub = () => {
  const [messages, setMessages] = useState(mockMessages);
  const [newMessage, setNewMessage] = useState('');
  const [messageType, setMessageType] = useState('discussion');
  const [activeTab, setActiveTab] = useState('all');
  
  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!newMessage.trim()) return;
    
    const message = {
      messageId: Date.now().toString(),
      clubId: '1',
      senderId: 'current-user',
      content: newMessage,
      timestamp: new Date().toISOString(),
      type: messageType
    };
    
    setMessages([message, ...messages]);
    setNewMessage('');
  };
  
  const filteredMessages = messages.filter(message => {
    if (activeTab === 'all') return true;
    return message.type === activeTab;
  });
  
  const getSenderName = (senderId) => {
    if (senderId === 'admin') return 'Club Admin';
    if (senderId === 'current-user') return 'You';
    const member = mockMembers.find(m => m.memberId === senderId);
    return member ? `${member.firstName} ${member.lastName}` : 'Unknown Member';
  };
  
  const getMessageIcon = (type) => {
    return type === 'announcement' ? MegaphoneIcon : MessageCircleIcon;
  };
  
  return (
    <div className="space-y-lg-custom">
      <div>
        <h1 className="display">Communication Hub</h1>
        <p className="body text-muted">Club announcements and member discussions</p>
      </div>
      
      {/* Message Composition */}
      <Card>
        <CardHeader>
          <CardTitle>Post Message</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSendMessage} className="space-y-md-custom">
            <FormInput
              label="Message Type"
              variant="select"
              value={messageType}
              onChange={(e) => setMessageType(e.target.value)}
              options={[
                { value: 'discussion', label: 'Discussion' },
                { value: 'announcement', label: 'Announcement' }
              ]}
            />
            
            <FormInput
              label="Message"
              variant="textarea"
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              placeholder={messageType === 'announcement' ? 
                'Share important club news or updates...' : 
                'Start a discussion with club members...'
              }
              required
            />
            
            <Button type="submit" className="flex items-center space-x-2">
              <SendIcon className="w-4 h-4" />
              <span>Send Message</span>
            </Button>
          </form>
        </CardContent>
      </Card>
      
      {/* Message Filters */}
      <div className="flex flex-wrap gap-2">
        <Button
          variant={activeTab === 'all' ? 'primary' : 'secondary'}
          size="sm"
          onClick={() => setActiveTab('all')}
          className="flex items-center space-x-1"
        >
          <UsersIcon className="w-4 h-4" />
          <span>All Messages</span>
        </Button>
        <Button
          variant={activeTab === 'announcement' ? 'primary' : 'secondary'}
          size="sm"
          onClick={() => setActiveTab('announcement')}
          className="flex items-center space-x-1"
        >
          <MegaphoneIcon className="w-4 h-4" />
          <span>Announcements</span>
        </Button>
        <Button
          variant={activeTab === 'discussion' ? 'primary' : 'secondary'}
          size="sm"
          onClick={() => setActiveTab('discussion')}
          className="flex items-center space-x-1"
        >
          <MessageCircleIcon className="w-4 h-4" />
          <span>Discussions</span>
        </Button>
      </div>
      
      {/* Messages Feed */}
      <div className="space-y-md-custom">
        {filteredMessages.map((message) => {
          const MessageIcon = getMessageIcon(message.type);
          return (
            <Card key={message.messageId}>
              <CardContent className="p-md-custom">
                <div className="flex items-start space-x-3">
                  <div className={`p-2 rounded-lg flex-shrink-0 ${
                    message.type === 'announcement' ? 'bg-orange-100' : 'bg-blue-100'
                  }`}>
                    <MessageIcon className={`w-5 h-5 ${
                      message.type === 'announcement' ? 'text-orange-600' : 'text-blue-600'
                    }`} />
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-2">
                        <span className="font-medium text-sm">{getSenderName(message.senderId)}</span>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          message.type === 'announcement' ? 
                            'bg-orange-100 text-orange-800' : 
                            'bg-blue-100 text-blue-800'
                        }`}>
                          {message.type}
                        </span>
                      </div>
                      <span className="text-sm text-muted">
                        {format(new Date(message.timestamp), 'MMM dd, HH:mm')}
                      </span>
                    </div>
                    
                    <p className="body">{message.content}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
        
        {filteredMessages.length === 0 && (
          <Card>
            <CardContent className="text-center py-lg-custom">
              <MessageCircleIcon className="w-12 h-12 text-muted mx-auto mb-4" />
              <p className="body text-muted">No messages found for this filter.</p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};

export default MessageHub;