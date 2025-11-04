"use client"

import React, { createContext, useContext, useCallback, useState } from "react"

const ToastContext = createContext(null)

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([])

  const showToast = useCallback((message, type = "info", duration = 3500) => {
    const id = Date.now() + Math.random()
    setToasts((prev) => [{ id, message, type }, ...prev])
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id))
    }, duration)
  }, [])

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id))
  }, [])

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}

      {/* Toast container (global) */}
      <div className="toast-wrapper" aria-live="polite" aria-atomic="true">
        <div className="toast-stack">
          {toasts.map((t) => (
            <div key={t.id} className={`toast-item toast-${t.type}`}>
              <div className="toast-message">{t.message}</div>
              <button className="toast-close" onClick={() => removeToast(t.id)} aria-label="Close">×</button>
            </div>
          ))}
        </div>
      </div>
    </ToastContext.Provider>
  )
}

export function useToast() {
  const ctx = useContext(ToastContext)
  if (!ctx) throw new Error("useToast must be used within a ToastProvider")
  return ctx.showToast
}

export default ToastContext
