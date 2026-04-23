import * as React from "react"

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'customer' | 'owner' | 'default' | 'success';
}

export function Badge({ className = '', variant = 'default', ...props }: BadgeProps) {
  const baseStyles = "inline-flex items-center justify-center rounded-full px-2.5 py-0.5 text-xs font-semibold transition-colors"
  
  const variants = {
    default: "bg-surface-variant text-on-surface",
    customer: "bg-primary-fixed text-on-primary-fixed",
    owner: "bg-secondary-fixed text-on-secondary-fixed",
    success: "bg-tertiary-fixed text-on-tertiary-fixed"
  }
  
  const classes = `${baseStyles} ${variants[variant]} ${className}`

  return (
    <div className={classes} {...props} />
  )
}
