import React from 'react';
import { DashboardCard } from '../../components/dashboard/DashboardCard';
import { Input } from '../../components/ui/Input';
import { Select } from '../../components/ui/Select';
import { Button } from '../../components/ui/Button';
import { UploadField } from '../../components/admin/UploadField';
import { useNavigate } from 'react-router-dom';

export const StudentForm = () => {
  const navigate = useNavigate();

  return (
    <div className="space-y-6 max-w-5xl">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold font-heading text-text-primary">Add New Student</h2>
        <div className="flex gap-3">
          <Button variant="outline" onClick={() => navigate(-1)}>Cancel</Button>
          <Button variant="primary">Save Student</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column - Main Details */}
        <div className="lg:col-span-2 space-y-6">
          <DashboardCard title="Personal Details">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Input label="First Name *" />
              <Input label="Last Name *" />
              <Input label="Email Address" type="email" />
              <Input label="Mobile Number *" type="tel" />
              <Input label="Date of Birth *" type="date" />
              <Select label="Gender *" options={[{value: 'M', label: 'Male'}, {value: 'F', label: 'Female'}]} />
            </div>
          </DashboardCard>

          <DashboardCard title="Academic Details">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Select label="Course *" options={[{value: 'jee', label: 'JEE'}, {value: 'neet', label: 'NEET'}]} />
              <Select label="Batch *" options={[{value: 'b1', label: 'J26-A1 (Morning)'}, {value: 'b2', label: 'J26-A2 (Evening)'}]} />
              <Input label="Previous School" />
              <Input label="Previous Board" />
            </div>
          </DashboardCard>

          <DashboardCard title="Guardian Details">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Input label="Father's Name *" />
              <Input label="Father's Occupation" />
              <Input label="Mother's Name *" />
              <Input label="Guardian Mobile *" type="tel" />
            </div>
          </DashboardCard>
        </div>

        {/* Right Column - Uploads & Settings */}
        <div className="lg:col-span-1 space-y-6">
          <DashboardCard title="Profile Photo">
            <UploadField accept="image/*" helperText="Square image, Max 2MB" />
          </DashboardCard>

          <DashboardCard title="Documents">
            <div className="space-y-4">
              <UploadField label="Aadhar Card" accept=".pdf,image/*" />
              <UploadField label="Previous Marksheet" accept=".pdf,image/*" />
            </div>
          </DashboardCard>

          <DashboardCard title="Account Status">
            <Select label="Status" options={[{value: 'active', label: 'Active'}, {value: 'inactive', label: 'Inactive'}, {value: 'pending', label: 'Pending Verification'}]} defaultValue="active" />
          </DashboardCard>
        </div>

      </div>
    </div>
  );
};
