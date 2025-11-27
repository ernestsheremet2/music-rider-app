'use client';

import React, { ReactNode } from 'react';
import ErrorBoundary from './error-boundary';
import { Button } from '@/components/ui/button';
import { AlertCircle, X } from 'lucide-react';
import { useCloseModal } from '@/components/modals/entity/use-close-modal';
import { Trans } from 'react-i18next';

interface ModalErrorBoundaryProps {
  children: ReactNode;
  modalTitle?: string;
}

const ModalErrorBoundary: React.FC<ModalErrorBoundaryProps> = ({
  children,
  modalTitle = 'Modal',
}) => {
  const { triggerCloseModal } = useCloseModal();
  const handleModalError = (error: Error) => {
    console.error(`Error in ${modalTitle}:`, error);
  };

  const modalErrorFallback = (
    <div className="p-6 text-center">
      <div className="mx-auto mb-4 w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
        <AlertCircle className="w-6 h-6 text-red-600" />
      </div>

      <h3 className="text-lg font-semibold mb-2">
        <Trans i18nKey={'common.error'} /> in {modalTitle}
      </h3>

      <p className="text-gray-600 mb-4">
        <Trans i18nKey={'errorBoundary.modalErrorDescription'} />
      </p>

      <Button onClick={triggerCloseModal} variant="outline">
        <X className="w-4 h-4 mr-2" />
        <Trans i18nKey={'errorBoundary.closeModal'} />
      </Button>
    </div>
  );

  return (
    <ErrorBoundary fallback={modalErrorFallback} onError={handleModalError}>
      {children}
    </ErrorBoundary>
  );
};

export default ModalErrorBoundary;
