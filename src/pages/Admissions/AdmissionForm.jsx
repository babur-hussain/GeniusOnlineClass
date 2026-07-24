import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { Container } from '../../components/ui/Container';
import { SectionHeading } from '../../components/ui/Section';
import { Input } from '../../components/ui/Input';
import { Select } from '../../components/ui/Select';
import { Textarea } from '../../components/ui/Textarea';
import { Checkbox } from '../../components/ui/Checkbox';
import { Button } from '../../components/ui/Button';
import { FaCheckCircle } from 'react-icons/fa';

export const AdmissionForm = () => {
  const { register, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm();
  const [isSuccess, setIsSuccess] = useState(false);

  const onSubmit = async (data) => {
    // Simulate API Call
    await new Promise(resolve => setTimeout(resolve, 2000));
    console.log("Form Data Submitted:", data);
    setIsSuccess(true);
    reset();
    setTimeout(() => setIsSuccess(false), 5000);
  };

  return (
    <section className="py-24 bg-card border-y border-border" id="apply">
      <Container>
        <div className="text-center mb-16">
          <SectionHeading>Online Admission Form</SectionHeading>
        </div>

        <div className="max-w-4xl mx-auto">
          <AnimatePresence mode="wait">
            {isSuccess ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="bg-background rounded-3xl p-12 text-center border border-success/30 shadow-large"
              >
                <div className="w-24 h-24 rounded-full bg-success/10 text-success flex items-center justify-center mx-auto mb-6">
                  <FaCheckCircle size={48} />
                </div>
                <h3 className="text-3xl font-bold font-heading text-text-primary mb-4">Application Submitted Successfully!</h3>
                <p className="text-text-secondary text-lg mb-8 max-w-md mx-auto">
                  Thank you for applying to Genius Online Classes. Our admissions counselor will contact you within 24 hours.
                </p>
                <Button variant="outline" onClick={() => setIsSuccess(false)}>Submit Another Application</Button>
              </motion.div>
            ) : (
              <motion.div
                key="form"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -30 }}
                className="bg-background rounded-3xl p-8 md:p-12 border border-border shadow-large"
              >
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
                  
                  {/* Student Details */}
                  <div>
                    <h3 className="text-xl font-bold font-heading text-text-primary mb-6 border-b border-border pb-2">Student Details</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <Input label="Student Name *" error={errors.studentName?.message} {...register("studentName", { required: "Student Name is required" })} />
                      <Select label="Gender *" error={errors.gender?.message} options={[{value: 'male', label: 'Male'}, {value: 'female', label: 'Female'}, {value: 'other', label: 'Other'}]} {...register("gender", { required: "Gender is required" })} />
                      <Input label="Date of Birth *" type="date" error={errors.dob?.message} {...register("dob", { required: "Date of Birth is required" })} />
                      <Input label="Previous School Name" {...register("schoolName")} />
                    </div>
                  </div>

                  {/* Contact Details */}
                  <div>
                    <h3 className="text-xl font-bold font-heading text-text-primary mb-6 border-b border-border pb-2">Contact Details</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <Input label="Father's Name *" error={errors.fatherName?.message} {...register("fatherName", { required: "Father's Name is required" })} />
                      <Input label="Mother's Name *" error={errors.motherName?.message} {...register("motherName", { required: "Mother's Name is required" })} />
                      <Input label="Mobile Number *" type="tel" error={errors.mobile?.message} {...register("mobile", { required: "Mobile number is required", pattern: { value: /^[0-9]{10}$/, message: "Invalid 10-digit number" } })} />
                      <Input label="Email Address *" type="email" error={errors.email?.message} {...register("email", { required: "Email is required", pattern: { value: /^\S+@\S+$/i, message: "Invalid email" } })} />
                      <div className="md:col-span-2">
                        <Input label="Full Address *" error={errors.address?.message} {...register("address", { required: "Address is required" })} />
                      </div>
                    </div>
                  </div>

                  {/* Course Details */}
                  <div>
                    <h3 className="text-xl font-bold font-heading text-text-primary mb-6 border-b border-border pb-2">Course Preferences</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <Select label="Applying for Class *" error={errors.class?.message} options={[{value: '10', label: 'Class 10'}, {value: '11', label: 'Class 11'}, {value: '12', label: 'Class 12'}]} {...register("class", { required: "Please select a class" })} />
                      <Select label="Select Course *" error={errors.course?.message} options={[{value: 'foundation', label: 'Foundation'}, {value: 'jee', label: 'JEE (Main + Adv)'}, {value: 'neet', label: 'NEET UG'}]} {...register("course", { required: "Please select a course" })} />
                      <div className="md:col-span-2">
                        <Textarea label="Any Message or Query" {...register("message")} />
                      </div>
                    </div>
                  </div>

                  <div className="pt-4">
                    <Checkbox label="I agree to the Terms & Conditions and Privacy Policy of the institute. *" error={errors.terms?.message} {...register("terms", { required: "You must accept the terms" })} />
                  </div>

                  <div className="pt-6">
                    <Button type="submit" variant="primary" size="lg" className="w-full md:w-auto min-w-[200px]" disabled={isSubmitting}>
                      {isSubmitting ? "Submitting..." : "Submit Application"}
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
