import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Button } from './Button'
import { Gift, Star, Coins, Trophy, Clock, Ticket } from 'lucide-react'

const prizes = [
  { label: 'Bonus Tokens', icon: Coins, color: '#3B82F6', value: 'bonus_tokens' },
  { label: 'NFT Badge', icon: Trophy, color: '#8B5CF6', value: 'nft_badge' },
  { label: 'Early Access', icon: Star, color: '#F59E0B', value: 'early_access' },
  { label: 'Free Spin', icon: Gift, color: '#10B981', value: 'free_spin' },
  { label: 'Staking Bonus', icon: Coins, color: '#EF4444', value: 'staking_bonus' },
  { label: 'Raffle Ticket', icon: Ticket, color: '#EC4899', value: 'raffle_ticket' },
]

export const SpinWheel = ({ onSpin, disabled }) => {
  const [isSpinning, setIsSpinning] = useState(false)
  const [rotation, setRotation] = useState(0)

  const handleSpin = async () => {
    if (isSpinning || disabled) return
    
    setIsSpinning(true)
    
    // Calculate winning prize
    const prizeIndex = Math.floor(Math.random() * prizes.length)
    const prizeAngle = (360 / prizes.length) * prizeIndex
    const newRotation = rotation + 1440 + (360 - prizeAngle) // Spin multiple times then land on prize
    
    setRotation(newRotation)
    
    setTimeout(() => {
      setIsSpinning(false)
      onSpin(prizes[prizeIndex])
    }, 3000)
  }

  return (
    <div className="flex flex-col items-center space-y-6">
      <div className="relative">
        {/* Spin wheel container */}
        <motion.div
          animate={{ rotate: rotation }}
          transition={{ duration: 3, ease: "easeOut" }}
          className="w-64 h-64 rounded-full relative border-4 border-primary overflow-hidden"
        >
          {prizes.map((prize, index) => {
            const angle = (360 / prizes.length) * index
            const nextAngle = (360 / prizes.length) * (index + 1)
            
            return (
              <div
                key={index}
                className="absolute inset-0"
                style={{
                  clipPath: `polygon(50% 50%, ${50 + 50 * Math.cos(angle * Math.PI / 180)}% ${50 + 50 * Math.sin(angle * Math.PI / 180)}%, ${50 + 50 * Math.cos(nextAngle * Math.PI / 180)}% ${50 + 50 * Math.sin(nextAngle * Math.PI / 180)}%)`
                }}
              >
                <div 
                  className="w-full h-full flex items-center justify-center"
                  style={{ backgroundColor: prize.color }}
                >
                  <div 
                    className="text-white text-center transform"
                    style={{ 
                      transform: `rotate(${angle + (360 / prizes.length) / 2}deg) translateY(-60px)`,
                      transformOrigin: 'center'
                    }}
                  >
                    <prize.icon className="w-5 h-5 mx-auto mb-1" />
                    <span className="text-xs font-medium block">{prize.label}</span>
                  </div>
                </div>
              </div>
            )
          })}
        </motion.div>
        
        {/* Pointer */}
        <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-2 z-10">
          <div className="w-0 h-0 border-l-4 border-r-4 border-b-8 border-l-transparent border-r-transparent border-b-white drop-shadow-lg"></div>
        </div>
        
        {/* Center circle */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-primary rounded-full border-2 border-white z-10"></div>
      </div>
      
      <Button
        onClick={handleSpin}
        disabled={isSpinning || disabled}
        variant="primary"
        size="lg"
        className="min-w-32"
      >
        {isSpinning ? 'Spinning...' : 'SPIN NOW'}
      </Button>
      
      {disabled && (
        <p className="text-sm text-muted text-center">
          You've already spun today!<br />
          Come back tomorrow for another chance.
        </p>
      )}
    </div>
  )
}