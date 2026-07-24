import React from 'react';
import { AppProvider } from './providers/AppProvider';
import { AppRoutes } from './routes';
import { SEO } from './components/seo/SEO';

function App() {
  return (
    <AppProvider>
      <SEO 
        title="Genius Online Classes | Premium Coaching"
        description="Premium online coaching for JEE, NEET, and Foundation. Learn from top educators with structured courses and comprehensive study material."
        keywords="JEE coaching, NEET coaching, online classes, IIT JEE, medical entrance, foundation course"
      />
      <AppRoutes />
    </AppProvider>
  );
}

export default App;
