import React from 'react'
import { NavLink } from 'react-router-dom'
import { 
  Home, 
  Trophy, 
  RotateCcw, 
  Coins, 
  Lock, 
  User,
  Zap
} from 'lucide-react'
import { cn } from '../utils/cn'

const navigation = [
  { name: 'Dashboard', href: '/', icon: Home },
  { name: 'Leaderboard', href: '/leaderboard', icon: Trophy },
  { name: 'Daily Spin', href: '/daily-spin', icon: RotateCcw },
  { name: 'Presale', href: '/presale', icon: Coins },
  { name: 'Staking', href: '/staking', icon: Lock },
  { name: 'Profile', href: '/profile', icon: User },
]

export const Sidebar = () => {
  return (
    <div className="w-64 bg-surface border-r border-gray-800 p-6">
      <div className="mb-8">
        <div className="flex items-center space-x-2">
          <Zap className="w-8 h-8 text-primary" />
          <span className="text-lg font-bold text-text">SPP</span>
        </div>
        <p className="text-xs text-muted mt-1">Solana Presale Pro</p>
      </div>
      
      <nav className="space-y-2">
        {navigation.map((item) => (
          <NavLink
            key={item.name}
            to={item.href}
            className={({ isActive }) =>
              cn(
                'flex items-center space-x-3 px-3 py-2 rounded-md text-sm font-medium transition-colors',
                isActive 
                  ? 'bg-primary text-white' 
                  : 'text-muted hover:text-text hover:bg-gray-800'
              )
            }
          >
            <item.icon className="w-5 h-5" />
            <span>{item.name}</span>
          </NavLink>
        ))}
      </nav>

      <div className="mt-8 p-4 bg-gray-800 rounded-lg">
        <h4 className="text-sm font-medium text-text mb-2">Need Help?</h4>
        <p className="text-xs text-muted mb-3">
          Join our community for support and updates
        </p>
        <button className="text-xs text-primary hover:text-accent transition-colors">
          Join Discord →
        </button>
      </div>
    </div>
  )
}