import React, { useState } from 'react'
import { Card } from '../components/Card'
import { Button } from '../components/Button'
import { usePresaleData } from '../hooks/usePresaleData'
import { useUserData } from '../hooks/useUserData'
import { Trophy, Medal, Crown, Star, Users, Gift } from 'lucide-react'

export const Leaderboard = () => {
  const { leaderboardData } = usePresaleData()
  const { userData } = useUserData()
  const [filter, setFilter] = useState('all')

  const getRankIcon = (rank) => {
    switch(rank) {
      case 1: return <Crown className="w-6 h-6 text-yellow-500" />
      case 2: return <Medal className="w-6 h-6 text-gray-400" />
      case 3: return <Medal className="w-6 h-6 text-orange-600" />
      default: return <Trophy className="w-6 h-6 text-muted" />
    }
  }

  const getRankBadge = (rank) => {
    if (rank <= 3) return 'bg-gradient-to-r from-yellow-500 to-orange-500'
    if (rank <= 10) return 'bg-gradient-to-r from-purple-500 to-blue-500'
    if (rank <= 50) return 'bg-gradient-to-r from-blue-500 to-cyan-500'
    return 'bg-gray-600'
  }

  const getRankPerks = (rank) => {
    if (rank === 1) return 'Golden Crown NFT + 50% Bonus'
    if (rank <= 3) return 'Elite NFT Badge + 35% Bonus'
    if (rank <= 10) return 'Premium Access + 20% Bonus'
    if (rank <= 50) return 'Silver Badge + 10% Bonus'
    return 'Participation Rewards'
  }

  return (
    <div className="space-y-6">
      <div className="mb-8">
        <h1 className="display text-text mb-2">Leaderboard</h1>
        <p className="body text-muted">Compete with the community and earn exclusive rewards</p>
      </div>

      {/* Filters */}
      <Card>
        <div className="flex flex-wrap gap-4">
          <Button 
            variant={filter === 'all' ? 'primary' : 'outline'}
            onClick={() => setFilter('all')}
          >
            All Time
          </Button>
          <Button 
            variant={filter === 'weekly' ? 'primary' : 'outline'}
            onClick={() => setFilter('weekly')}
          >
            This Week
          </Button>
          <Button 
            variant={filter === 'daily' ? 'primary' : 'outline'}
            onClick={() => setFilter('daily')}
          >
            Today
          </Button>
          <div className="ml-auto flex items-center space-x-2 text-sm text-muted">
            <Users className="w-4 h-4" />
            <span>{leaderboardData.length} active participants</span>
          </div>
        </div>
      </Card>

      {/* Top 3 Podium */}
      <Card variant="gradient-border">
        <h3 className="heading text-text mb-6">Top Performers</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {leaderboardData.slice(0, 3).map((user, index) => (
            <div key={user.rank} className="text-center">
              <div className="relative mx-auto w-20 h-20 mb-4">
                <div className={`absolute inset-0 rounded-full ${getRankBadge(user.rank)} p-1`}>
                  <div className="w-full h-full bg-surface rounded-full flex items-center justify-center">
                    {getRankIcon(user.rank)}
                  </div>
                </div>
                {user.rank === 1 && (
                  <div className="absolute -top-2 -right-2 bg-yellow-500 rounded-full p-1">
                    <Crown className="w-4 h-4 text-white" />
                  </div>
                )}
              </div>
              <div className="space-y-2">
                <div className="text-lg font-bold text-text">
                  #{user.rank}
                </div>
                <div className="font-semibold text-text">
                  {user.address === userData.walletAddress ? 'You' : user.address}
                </div>
                <div className="text-3xl font-bold text-primary">{user.score.toLocaleString()}</div>
                <div className="text-sm text-muted">points</div>
                <div className="flex items-center justify-center space-x-4 text-sm">
                  <div className="flex items-center space-x-1">
                    <Star className="w-4 h-4 text-yellow-500" />
                    <span className="text-muted">{user.nftBadges}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Users className="w-4 h-4 text-blue-500" />
                    <span className="text-muted">{user.referrals}</span>
                  </div>
                </div>
                <div className="text-xs text-accent">
                  {getRankPerks(user.rank)}
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Full Leaderboard */}
      <Card>
        <h3 className="heading text-text mb-6">Full Rankings</h3>
        <div className="space-y-3">
          {leaderboardData.map((user) => (
            <div 
              key={user.rank}
              className={`flex items-center justify-between p-4 rounded-lg border transition-all ${
                user.address === userData.walletAddress 
                  ? 'border-primary bg-primary/10 pulse-glow' 
                  : 'border-gray-700 bg-gray-800/50 hover:bg-gray-800'
              }`}
            >
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-3">
                  <div className="text-center min-w-[2rem]">
                    <span className="text-lg font-bold text-text">#{user.rank}</span>
                  </div>
                  {user.rank <= 3 && getRankIcon(user.rank)}
                </div>
                <div>
                  <div className="font-medium text-text flex items-center space-x-2">
                    <span>{user.address === userData.walletAddress ? 'You' : user.address}</span>
                    {user.address === userData.walletAddress && (
                      <span className="bg-primary text-white text-xs px-2 py-1 rounded-full">
                        YOU
                      </span>
                    )}
                  </div>
                  <div className="text-sm text-muted flex items-center space-x-4">
                    <span>{user.nftBadges} NFT badges</span>
                    <span>{user.referrals} referrals</span>
                  </div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-lg font-bold text-text">
                  {user.score.toLocaleString()}
                </div>
                <div className="text-sm text-muted">points</div>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Rewards Info */}
      <Card>
        <h3 className="heading text-text mb-6">Leaderboard Rewards</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="text-center p-4 border border-yellow-500 rounded-lg bg-yellow-500/10">
            <Crown className="w-8 h-8 text-yellow-500 mx-auto mb-2" />
            <div className="font-semibold text-text">1st Place</div>
            <div className="text-sm text-muted mb-2">Golden Crown NFT</div>
            <div className="text-xs text-yellow-500">50% Bonus Allocation</div>
          </div>
          <div className="text-center p-4 border border-orange-500 rounded-lg bg-orange-500/10">
            <Medal className="w-8 h-8 text-orange-500 mx-auto mb-2" />
            <div className="font-semibold text-text">Top 3</div>
            <div className="text-sm text-muted mb-2">Elite NFT Badge</div>
            <div className="text-xs text-orange-500">35% Bonus Allocation</div>
          </div>
          <div className="text-center p-4 border border-purple-500 rounded-lg bg-purple-500/10">
            <Trophy className="w-8 h-8 text-purple-500 mx-auto mb-2" />
            <div className="font-semibold text-text">Top 10</div>
            <div className="text-sm text-muted mb-2">Premium Access</div>
            <div className="text-xs text-purple-500">20% Bonus Allocation</div>
          </div>
          <div className="text-center p-4 border border-blue-500 rounded-lg bg-blue-500/10">
            <Star className="w-8 h-8 text-blue-500 mx-auto mb-2" />
            <div className="font-semibold text-text">Top 50</div>
            <div className="text-sm text-muted mb-2">Silver NFT Badge</div>
            <div className="text-xs text-blue-500">10% Bonus Allocation</div>
          </div>
        </div>
        
        <div className="mt-6 p-4 bg-gray-800 rounded-lg">
          <h4 className="font-semibold text-text mb-2">How to Earn Points</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div className="flex justify-between">
              <span className="text-muted">Daily Spin Participation</span>
              <span className="text-text">+100 points</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted">Successful Referral</span>
              <span className="text-text">+500 points</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted">Token Purchase ($1)</span>
              <span className="text-text">+10 points</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted">Social Sharing</span>
              <span className="text-text">+50 points</span>
            </div>
          </div>
        </div>
      </Card>
    </div>
  )
}