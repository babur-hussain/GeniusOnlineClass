import React from 'react';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { Link, useNavigate } from 'react-router-dom';

export const ResetPassword = () => {
  const { register, handleSubmit, watch, formState: { errors, isSubmitting } } = useForm();
  const password = watch("password");
  const navigate = useNavigate();

  const onSubmit = async (data) => {
    await new Promise(resolve => setTimeout(resolve, 1000));
    console.log("Password Reset successful");
    navigate('/login'); // Redirect to login placeholder
  };

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-8">
        <Link to="/" className="text-3xl font-heading font-bold text-text-primary">Genius</Link>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md bg-card p-8 rounded-3xl border border-border shadow-large"
      >
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold font-heading text-text-primary mb-2">Reset Password</h2>
          <p className="text-text-secondary text-sm">Please create a strong new password for your account.</p>
        </div>
        
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <Input 
            label="New Password" 
            type="password" 
            error={errors.password?.message} 
            {...register("password", { required: "Required", minLength: { value: 8, message: "Min 8 chars" } })} 
          />
          <Input 
            label="Confirm New Password" 
            type="password" 
            error={errors.confirmPassword?.message} 
            {...register("confirmPassword", { required: "Required", validate: value => value === password || "Passwords do not match" })} 
          />
          
          <Button type="submit" variant="primary" className="w-full" disabled={isSubmitting}>
            {isSubmitting ? "Updating..." : "Reset Password"}
          </Button>
        </form>
      </motion.div>
    </div>
  );
};
