import React from 'react';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { Input } from '../../components/ui/Input';
import { Select } from '../../components/ui/Select';
import { Checkbox } from '../../components/ui/Checkbox';
import { Button } from '../../components/ui/Button';
import { Link } from 'react-router-dom';

export const Register = () => {
  const { register, handleSubmit, watch, formState: { errors, isSubmitting } } = useForm();
  const password = watch("password");

  const onSubmit = async (data) => {
    await new Promise(resolve => setTimeout(resolve, 1500));
    console.log("Registration Data:", data);
  };

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      
      {/* Background blobs */}
      <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-primary/10 blur-[100px] rounded-full -z-10"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-96 h-96 bg-accent/10 blur-[100px] rounded-full -z-10"></div>

      <div className="text-center mb-8">
        <Link to="/" className="text-4xl font-heading font-bold text-text-primary inline-flex items-center gap-2 mb-2">
          <div className="w-10 h-10 bg-primary rounded-xl"></div>
          Genius
        </Link>
        <p className="text-text-secondary text-lg">Create a new student account</p>
      </div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-2xl bg-card p-8 sm:p-12 rounded-3xl border border-border shadow-large"
      >
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Input label="Student Name *" error={errors.name?.message} {...register("name", { required: "Name is required" })} />
            <Input label="Mobile Number *" type="tel" error={errors.mobile?.message} {...register("mobile", { required: "Required", pattern: /^[0-9]{10}$/ })} />
            <Input label="Father's Name *" error={errors.fatherName?.message} {...register("fatherName", { required: "Required" })} />
            <Input label="Mother's Name *" error={errors.motherName?.message} {...register("motherName", { required: "Required" })} />
            <div className="md:col-span-2">
              <Input label="Email Address *" type="email" error={errors.email?.message} {...register("email", { required: "Required", pattern: /^\S+@\S+$/i })} />
            </div>
            
            <Select label="Applying for Class *" error={errors.class?.message} options={[{value: '8', label: 'Class 8'}, {value: '9', label: 'Class 9'}, {value: '10', label: 'Class 10'}, {value: '11', label: 'Class 11'}, {value: '12', label: 'Class 12'}]} {...register("class", { required: "Required" })} />
            <Select label="Course Target *" error={errors.course?.message} options={[{value: 'foundation', label: 'Foundation'}, {value: 'jee', label: 'JEE Main & Adv'}, {value: 'neet', label: 'NEET UG'}]} {...register("course", { required: "Required" })} />
            
            <Input label="Password *" type="password" error={errors.password?.message} {...register("password", { required: "Required", minLength: { value: 8, message: "Min 8 chars" } })} />
            <Input label="Confirm Password *" type="password" error={errors.confirmPassword?.message} {...register("confirmPassword", { required: "Required", validate: value => value === password || "Passwords do not match" })} />
          </div>

          <div className="pt-4 border-t border-border">
            <Checkbox label="I agree to the Terms of Service and Privacy Policy. *" error={errors.terms?.message} {...register("terms", { required: "You must accept the terms" })} />
          </div>

          <Button type="submit" variant="primary" className="w-full h-14 text-lg" disabled={isSubmitting}>
            {isSubmitting ? "Creating Account..." : "Create Account"}
          </Button>

        </form>

        <p className="mt-8 text-center text-sm text-text-secondary">
          Already have an account?{" "}
          <Link to="/login" className="font-semibold text-primary hover:underline">
            Sign in
          </Link>
        </p>
      </motion.div>
    </div>
  );
};
