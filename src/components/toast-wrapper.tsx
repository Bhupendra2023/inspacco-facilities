'use client'
import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from 'react'


type ToastType = 'success' | 'error' | 'info'

interface ToastItem {
  id: number
  toastType: ToastType
  message: string
}

interface ToastContextType {
  showToast: (type: ToastType, message?: string) => void
}


const ToastContext = createContext<ToastContextType | null>(null)


interface ToastProps extends ToastItem {
  remove: (id: number) => void
}

const Toast: React.FC<ToastProps> = ({
  toastType,
  remove,
  id,
  message,
}) => {
  useEffect(() => {
    const timer = setTimeout(() => remove(id), 3000)
    return () => clearTimeout(timer)
  }, [id, remove])

  const bgMap: Record<ToastType, string> = {
    success: 'bg-green-500',
    error: 'bg-red-500',
    info: 'bg-amber-500',
  }

  return (
    <div
      className={`h-12 w-80 m-2 rounded text-white relative ${bgMap[toastType]}`}
    >
      <span className="pl-4 leading-[48px]">{message}</span>
      <button
        onClick={() => remove(id)}
        className="absolute top-2 right-2"
        aria-label="Close toast"
      >
        ✕
      </button>
    </div>
  )
}


interface ToastWrapperProps {
  children: ReactNode
}

export const ToastWrapper: React.FC<ToastWrapperProps> = ({ children }) => {
  const [toasts, setToasts] = useState<ToastItem[]>([])

  const showToast = (toastType: ToastType, message = '') => {
    setToasts((prev) => [
      ...prev,
      { id: Date.now(), toastType, message },
    ])
  }

  const remove = (id: number) => {
    setToasts((prev) => prev.filter((t) => t.id !== id))
  }

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}

      <div className="fixed top-2 right-2 z-50">
        {toasts.map((toast) => (
          <Toast
            key={toast.id}
            {...toast}
            remove={remove}
          />
        ))}
      </div>
    </ToastContext.Provider>
  )
}

export const useToast = (): ToastContextType => {
  const context = useContext(ToastContext)
  if (!context) {
    throw new Error('useToast must be used inside ToastWrapper')
  }
  return context
}
