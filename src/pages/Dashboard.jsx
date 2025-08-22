import React, { useEffect, useState } from 'react'
import { Card } from '../components/Card'
import { ProgressBar } from '../components/ProgressBar'
import { Button } from '../components/Button'
import { usePresaleData } from '../hooks/usePresaleData'
import { useUserData } from '../hooks/useUserData'
import { useWallet } from '../contexts/WalletContext'
import { Trophy, Coins, RotateCcw, Star, TrendingUp, Users, Clock, Gift } from 'lucide-react'
import { Link } from 'react-router-dom'

export const Dashboard = () => {
  const { presaleData, leaderboardData } = usePresaleData()
  const { userData, canSpin } = useUserData()
  const { connected } = useWallet()
  const [currentTime, setCurrentTime] = useState(new Date())
  
  const progress = (presaleData.raisedAmountUSD / presaleData.hardCap) * 100
  const timeLeft = Math.ceil((new Date(presaleData.endDate) - currentTime) / (1000 * 60 * 60 * 24))
  const userRank = leaderboardData.find(user => user.address === userData.walletAddress)?.rank || 'N/A'

  // Update time every minute
  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 60000)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className="space-y-6">
      <div className="mb-8">
        <h1 className="display text-text mb-2">
          Welcome to Solana Presale Pro
        </h1>
        <p className="body text-muted">
          Gamify your token launch and boost engagement through community participation
        </p>
      </div>

      {/* Connection Status */}
      {!connected && (
        <Card className="border-yellow-500 bg-yellow-500/10">
          <div className="flex items-center space-x-3">
            <Gift className="w-6 h-6 text-yellow-500" />
            <div>
              <h3 className="font-semibold text-text">Connect Your Wallet</h3>
              <p className="text-sm text-muted">
                Connect your Solana wallet to participate in the presale and earn rewards
              </p>
            </div>
          </div>
        </Card>
      )}

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="pulse-glow">
          <div className="flex items-center space-x-3">
            <TrendingUp className="w-8 h-8 text-primary" />
            <div>
              <div className="text-2xl font-bold text-text">
                ${presaleData.raisedAmountUSD.toLocaleString()}
              </div>
              <div className="text-sm text-muted">Total Raised</div>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center space-x-3">
            <Trophy className="w-8 h-8 text-accent" />
            <div>
              <div className="text-2xl font-bold text-text">#{userRank}</div>
              <div className="text-sm text-muted">Your Rank</div>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center space-x-3">
            <Star className="w-8 h-8 text-yellow-500" />
            <div>
              <div className="text-2xl font-bold text-text">{userData.leaderboardScore.toLocaleString()}</div>
              <div className="text-sm text-muted">Points Earned</div>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center space-x-3">
            <Users className="w-8 h-8 text-green-500" />
            <div>
              <div className="text-2xl font-bold text-text">{presaleData.participantCount.toLocaleString()}</div>
              <div className="text-sm text-muted">Participants</div>
            </div>
          </div>
        </Card>
      </div>

      {/* Presale Progress */}
      <Card variant="gradient-border">
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <div>
              <h3 className="heading text-text">{presaleData.tokenSymbol} Token Presale</h3>
              <p className="text-sm text-muted">
                Join {presaleData.participantCount.toLocaleString()} investors building the future
              </p>
            </div>
            <div className="text-right">
              <div className="flex items-center space-x-1 text-orange-500">
                <Clock className="w-4 h-4" />
                <span className="caption">{timeLeft} days left</span>
              </div>
            </div>
          </div>
          
          <ProgressBar 
            value={presaleData.raisedAmountUSD} 
            max={presaleData.hardCap}
            variant="animated"
          />
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <div>
              <div className="text-lg font-semibold text-text">
                ${presaleData.softCap.toLocaleString()}
              </div>
              <div className="text-sm text-muted">Soft Cap</div>
            </div>
            <div>
              <div className="text-lg font-semibold text-text">
                ${presaleData.tokenPrice}
              </div>
              <div className="text-sm text-muted">Token Price</div>
            </div>
            <div>
              <div className="text-lg font-semibold text-text">
                {progress.toFixed(1)}%
              </div>
              <div className="text-sm text-muted">Progress</div>
            </div>
            <div>
              <div className="text-lg font-semibold text-text">
                ${presaleData.hardCap.toLocaleString()}
              </div>
              <div className="text-sm text-muted">Hard Cap</div>
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-3">
            <Link to="/presale" className="flex-1">
              <Button variant="primary" size="lg" className="w-full">
                <Coins className="w-5 h-5 mr-2" />
                Buy {presaleData.tokenSymbol} Tokens
              </Button>
            </Link>
            <Link to="/staking">
              <Button variant="secondary" size="lg">
                Stake for Bonuses
              </Button>
            </Link>
          </div>
        </div>
      </Card>

      {/* Quick Actions & Progress */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <div className="space-y-4">
            <h3 className="heading text-text">Daily Activities</h3>
            <div className="space-y-3">
              <Link to="/daily-spin">
                <Button 
                  variant={canSpin() ? "primary" : "outline"} 
                  className="w-full justify-between"
                >
                  <div className="flex items-center">
                    <RotateCcw className="w-4 h-4 mr-2" />
                    Daily Spin Wheel
                  </div>
                  {canSpin() && (
                    <span className="bg-green-500 text-white text-xs px-2 py-1 rounded-full">
                      Available!
                    </span>
                  )}
                </Button>
              </Link>
              <Link to="/leaderboard">
                <Button variant="outline" className="w-full justify-start">
                  <Trophy className="w-4 h-4 mr-2" />
                  Check Leaderboard
                </Button>
              </Link>
              <Link to="/profile">
                <Button variant="outline" className="w-full justify-start">
                  <Star className="w-4 h-4 mr-2" />
                  View Profile & NFTs
                </Button>
              </Link>
            </div>
          </div>
        </Card>

        <Card>
          <div className="space-y-4">
            <h3 className="heading text-text">Your Progress</h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-muted">Leaderboard Position</span>
                <span className="text-text font-medium">#{userRank}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-muted">Successful Referrals</span>
                <span className="text-text font-medium">{userData.totalReferrals}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-muted">Total Spins</span>
                <span className="text-text font-medium">{userData.spinAttempts}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-muted">NFT Badges Earned</span>
                <span className="text-text font-medium">{userData.earnedNFTs.length}</span>
              </div>
              <div className="pt-2 border-t border-gray-700">
                <div className="flex justify-between items-center">
                  <span className="text-muted">Total Score</span>
                  <span className="text-xl font-bold text-primary">{userData.leaderboardScore.toLocaleString()}</span>
                </div>
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Recent Activity */}
      <Card>
        <h3 className="heading text-text mb-4">Recent Community Activity</h3>
        <div className="space-y-3">
          <div className="flex items-center justify-between p-3 bg-gray-800 rounded-lg">
            <div className="flex items-center space-x-3">
              <Coins className="w-5 h-5 text-green-500" />
              <div>
                <div className="font-medium text-text">Large Purchase</div>
                <div className="text-sm text-muted">Someone bought 50,000 SPP tokens</div>
              </div>
            </div>
            <div className="text-sm text-muted">2 mins ago</div>
          </div>
          
          <div className="flex items-center justify-between p-3 bg-gray-800 rounded-lg">
            <div className="flex items-center space-x-3">
              <Trophy className="w-5 h-5 text-yellow-500" />
              <div>
                <div className="font-medium text-text">New Leaderboard Leader</div>
                <div className="text-sm text-muted">CryptoKing takes the #1 spot</div>
              </div>
            </div>
            <div className="text-sm text-muted">5 mins ago</div>
          </div>
          
          <div className="flex items-center justify-between p-3 bg-gray-800 rounded-lg">
            <div className="flex items-center space-x-3">
              <Star className="w-5 h-5 text-purple-500" />
              <div>
                <div className="font-medium text-text">Milestone Reached</div>
                <div className="text-sm text-muted">1000+ participants joined the presale</div>
              </div>
            </div>
            <div className="text-sm text-muted">15 mins ago</div>
          </div>
        </div>
      </Card>
    </div>
  )
}