import * as React from "react"

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className = '', type, ...props }, ref) => {
    return (
      <input
        type={type}
        className={`flex h-12 w-full rounded-lg border border-outline-variant bg-surface-container-low px-4 py-3 text-sm text-on-surface transition-all duration-200 placeholder:text-on-surface-variant/50 focus:bg-surface-container focus:border-primary focus:ring-4 focus:ring-primary/10 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
        ref={ref}
        {...props}
      />
    )
  }
)
Input.displayName = "Input"
