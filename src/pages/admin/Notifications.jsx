import React from 'react';
import { DashboardCard } from '../../components/dashboard/DashboardCard';
import { Input } from '../../components/ui/Input';
import { Select } from '../../components/ui/Select';
import { Button } from '../../components/ui/Button';
import { FaMobileAlt, FaEnvelope, FaBell } from 'react-icons/fa';

export const AdminNotifications = () => {
  return (
    <div className="space-y-6 max-w-4xl">
      <h2 className="text-2xl font-bold font-heading text-text-primary">Send Notification</h2>
      
      <div className="flex gap-4 mb-6">
        <button className="flex-1 py-4 flex flex-col items-center justify-center gap-2 border-2 border-primary rounded-xl bg-primary/5 text-primary font-bold transition-all">
          <FaBell size={24} />
          <span>Push Notification</span>
        </button>
        <button className="flex-1 py-4 flex flex-col items-center justify-center gap-2 border border-border hover:border-primary/50 rounded-xl bg-card text-text-secondary hover:text-primary transition-all">
          <FaEnvelope size={24} />
          <span>Email Broadcast</span>
        </button>
        <button className="flex-1 py-4 flex flex-col items-center justify-center gap-2 border border-border hover:border-primary/50 rounded-xl bg-card text-text-secondary hover:text-primary transition-all">
          <FaMobileAlt size={24} />
          <span>SMS Alert</span>
        </button>
      </div>

      <DashboardCard title="Compose Message">
        <form className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Select label="Target Audience *" options={[{value: 'all', label: 'All Students'}, {value: 'jee', label: 'All JEE Students'}, {value: 'parents', label: 'All Parents'}]} />
            <Select label="Batch (Optional)" options={[{value: 'j26a1', label: 'J26-A1'}, {value: 'j26a2', label: 'J26-A2'}]} />
          </div>
          
          <Input label="Notification Title *" placeholder="e.g. Tomorrow's class timing changed" />
          
          <div>
            <label className="block text-sm font-bold text-text-primary mb-2">Message Body *</label>
            <textarea 
              rows={4}
              className="w-full bg-secondary/5 border border-border rounded-xl px-4 py-3 outline-none focus:border-primary text-text-primary resize-none"
              placeholder="Type your message here..."
            ></textarea>
            <p className="text-xs text-text-secondary mt-2 text-right">0/160 characters</p>
          </div>

          <div className="flex justify-end pt-4 border-t border-border">
             <Button variant="primary" size="lg">Send Notification Now</Button>
          </div>
        </form>
      </DashboardCard>
    </div>
  );
};
