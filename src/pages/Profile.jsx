import React, { useState } from 'react'
import { Card } from '../components/Card'
import { Button } from '../components/Button'
import { Modal } from '../components/Modal'
import { useUserData } from '../hooks/useUserData'
import { useWallet } from '../contexts/WalletContext'
import { User, Copy, ExternalLink, Star, Trophy, Gift, Share2, Download } from 'lucide-react'

export const Profile = () => {
  const { userData } = useUserData()
  const { wallet, balance } = useWallet()
  const [showShareModal, setShowShareModal] = useState(false)

  const copyReferralCode = () => {
    navigator.clipboard.writeText(userData.referralCode)
    alert('Referral code copied to clipboard!')
  }

  const shareReferralLink = () => {
    const link = `https://solanapreselepro.com/ref/${userData.referralCode}`
    navigator.clipboard.writeText(link)
    alert('Referral link copied to clipboard!')
  }

  const downloadReferralKit = () => {
    alert('Referral marketing kit downloaded! Check your downloads folder.')
  }

  const nftBadges = [
    { id: 'elite_participant', name: 'Elite Participant', description: 'Exceptional community engagement', rarity: 'Epic' },
    { id: 'early_adopter', name: 'Early Adopter', description: 'Among the first 100 participants', rarity: 'Rare' },
    { id: 'spin_winner', name: 'Lucky Spinner', description: 'Won multiple daily spin rewards', rarity: 'Common' }
  ]

  const getRarityColor = (rarity) => {
    switch(rarity) {
      case 'Epic': return 'text-purple-500 border-purple-500'
      case 'Rare': return 'text-blue-500 border-blue-500'
      case 'Common': return 'text-green-500 border-green-500'
      default: return 'text-gray-500 border-gray-500'
    }
  }

  return (
    <div className="space-y-6">
      <div className="mb-8">
        <h1 className="display text-text mb-2">Your Profile</h1>
        <p className="body text-muted">Manage your account, track achievements, and grow your network</p>
      </div>

      {/* Profile Overview */}
      <Card variant="gradient-border">
        <div className="flex flex-col md:flex-row items-start space-y-4 md:space-y-0 md:space-x-6">
          <div className="flex-shrink-0">
            <div className="w-20 h-20 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center">
              <User className="w-10 h-10 text-white" />
            </div>
          </div>
          <div className="flex-1">
            <h3 className="text-xl font-semibold text-text mb-2">Profile Overview</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <div className="text-sm text-muted">Wallet Address</div>
                <div className="font-mono text-text">{wallet?.address || 'Not connected'}</div>
              </div>
              <div>
                <div className="text-sm text-muted">Member Since</div>
                <div className="text-text">{new Date(userData.joinedAt).toLocaleDateString()}</div>
              </div>
              <div>
                <div className="text-sm text-muted">Referral Code</div>
                <div className="font-mono text-accent">{userData.referralCode}</div>
              </div>
              <div>
                <div className="text-sm text-muted">Community Rank</div>
                <div className="text-text">#4 / 1,247 participants</div>
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <div className="flex items-center space-x-3">
            <Trophy className="w-8 h-8 text-yellow-500" />
            <div>
              <div className="text-2xl font-bold text-text">{userData.leaderboardScore.toLocaleString()}</div>
              <div className="text-sm text-muted">Total Points</div>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center space-x-3">
            <Star className="w-8 h-8 text-purple-500" />
            <div>
              <div className="text-2xl font-bold text-text">{userData.earnedNFTs.length}</div>
              <div className="text-sm text-muted">NFT Badges</div>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center space-x-3">
            <Gift className="w-8 h-8 text-green-500" />
            <div>
              <div className="text-2xl font-bold text-text">{userData.spinAttempts}</div>
              <div className="text-sm text-muted">Total Spins</div>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center space-x-3">
            <User className="w-8 h-8 text-blue-500" />
            <div>
              <div className="text-2xl font-bold text-text">{userData.totalReferrals}</div>
              <div className="text-sm text-muted">Referrals</div>
            </div>
          </div>
        </Card>
      </div>

      {/* Referral Program */}
      <Card>
        <div className="flex items-center justify-between mb-6">
          <h3 className="heading text-text">Referral Program</h3>
          <Button onClick={() => setShowShareModal(true)} variant="primary" size="sm">
            <Share2 className="w-4 h-4 mr-2" />
            Share & Earn
          </Button>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div className="p-4 bg-gray-800 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <div className="font-medium text-text">Your Referral Code</div>
                <Button onClick={copyReferralCode} variant="outline" size="sm">
                  <Copy className="w-4 h-4" />
                </Button>
              </div>
              <div className="font-mono text-accent text-lg">{userData.referralCode}</div>
            </div>
            
            <div className="grid grid-cols-2 gap-3">
              <Button onClick={shareReferralLink} variant="outline" className="w-full">
                <ExternalLink className="w-4 h-4 mr-2" />
                Copy Link
              </Button>
              <Button onClick={downloadReferralKit} variant="outline" className="w-full">
                <Download className="w-4 h-4 mr-2" />
                Get Kit
              </Button>
            </div>
          </div>
          
          <div className="space-y-3">
            <h4 className="font-semibold text-text">Referral Rewards</h4>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted">Per successful referral:</span>
                <span className="text-green-500 font-medium">500 points + 5% of purchase</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted">Total earned:</span>
                <span className="text-text font-medium">${(userData.totalReferrals * 25).toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted">Active referrals:</span>
                <span className="text-text font-medium">{userData.totalReferrals}/∞</span>
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* NFT Badge Collection */}
      <Card>
        <h3 className="heading text-text mb-6">Your NFT Badge Collection</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {nftBadges.filter(nft => userData.earnedNFTs.includes(nft.id)).map((nft) => (
            <div key={nft.id} className={`p-4 border rounded-lg text-center transition-all hover:scale-105 ${getRarityColor(nft.rarity)}`}>
              <Star className="w-12 h-12 mx-auto mb-3 text-current" />
              <h4 className="font-semibold text-text mb-1">{nft.name}</h4>
              <p className="text-sm text-muted mb-2">{nft.description}</p>
              <span className={`inline-block px-2 py-1 text-xs rounded-full border ${getRarityColor(nft.rarity)}`}>
                {nft.rarity}
              </span>
              <div className="mt-3">
                <Button variant="outline" size="sm" className="w-full">
                  View on Explorer
                </Button>
              </div>
            </div>
          ))}
          
          {userData.earnedNFTs.length === 0 && (
            <div className="col-span-full text-center py-8">
              <Star className="w-16 h-16 text-gray-600 mx-auto mb-4" />
              <p className="text-muted">No badges earned yet.</p>
              <p className="text-sm text-muted">Participate in activities to unlock exclusive NFT badges!</p>
            </div>
          )}
        </div>
      </Card>

      {/* Activity History */}
      <Card>
        <h3 className="heading text-text mb-6">Recent Activity</h3>
        <div className="space-y-3">
          {[
            { 
              type: 'spin', 
              icon: Gift, 
              title: 'Daily Spin Completed', 
              description: 'Won bonus tokens reward',
              time: '2 hours ago',
              points: '+100'
            },
            { 
              type: 'nft', 
              icon: Star, 
              title: 'NFT Badge Earned', 
              description: 'Lucky Spinner badge unlocked',
              time: '1 day ago',
              points: '+250'
            },
            { 
              type: 'referral', 
              icon: User, 
              title: 'Successful Referral', 
              description: 'New user joined via your link',
              time: '2 days ago',
              points: '+500'
            },
            { 
              type: 'purchase', 
              icon: Trophy, 
              title: 'Token Purchase', 
              description: 'Bought 1,000 SPP tokens',
              time: '3 days ago',
              points: '+1000'
            }
          ].map((activity, index) => (
            <div key={index} className="flex items-center justify-between p-3 bg-gray-800 rounded-lg">
              <div className="flex items-center space-x-3">
                <activity.icon className="w-5 h-5 text-primary" />
                <div>
                  <div className="font-medium text-text">{activity.title}</div>
                  <div className="text-sm text-muted">{activity.description}</div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-sm text-green-500 font-medium">{activity.points}</div>
                <div className="text-sm text-muted">{activity.time}</div>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Portfolio Overview */}
      <Card>
        <h3 className="heading text-text mb-6">Portfolio Overview</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="text-center p-4 bg-gray-800 rounded-lg">
            <div className="text-2xl font-bold text-text">{balance.SPP}</div>
            <div className="text-sm text-muted">SPP Tokens</div>
            <div className="text-sm text-green-500">~${(balance.SPP * 0.15).toFixed(2)}</div>
          </div>
          <div className="text-center p-4 bg-gray-800 rounded-lg">
            <div className="text-2xl font-bold text-text">{userData.contributions?.length || 0}</div>
            <div className="text-sm text-muted">Contributions</div>
            <div className="text-sm text-muted">Total Invested</div>
          </div>
          <div className="text-center p-4 bg-gray-800 rounded-lg">
            <div className="text-2xl font-bold text-text">15%</div>
            <div className="text-sm text-muted">Expected APY</div>
            <div className="text-sm text-green-500">Staking Rewards</div>
          </div>
        </div>
      </Card>

      {/* Share Modal */}
      <Modal isOpen={showShareModal} onClose={() => setShowShareModal(false)} title="Share & Earn Rewards">
        <div className="space-y-6">
          <div className="text-center">
            <Share2 className="w-16 h-16 text-primary mx-auto mb-4" />
            <h3 className="text-xl font-bold text-text mb-2">Spread the Word!</h3>
            <p className="text-muted">
              Share Solana Presale Pro with your network and earn rewards for every successful referral.
            </p>
          </div>

          <div className="p-4 bg-gray-800 rounded-lg">
            <div className="text-center mb-3">
              <div className="text-2xl font-bold text-green-500">500 Points + 5%</div>
              <div className="text-sm text-muted">Per successful referral</div>
            </div>
            <div className="text-xs text-center text-muted">
              Your referrals get exclusive bonuses too!
            </div>
          </div>

          <div className="space-y-3">
            <Button onClick={shareReferralLink} variant="primary" className="w-full">
              <Copy className="w-4 h-4 mr-2" />
              Copy Referral Link
            </Button>
            <Button onClick={downloadReferralKit} variant="outline" className="w-full">
              <Download className="w-4 h-4 mr-2" />
              Download Marketing Kit
            </Button>
            <div className="grid grid-cols-3 gap-2">
              <Button variant="outline" size="sm" className="text-xs">
                Twitter
              </Button>
              <Button variant="outline" size="sm" className="text-xs">
                Discord
              </Button>
              <Button variant="outline" size="sm" className="text-xs">
                Telegram
              </Button>
            </div>
          </div>
        </div>
      </Modal>
    </div>
  )
}