'use client';

import React, { ComponentType, ReactNode } from 'react';
import ErrorBoundary from './error-boundary';

interface WithErrorBoundaryOptions {
  fallback?: ReactNode;
  onError?: (error: Error, errorInfo: React.ErrorInfo) => void;
}

/**
 * Higher-order component that wraps a component with an ErrorBoundary
 */
export function withErrorBoundary<P extends object>(
  Component: ComponentType<P>,
  options?: WithErrorBoundaryOptions
) {
  const WrappedComponent = (props: P) => (
    <ErrorBoundary fallback={options?.fallback} onError={options?.onError}>
      <Component {...props} />
    </ErrorBoundary>
  );

  WrappedComponent.displayName = `withErrorBoundary(${Component.displayName || Component.name})`;

  return WrappedComponent;
}

/**
 * Utility function to create a custom ErrorBoundary wrapper
 */
export function createErrorBoundary(options: WithErrorBoundaryOptions) {
  return function ErrorBoundaryWrapper({ children }: { children: ReactNode }) {
    return (
      <ErrorBoundary fallback={options.fallback} onError={options.onError}>
        {children}
      </ErrorBoundary>
    );
  };
}

export default withErrorBoundary;