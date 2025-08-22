import React from 'react'
import { motion } from 'framer-motion'
import { cn } from '../utils/cn'

export const ProgressBar = ({ 
  value, 
  max = 100, 
  variant = 'static', 
  className,
  showLabel = true 
}) => {
  const percentage = Math.min((value / max) * 100, 100)
  
  const ProgressComponent = variant === 'animated' ? motion.div : 'div'
  const progressProps = variant === 'animated' 
    ? {
        initial: { width: 0 },
        animate: { width: `${percentage}%` },
        transition: { duration: 1.5, ease: 'easeOut' }
      }
    : { style: { width: `${percentage}%` } }
  
  return (
    <div className={cn('w-full', className)}>
      {showLabel && (
        <div className="flex justify-between text-sm text-muted mb-2">
          <span>Progress</span>
          <span>{percentage.toFixed(1)}%</span>
        </div>
      )}
      <div className="w-full bg-gray-700 rounded-full h-3 overflow-hidden">
        <ProgressComponent
          className="h-full bg-gradient-to-r from-primary to-accent rounded-full"
          {...progressProps}
        />
      </div>
    </div>
  )
}