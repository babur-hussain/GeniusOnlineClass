import React from 'react';
import { DashboardCard } from '../../components/dashboard/DashboardCard';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';

export const Settings = () => {
  return (
    <div className="space-y-6 max-w-4xl">
      <h2 className="text-2xl font-bold font-heading text-text-primary">Account Settings</h2>

      <DashboardCard title="Change Password">
        <form className="space-y-6 max-w-md">
          <Input label="Current Password" type="password" />
          <Input label="New Password" type="password" />
          <Input label="Confirm New Password" type="password" />
          <Button variant="primary">Update Password</Button>
        </form>
      </DashboardCard>

      <DashboardCard title="Notification Preferences">
        <div className="space-y-4">
          {[
            { title: "Email Notifications", desc: "Receive daily summary and announcements via email." },
            { title: "SMS Alerts", desc: "Get SMS for attendance and result declarations." },
            { title: "WhatsApp Updates", desc: "Receive study material links and schedule changes on WhatsApp." }
          ].map((item, i) => (
            <div key={i} className="flex items-center justify-between py-3 border-b border-border last:border-0">
              <div>
                <h4 className="font-bold text-text-primary text-sm">{item.title}</h4>
                <p className="text-xs text-text-secondary">{item.desc}</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" className="sr-only peer" defaultChecked />
                <div className="w-11 h-6 bg-border peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
              </label>
            </div>
          ))}
        </div>
      </DashboardCard>

      <DashboardCard title="Appearance">
        <div className="flex items-center justify-between py-3">
          <div>
            <h4 className="font-bold text-text-primary text-sm">Dark Mode</h4>
            <p className="text-xs text-text-secondary">Toggle dark mode theme for the portal.</p>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input type="checkbox" className="sr-only peer" />
            <div className="w-11 h-6 bg-border peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
          </label>
        </div>
      </DashboardCard>

    </div>
  );
};
