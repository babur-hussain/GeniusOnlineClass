import React from 'react';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { Input } from '../../components/ui/Input';
import { Checkbox } from '../../components/ui/Checkbox';
import { Button } from '../../components/ui/Button';
import { FaGoogle, FaMobileAlt } from 'react-icons/fa';
import { Link } from 'react-router-dom'; // Using react-router-dom for navigation placeholders

export const Login = () => {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm();

  const onSubmit = async (data) => {
    await new Promise(resolve => setTimeout(resolve, 1500));
    console.log("Login Data:", data);
  };

  return (
    <div className="min-h-screen bg-background flex">
      {/* Left Split - Illustration */}
      <div className="hidden lg:flex w-1/2 bg-secondary flex-col justify-between p-12 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary -z-10"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/20 blur-[100px] rounded-full -z-10"></div>
        
        <div className="relative z-10">
          <Link to="/" className="text-3xl font-heading font-bold text-white flex items-center gap-2">
            <div className="w-10 h-10 bg-primary rounded-xl"></div>
            Genius
          </Link>
        </div>

        <div className="relative z-10 mt-auto">
          <h1 className="text-4xl lg:text-5xl font-heading font-bold text-white mb-6 leading-tight">
            Welcome back to your <br /> learning journey.
          </h1>
          <p className="text-lg text-white/80 max-w-md">
            Log in to access your dashboard, study materials, live classes, and performance reports.
          </p>
        </div>
      </div>

      {/* Right Split - Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 sm:p-12 md:p-16">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md bg-card p-8 sm:p-10 rounded-3xl border border-border shadow-large"
        >
          <div className="lg:hidden mb-8 text-center">
             <Link to="/" className="text-3xl font-heading font-bold text-text-primary">Genius</Link>
          </div>

          <h2 className="text-2xl font-bold font-heading text-text-primary mb-2">Sign In</h2>
          <p className="text-text-secondary text-sm mb-8">Please enter your credentials to proceed.</p>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <Input 
              label="Email Address or Enrollment ID" 
              error={errors.email?.message} 
              {...register("email", { required: "Email or ID is required" })} 
            />
            
            <div className="space-y-1">
              <Input 
                label="Password" 
                type="password" 
                error={errors.password?.message} 
                {...register("password", { required: "Password is required" })} 
              />
              <div className="flex justify-between items-center px-1">
                <Checkbox label="Remember me" {...register("remember")} />
                <Link to="/forgot-password" className="text-xs font-semibold text-primary hover:underline">
                  Forgot Password?
                </Link>
              </div>
            </div>

            <Button type="submit" variant="primary" className="w-full" disabled={isSubmitting}>
              {isSubmitting ? "Signing in..." : "Sign In"}
            </Button>
          </form>

          <div className="mt-8">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-border"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-card text-text-secondary">Or continue with</span>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-4">
              <Button variant="outline" className="flex justify-center items-center gap-2">
                <FaGoogle className="text-red-500" /> Google
              </Button>
              <Button variant="outline" className="flex justify-center items-center gap-2">
                <FaMobileAlt className="text-text-secondary" /> OTP
              </Button>
            </div>
          </div>

          <p className="mt-8 text-center text-sm text-text-secondary">
            Don't have an account?{" "}
            <Link to="/register" className="font-semibold text-primary hover:underline">
              Create an account
            </Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
};
