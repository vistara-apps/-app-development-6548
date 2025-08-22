import React, { useState } from 'react'
import { Card } from '../components/Card'
import { Button } from '../components/Button'
import { Modal } from '../components/Modal'
import { SpinWheel } from '../components/SpinWheel'
import { useUserData } from '../hooks/useUserData'
import { Gift, Clock, Star, Coins, Trophy, Target } from 'lucide-react'

export const DailySpin = () => {
  const { userData, canSpin, recordSpin } = useUserData()
  const [showResult, setShowResult] = useState(false)
  const [lastPrize, setLastPrize] = useState(null)

  const handleSpin = (prize) => {
    setLastPrize(prize)
    setShowResult(true)
    recordSpin(prize)
  }

  const closeModal = () => {
    setShowResult(false)
    setLastPrize(null)
  }

  const timeUntilNextSpin = () => {
    if (canSpin()) return null
    const tomorrow = new Date()
    tomorrow.setDate(tomorrow.getDate() + 1)
    tomorrow.setHours(0, 0, 0, 0)
    const hours = Math.floor((tomorrow - new Date()) / (1000 * 60 * 60))
    const minutes = Math.floor(((tomorrow - new Date()) % (1000 * 60 * 60)) / (1000 * 60))
    return `${hours}h ${minutes}m`
  }

  return (
    <div className="space-y-6">
      <div className="mb-8">
        <h1 className="display text-text mb-2">Daily Spin Wheel</h1>
        <p className="body text-muted">
          Spin once per day to win amazing rewards and boost your leaderboard position
        </p>
      </div>

      {/* Spin Status */}
      <Card variant={canSpin() ? "gradient-border" : "default"}>
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className={`p-3 rounded-full ${canSpin() ? 'bg-green-500' : 'bg-gray-600'}`}>
              <Clock className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="font-semibold text-text">
                {canSpin() ? 'Ready to Spin!' : 'Spin Used Today'}
              </h3>
              <p className="text-sm text-muted">
                {canSpin() 
                  ? 'You can spin the wheel now and win amazing prizes!'
                  : `Next spin available in ${timeUntilNextSpin()}`
                }
              </p>
            </div>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold text-text">{userData.spinAttempts}</div>
            <div className="text-sm text-muted">total spins</div>
          </div>
        </div>
      </Card>

      {/* Spin Wheel */}
      <Card className="text-center">
        <div className="space-y-6">
          <div>
            <h2 className="heading text-text mb-2">Try Your Luck!</h2>
            <p className="text-muted">
              Spin the wheel and win bonus tokens, NFT badges, or exclusive access
            </p>
          </div>
          <SpinWheel onSpin={handleSpin} disabled={!canSpin()} />
          {!canSpin() && (
            <div className="p-4 bg-gray-800 rounded-lg">
              <p className="text-muted mb-2">You've already spun today!</p>
              <p className="text-sm text-accent">
                Come back in {timeUntilNextSpin()} for another chance to win
              </p>
            </div>
          )}
        </div>
      </Card>

      {/* Spin Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <div className="text-center">
            <Target className="w-8 h-8 text-primary mx-auto mb-3" />
            <div className="text-2xl font-bold text-text">{userData.spinAttempts}</div>
            <div className="text-sm text-muted">Total Spins</div>
          </div>
        </Card>
        
        <Card>
          <div className="text-center">
            <Gift className="w-8 h-8 text-green-500 mx-auto mb-3" />
            <div className="text-2xl font-bold text-text">
              {Math.floor(userData.spinAttempts * 0.8)}
            </div>
            <div className="text-sm text-muted">Prizes Won</div>
          </div>
        </Card>
        
        <Card>
          <div className="text-center">
            <Star className="w-8 h-8 text-yellow-500 mx-auto mb-3" />
            <div className="text-2xl font-bold text-text">
              {userData.spinAttempts * 100}
            </div>
            <div className="text-sm text-muted">Points Earned</div>
          </div>
        </Card>
      </div>

      {/* Possible Rewards */}
      <Card>
        <h3 className="heading text-text mb-6">Possible Rewards</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="p-4 border border-blue-500 rounded-lg text-center bg-blue-500/10">
            <Coins className="w-8 h-8 text-blue-500 mx-auto mb-2" />
            <h4 className="font-semibold text-text">Bonus Tokens</h4>
            <p className="text-sm text-muted">Extra 5-20% allocation for presale</p>
            <div className="text-xs text-blue-500 mt-2">30% chance</div>
          </div>
          
          <div className="p-4 border border-purple-500 rounded-lg text-center bg-purple-500/10">
            <Trophy className="w-8 h-8 text-purple-500 mx-auto mb-2" />
            <h4 className="font-semibold text-text">NFT Badge</h4>
            <p className="text-sm text-muted">Exclusive collectible badge</p>
            <div className="text-xs text-purple-500 mt-2">15% chance</div>
          </div>
          
          <div className="p-4 border border-yellow-500 rounded-lg text-center bg-yellow-500/10">
            <Star className="w-8 h-8 text-yellow-500 mx-auto mb-2" />
            <h4 className="font-semibold text-text">Early Access</h4>
            <p className="text-sm text-muted">VIP priority presale access</p>
            <div className="text-xs text-yellow-500 mt-2">20% chance</div>
          </div>
          
          <div className="p-4 border border-green-500 rounded-lg text-center bg-green-500/10">
            <Gift className="w-8 h-8 text-green-500 mx-auto mb-2" />
            <h4 className="font-semibold text-text">Free Spin</h4>
            <p className="text-sm text-muted">Another chance to win today</p>
            <div className="text-xs text-green-500 mt-2">10% chance</div>
          </div>
          
          <div className="p-4 border border-red-500 rounded-lg text-center bg-red-500/10">
            <Target className="w-8 h-8 text-red-500 mx-auto mb-2" />
            <h4 className="font-semibold text-text">Staking Bonus</h4>
            <p className="text-sm text-muted">Enhanced staking rewards</p>
            <div className="text-xs text-red-500 mt-2">15% chance</div>
          </div>
          
          <div className="p-4 border border-pink-500 rounded-lg text-center bg-pink-500/10">
            <Gift className="w-8 h-8 text-pink-500 mx-auto mb-2" />
            <h4 className="font-semibold text-text">Raffle Tickets</h4>
            <p className="text-sm text-muted">Entry to exclusive grand prize draws</p>
            <div className="text-xs text-pink-500 mt-2">10% chance</div>
          </div>
        </div>
      </Card>

      {/* Today's Winners */}
      <Card>
        <h3 className="heading text-text mb-4">Today's Lucky Winners</h3>
        <div className="space-y-3">
          {[
            { address: 'CryptoKing...abc', prize: 'NFT Badge', time: '2 hours ago' },
            { address: 'TokenMaster...def', prize: 'Bonus Tokens', time: '4 hours ago' },
            { address: 'SolanaQueen...ghi', prize: 'Early Access', time: '6 hours ago' },
            { address: 'HODLer...jkl', prize: 'Free Spin', time: '8 hours ago' },
          ].map((winner, index) => (
            <div key={index} className="flex items-center justify-between p-3 bg-gray-800 rounded-lg">
              <div className="flex items-center space-x-3">
                <Gift className="w-5 h-5 text-green-500" />
                <div>
                  <div className="font-medium text-text">{winner.address}</div>
                  <div className="text-sm text-muted">Won: {winner.prize}</div>
                </div>
              </div>
              <div className="text-sm text-muted">{winner.time}</div>
            </div>
          ))}
        </div>
      </Card>

      {/* Result Modal */}
      <Modal isOpen={showResult} onClose={closeModal} title="🎉 Congratulations!">
        {lastPrize && (
          <div className="text-center space-y-4">
            <div className="p-6 bg-gradient-to-br from-primary/20 to-accent/20 rounded-lg">
              <lastPrize.icon className="w-16 h-16 mx-auto text-primary mb-4" />
              <h3 className="text-xl font-bold text-text mb-2">You won:</h3>
              <p className="text-2xl font-bold text-accent">{lastPrize.label}</p>
            </div>
            
            <div className="space-y-2">
              <p className="text-sm text-muted">
                Your reward has been added to your account and will be available during the presale.
              </p>
              <p className="text-sm text-accent">
                You also earned 100 leaderboard points!
              </p>
            </div>
            
            <div className="flex space-x-3">
              <Button onClick={closeModal} variant="primary" className="flex-1">
                Awesome!
              </Button>
              <Button variant="outline" className="flex-1">
                Share Win
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}