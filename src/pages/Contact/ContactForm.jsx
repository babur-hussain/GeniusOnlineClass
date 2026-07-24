import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { Container } from '../../components/ui/Container';
import { SectionHeading, Subtitle } from '../../components/ui/Section';
import { Input } from '../../components/ui/Input';
import { Select } from '../../components/ui/Select';
import { Textarea } from '../../components/ui/Textarea';
import { Checkbox } from '../../components/ui/Checkbox';
import { Button } from '../../components/ui/Button';
import { FaCheckCircle, FaPaperPlane } from 'react-icons/fa';

export const ContactForm = () => {
  const { register, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm();
  const [isSuccess, setIsSuccess] = useState(false);

  const onSubmit = async (data) => {
    await new Promise(resolve => setTimeout(resolve, 1500));
    console.log("Contact Data:", data);
    setIsSuccess(true);
    reset();
    setTimeout(() => setIsSuccess(false), 5000);
  };

  return (
    <section className="py-24 bg-card border-y border-border">
      <Container>
        <div className="flex flex-col lg:flex-row gap-16">
          
          <div className="w-full lg:w-5/12">
            <SectionHeading className="mb-4 text-left">Send us a message</SectionHeading>
            <Subtitle className="mb-8">
              Fill out the form and our team will get back to you within 24 hours. We are always ready to answer your questions.
            </Subtitle>
            
            <div className="hidden lg:block">
              <img 
                src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&q=80" 
                alt="Contact Us" 
                className="w-full h-64 object-cover rounded-3xl border border-border shadow-soft"
              />
            </div>
          </div>

          <div className="w-full lg:w-7/12">
            <AnimatePresence mode="wait">
              {isSuccess ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="bg-background rounded-3xl p-10 border border-success/30 shadow-large text-center h-full flex flex-col items-center justify-center min-h-[400px]"
                >
                  <div className="w-20 h-20 rounded-full bg-success/10 text-success flex items-center justify-center mb-6">
                    <FaCheckCircle size={40} />
                  </div>
                  <h3 className="text-2xl font-bold font-heading text-text-primary mb-3">Message Sent!</h3>
                  <p className="text-text-secondary mb-8 max-w-sm">
                    Thank you for reaching out. We have received your message and will respond shortly.
                  </p>
                  <Button variant="outline" onClick={() => setIsSuccess(false)}>Send Another Message</Button>
                </motion.div>
              ) : (
                <motion.div
                  key="form"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="bg-background rounded-3xl p-8 md:p-10 border border-border shadow-large relative overflow-hidden"
                >
                  {/* Glass highlight */}
                  <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl pointer-events-none"></div>

                  <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 relative z-10">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <Input label="Full Name *" error={errors.name?.message} {...register("name", { required: "Name is required" })} />
                      <Input label="Mobile Number *" type="tel" error={errors.mobile?.message} {...register("mobile", { required: "Mobile number is required", pattern: { value: /^[0-9]{10}$/, message: "Invalid 10-digit number" } })} />
                      <Input label="Email Address" type="email" error={errors.email?.message} {...register("email", { pattern: { value: /^\S+@\S+$/i, message: "Invalid email" } })} />
                      <Select label="Query Type *" error={errors.type?.message} options={[
                        {value: 'admission', label: 'Admission Enquiry'}, 
                        {value: 'fees', label: 'Fee Structure'}, 
                        {value: 'support', label: 'General Support'}
                      ]} {...register("type", { required: "Please select a query type" })} />
                      <div className="md:col-span-2">
                        <Textarea label="Your Message *" error={errors.message?.message} {...register("message", { required: "Message cannot be empty" })} />
                      </div>
                    </div>

                    <Checkbox label="I consent to being contacted by Genius Online Classes via phone or email." error={errors.consent?.message} {...register("consent", { required: "Consent is required" })} />

                    <Button type="submit" variant="primary" size="lg" className="w-full flex justify-center items-center gap-2" disabled={isSubmitting}>
                      {isSubmitting ? "Sending..." : <><FaPaperPlane /> Send Message</>}
                    </Button>
                  </form>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>
      </Container>
    </section>
  );
};
