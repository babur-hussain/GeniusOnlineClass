import React from 'react';
import { Modal } from './Modal';
import { Button } from '../ui/Button';
import { FaExclamationTriangle } from 'react-icons/fa';

export const ConfirmationDialog = ({ isOpen, onClose, onConfirm, title = "Are you sure?", message, confirmText = "Confirm", variant = "danger" }) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Confirmation Required" maxWidth="max-w-md">
      <div className="text-center py-4">
        <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 ${variant === 'danger' ? 'bg-danger/10 text-danger' : 'bg-primary/10 text-primary'}`}>
          <FaExclamationTriangle size={32} />
        </div>
        
        <h4 className="text-xl font-bold text-text-primary mb-2">{title}</h4>
        <p className="text-text-secondary mb-8">{message}</p>
        
        <div className="flex gap-3 justify-center">
          <Button variant="outline" onClick={onClose} className="w-full">Cancel</Button>
          <Button variant={variant === 'danger' ? 'danger' : 'primary'} onClick={onConfirm} className="w-full">
            {confirmText}
          </Button>
        </div>
      </div>
    </Modal>
  );
};
