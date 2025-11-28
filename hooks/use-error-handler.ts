'use client';

import { useCallback } from 'react';

interface ErrorInfo {
  componentStack: string;
}

export const useErrorHandler = () => {
  const handleError = useCallback((error: Error, errorInfo?: ErrorInfo) => {
    // Log to console in development
    if (process.env.NODE_ENV === 'development') {
      console.error('Error caught by error handler:', error);
      if (errorInfo) {
        console.error('Error info:', errorInfo);
      }
    }

    // Here you can add error reporting services
    // Example: Sentry, LogRocket, Bugsnag, etc.
    // Sentry.captureException(error, { contexts: { react: errorInfo } });
    
    // You could also send errors to your own API
    // fetch('/api/errors', {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify({ error: error.message, stack: error.stack, errorInfo })
    // });
  }, []);

  const handleAsyncError = useCallback((error: Error) => {
    // Handle async errors that ErrorBoundary can't catch
    handleError(error);
    
    // You might want to show a toast notification for async errors
    // toast.error('Something went wrong. Please try again.');
  }, [handleError]);

  return {
    handleError,
    handleAsyncError,
  };
};