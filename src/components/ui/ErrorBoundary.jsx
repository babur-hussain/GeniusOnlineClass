import React from 'react';
import { Button } from './Button';
import { FaExclamationTriangle } from 'react-icons/fa';

export class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    // We would log this to an error reporting service like Sentry here
    console.error("UI Error Caught:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-background p-6">
          <div className="max-w-md w-full bg-card rounded-3xl p-8 border border-border shadow-large text-center">
            <div className="w-20 h-20 bg-danger/10 text-danger rounded-full flex items-center justify-center mx-auto mb-6">
              <FaExclamationTriangle size={40} />
            </div>
            <h1 className="text-2xl font-bold font-heading text-text-primary mb-3">Oops! Something went wrong.</h1>
            <p className="text-text-secondary mb-8">
              A UI rendering error occurred. We've logged the issue and our team is looking into it.
            </p>
            <Button 
              variant="primary" 
              className="w-full"
              onClick={() => window.location.reload()}
            >
              Refresh Page
            </Button>
          </div>
        </div>
      );
    }

    return this.props.children; 
  }
}
