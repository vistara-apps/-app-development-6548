import React from 'react'
import { cn } from '../utils/cn'

export const Card = ({ children, variant = 'default', className, ...props }) => {
  const isGradient = variant === 'gradient-border'
  
  if (isGradient) {
    return (
      <div className={cn('gradient-border', className)} {...props}>
        <div className="p-6">
          {children}
        </div>
      </div>
    )
  }
  
  return (
    <div 
      className={cn(
        'bg-surface rounded-md p-6 card-shadow border border-gray-800',
        className
      )} 
      {...props}
    >
      {children}
    </div>
  )
}