'use client'

import React from 'react'
import { XIcon } from 'lucide-react'
import { cn } from 'lib/utils'

interface ModalProps {
  isOpen: boolean
  onClose: () => void
  children: React.ReactNode
  showCloseButton?: boolean
  className?: string
}

export const Modal = ({
  isOpen,
  onClose,
  children,
  showCloseButton = true,
  className,
}: ModalProps) => {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50  flex items-center justify-center">
      <div
        className="absolute inset-0 bg-black/50"
        onClick={onClose}
      />

      <div
        className={cn(
          'relative z-10 w-full max-w-xl rounded-lg bg-white p-6 shadow-lg ',
          className
        )}
      >
        {showCloseButton && (
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-gray-500 hover:text-gray-900"
          >
            <XIcon className="w-5 h-5" />
          </button>
        )}
        {children}
      </div>
    </div>
  )
}

export const ModalHeader: React.FC<{ className?: string; children: React.ReactNode }> = ({ className, children }) => (
  <div className={cn('mb-4 text-center sm:text-left', className)}>{children}</div>
)

export const ModalTitle: React.FC<{ className?: string; children: React.ReactNode }> = ({ className, children }) => (
  <h2 className={cn('text-lg font-semibold', className)}>{children}</h2>
)

