import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { Link } from 'react-router-dom';
import { FaEnvelope } from 'react-icons/fa';

export const ForgotPassword = () => {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm();
  const [isSent, setIsSent] = useState(false);

  const onSubmit = async (data) => {
    await new Promise(resolve => setTimeout(resolve, 1000));
    console.log("Reset link sent to:", data.email);
    setIsSent(true);
  };

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      
      <div className="text-center mb-8">
        <Link to="/" className="text-3xl font-heading font-bold text-text-primary">Genius</Link>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md bg-card p-8 rounded-3xl border border-border shadow-large text-center"
      >
        {isSent ? (
          <div>
            <div className="w-16 h-16 bg-success/10 text-success rounded-full flex items-center justify-center mx-auto mb-6">
              <FaEnvelope size={24} />
            </div>
            <h2 className="text-2xl font-bold font-heading text-text-primary mb-4">Check your email</h2>
            <p className="text-text-secondary mb-8">
              We have sent a password reset link to your email address. Please check your inbox and spam folder.
            </p>
            <Button variant="outline" className="w-full" onClick={() => setIsSent(false)}>
              Try another email
            </Button>
          </div>
        ) : (
          <div>
            <h2 className="text-2xl font-bold font-heading text-text-primary mb-2">Forgot Password</h2>
            <p className="text-text-secondary text-sm mb-8">Enter your registered email address and we'll send you a link to reset your password.</p>
            
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 text-left">
              <Input 
                label="Email Address" 
                type="email" 
                error={errors.email?.message} 
                {...register("email", { required: "Email is required", pattern: /^\S+@\S+$/i })} 
              />
              
              <Button type="submit" variant="primary" className="w-full" disabled={isSubmitting}>
                {isSubmitting ? "Sending..." : "Send Reset Link"}
              </Button>
            </form>
          </div>
        )}

        <p className="mt-8 text-center text-sm text-text-secondary">
          Remember your password?{" "}
          <Link to="/login" className="font-semibold text-primary hover:underline">
            Back to login
          </Link>
        </p>
      </motion.div>
    </div>
  );
};
