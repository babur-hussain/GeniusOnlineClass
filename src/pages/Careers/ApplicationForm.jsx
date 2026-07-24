import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { Container } from '../../components/ui/Container';
import { SectionHeading } from '../../components/ui/Section';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { FaCloudUploadAlt, FaCheckCircle } from 'react-icons/fa';

export const ApplicationForm = () => {
  const { register, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm();
  const [isSuccess, setIsSuccess] = useState(false);
  const [fileName, setFileName] = useState("");

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setFileName(e.target.files[0].name);
    }
  };

  const onSubmit = async (data) => {
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsSuccess(true);
    reset();
    setFileName("");
    setTimeout(() => setIsSuccess(false), 5000);
  };

  return (
    <section className="py-24 bg-card border-y border-border" id="apply">
      <Container>
        <div className="max-w-3xl mx-auto">
          <SectionHeading className="mb-10 text-center">Apply for this position</SectionHeading>
          
          <AnimatePresence mode="wait">
            {isSuccess ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="bg-background rounded-3xl p-12 text-center border border-success/30 shadow-large"
              >
                <div className="w-20 h-20 rounded-full bg-success/10 text-success flex items-center justify-center mx-auto mb-6">
                  <FaCheckCircle size={40} />
                </div>
                <h3 className="text-2xl font-bold font-heading text-text-primary mb-3">Application Submitted!</h3>
                <p className="text-text-secondary">Our HR team will review your profile and get back to you shortly.</p>
              </motion.div>
            ) : (
              <motion.div
                key="form"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="bg-background rounded-3xl p-8 md:p-12 border border-border shadow-soft"
              >
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Input label="First Name *" error={errors.firstName?.message} {...register("firstName", { required: "Required" })} />
                    <Input label="Last Name *" error={errors.lastName?.message} {...register("lastName", { required: "Required" })} />
                    <Input label="Email Address *" type="email" error={errors.email?.message} {...register("email", { required: "Required", pattern: /^\S+@\S+$/i })} />
                    <Input label="Mobile Number *" type="tel" error={errors.mobile?.message} {...register("mobile", { required: "Required" })} />
                    <Input label="LinkedIn Profile URL" type="url" {...register("linkedin")} />
                    <Input label="Portfolio / Website URL" type="url" {...register("portfolio")} />
                  </div>

                  {/* Resume Upload */}
                  <div className="mt-8">
                    <label className="block text-sm font-bold text-text-primary mb-2">Resume / CV *</label>
                    <div className="border-2 border-dashed border-border hover:border-primary/50 transition-colors rounded-xl p-8 text-center relative bg-secondary/5 cursor-pointer">
                      <input 
                        type="file" 
                        accept=".pdf,.doc,.docx"
                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                        onChange={handleFileChange}
                        {...register("resume", { required: !fileName ? "Resume is required" : false })}
                      />
                      <FaCloudUploadAlt className="text-4xl text-text-secondary mx-auto mb-3" />
                      <p className="text-text-primary font-bold mb-1">
                        {fileName ? fileName : "Click or drag file to upload"}
                      </p>
                      <p className="text-xs text-text-secondary">Supported formats: PDF, DOCX (Max 5MB)</p>
                    </div>
                    {errors.resume && <p className="text-danger text-xs font-semibold mt-2">{errors.resume.message}</p>}
                  </div>

                  <div className="pt-6">
                    <Button type="submit" variant="primary" size="lg" className="w-full" disabled={isSubmitting}>
                      {isSubmitting ? "Submitting Application..." : "Submit Application"}
                    </Button>
                  </div>
                </form>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </Container>
    </section>
  );
};
