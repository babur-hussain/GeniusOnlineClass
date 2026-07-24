import React, { useState } from 'react';
import { Button } from '../ui/Button';

export const Newsletter = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setTimeout(() => setSubscribed(false), 3000);
      setEmail('');
    }
  };

  return (
    <div className="bg-card/5 backdrop-blur-md rounded-2xl p-6 lg:p-10 border border-border/10 flex flex-col md:flex-row items-center justify-between gap-8">
      <div className="max-w-xl text-center md:text-left">
        <h3 className="font-heading font-bold text-2xl text-white mb-2">Subscribe to our Newsletter</h3>
        <p className="text-gray-400 text-sm">
          Get the latest updates, course announcements, and study tips delivered directly to your inbox.
        </p>
      </div>
      <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 w-full md:w-auto flex-1 max-w-md">
        <input
          type="email"
          placeholder="Enter your email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="flex-1 px-4 py-3 rounded-lg border border-border/20 bg-background/10 text-white placeholder-gray-400 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
        />
        <Button variant="primary" className="shrink-0">
          {subscribed ? 'Subscribed!' : 'Subscribe'}
        </Button>
      </form>
    </div>
  );
};
