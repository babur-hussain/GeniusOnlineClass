import React from 'react';
import { DashboardCard } from '../../components/dashboard/DashboardCard';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';

export const Profile = () => {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold font-heading text-text-primary">My Profile</h2>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Profile Info Sidebar */}
        <div className="lg:col-span-1 space-y-6">
          <DashboardCard title="Student Identity" className="text-center items-center py-6">
            <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-background shadow-md mx-auto mb-4 bg-secondary">
              <img src="https://ui-avatars.com/api/?name=Aarav+Sharma&background=2563EB&color=fff&size=128" alt="Profile" className="w-full h-full object-cover"/>
            </div>
            <h3 className="text-xl font-bold text-text-primary mb-1">Aarav Sharma</h3>
            <p className="text-sm text-text-secondary mb-4">Enrollment ID: GEN-2026-0421</p>
            <span className="bg-success/10 text-success text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
              Active Student
            </span>
          </DashboardCard>

          <DashboardCard title="Course Details">
            <div className="space-y-4 text-sm">
              <div className="flex justify-between border-b border-border pb-2">
                <span className="text-text-secondary">Class</span>
                <span className="font-semibold text-text-primary">11th Standard</span>
              </div>
              <div className="flex justify-between border-b border-border pb-2">
                <span className="text-text-secondary">Batch</span>
                <span className="font-semibold text-text-primary">JEE Main + Adv (Weekend)</span>
              </div>
              <div className="flex justify-between border-b border-border pb-2">
                <span className="text-text-secondary">Center</span>
                <span className="font-semibold text-text-primary">New Delhi (HQ)</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-secondary">Joining Date</span>
                <span className="font-semibold text-text-primary">April 15, 2025</span>
              </div>
            </div>
          </DashboardCard>
        </div>

        {/* Edit Form */}
        <div className="lg:col-span-2">
          <DashboardCard title="Personal Information" actionLabel="Save Changes">
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Input label="First Name" defaultValue="Aarav" />
                <Input label="Last Name" defaultValue="Sharma" />
                <Input label="Date of Birth" type="date" defaultValue="2008-05-14" />
                <Input label="Gender" defaultValue="Male" />
                <Input label="Email Address" type="email" defaultValue="aarav.s@example.com" />
                <Input label="Mobile Number" type="tel" defaultValue="+91 9876543210" />
              </div>

              <h4 className="font-bold text-lg border-b border-border pb-2 mt-8 mb-4">Guardian Information</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Input label="Father's Name" defaultValue="Rajesh Sharma" />
                <Input label="Father's Occupation" defaultValue="Engineer" />
                <Input label="Mother's Name" defaultValue="Priya Sharma" />
                <Input label="Guardian Mobile" type="tel" defaultValue="+91 9988776655" />
              </div>

              <h4 className="font-bold text-lg border-b border-border pb-2 mt-8 mb-4">Address Information</h4>
              <div className="grid grid-cols-1 gap-6">
                <Input label="Permanent Address" defaultValue="Flat 4B, Sunrise Apartments, Sector 12" />
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <Input label="City" defaultValue="New Delhi" />
                  <Input label="State" defaultValue="Delhi" />
                  <Input label="Pincode" defaultValue="110001" />
                </div>
              </div>
              
              <div className="pt-4 flex justify-end">
                <Button variant="primary">Update Profile</Button>
              </div>
            </form>
          </DashboardCard>
        </div>

      </div>
    </div>
  );
};
