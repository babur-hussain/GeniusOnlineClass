import React from 'react';
import { DashboardCard } from '../../components/dashboard/DashboardCard';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { UploadField } from '../../components/admin/UploadField';

export const AdminSettings = () => {
  return (
    <div className="space-y-6 max-w-4xl">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold font-heading text-text-primary">System Settings</h2>
        <Button variant="primary">Save Configuration</Button>
      </div>

      <DashboardCard title="Institute Profile">
        <form className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Input label="Institute Name" defaultValue="Genius Online Classes" />
            <Input label="Tagline" defaultValue="Transforming Dreams Into Success" />
            <Input label="Contact Email" type="email" defaultValue="info@geniusclasses.com" />
            <Input label="Contact Phone" type="tel" defaultValue="+91 9876543210" />
          </div>
          <Input label="Address" defaultValue="Genius Headquarters, 123 Education Hub, Sector 45, New Delhi - 110045" />
        </form>
      </DashboardCard>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <DashboardCard title="Branding">
          <div className="space-y-6">
            <UploadField label="Institute Logo" accept="image/png, image/jpeg" />
            <UploadField label="Favicon" accept="image/x-icon, image/png" />
          </div>
        </DashboardCard>

        <DashboardCard title="Social Links & SEO">
          <div className="space-y-4">
            <Input label="Facebook URL" defaultValue="https://facebook.com/genius" />
            <Input label="Instagram URL" defaultValue="https://instagram.com/genius" />
            <Input label="YouTube URL" defaultValue="https://youtube.com/genius" />
            <div className="pt-4 border-t border-border mt-4">
               <Input label="Google Analytics ID" placeholder="G-XXXXXXXXXX" />
            </div>
          </div>
        </DashboardCard>
      </div>
    </div>
  );
};
