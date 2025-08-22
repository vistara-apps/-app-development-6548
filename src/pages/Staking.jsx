import React, { useState } from 'react'
import { Card } from '../components/Card'
import { Button } from '../components/Button'
import { Modal } from '../components/Modal'
import { usePresaleData } from '../hooks/usePresaleData'
import { useUserData } from '../hooks/useUserData'
import { useWallet } from '../contexts/WalletContext'
import { Lock, Unlock, TrendingUp, Star, Crown, Shield, Zap } from 'lucide-react'

export const Staking = () => {
  const { presaleData } = usePresaleData()
  const { userData } = useUserData()
  const { connected, balance } = useWallet()
  const [selectedTier, setSelectedTier] = useState(null)
  const [showStake, setShowStake] = useState(false)
  const [stakeAmount, setStakeAmount] = useState('')
  const [userStaked] = useState(500) // Mock user stake

  const handleStake = (tier) => {
    if (!connected) {
      alert('Please connect your wallet first')
      return
    }
    setSelectedTier(tier)
    setShowStake(true)
  }

  const confirmStake = () => {
    alert(`Successfully staked ${stakeAmount} SPP tokens in ${selectedTier.name} tier!`)
    setShowStake(false)
    setStakeAmount('')
    setSelectedTier(null)
  }

  const getCurrentTier = () => {
    const tiers = [...presaleData.stakingTiersConfig].reverse()
    return tiers.find(tier => userStaked >= tier.minStakeAmount) || presaleData.stakingTiersConfig[0]
  }

  const currentTier = getCurrentTier()

  const getTierIcon = (tierId) => {
    switch(tierId) {
      case 1: return Shield
      case 2: return Star
      case 3: return TrendingUp
      case 4: return Crown
      default: return Lock
    }
  }

  const getTierColor = (tierId) => {
    switch(tierId) {
      case 1: return 'text-gray-500'
      case 2: return 'text-blue-500'
      case 3: return 'text-yellow-500'
      case 4: return 'text-purple-500'
      default: return 'text-gray-500'
    }
  }

  return (
    <div className="space-y-6">
      <div className="mb-8">
        <h1 className="display text-text mb-2">Staking Tiers</h1>
        <p className="body text-muted">
          Stake SPP tokens to unlock exclusive benefits, bonuses, and priority access
        </p>
      </div>

      {/* Current Status */}
      <Card variant="gradient-border">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="p-3 bg-primary rounded-full">
                {React.createElement(getTierIcon(currentTier.tierId), { 
                  className: "w-6 h-6 text-white" 
                })}
              </div>
              <div>
                <h3 className="heading text-text">Your Staking Status</h3>
                <p className="text-muted">Currently in {currentTier.name} tier</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Star className="w-5 h-5 text-yellow-500" />
              <span className="font-medium text-text">{currentTier.name} Tier</span>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="text-center p-3 bg-gray-800 rounded-lg">
              <div className="text-2xl font-bold text-text">{userStaked.toLocaleString()}</div>
              <div className="text-sm text-muted">SPP Staked</div>
            </div>
            <div className="text-center p-3 bg-gray-800 rounded-lg">
              <div className="text-2xl font-bold text-accent">{currentTier.bonusPercentage}%</div>
              <div className="text-sm text-muted">Bonus Rate</div>
            </div>
            <div className="text-center p-3 bg-gray-800 rounded-lg">
              <div className="text-2xl font-bold text-primary">VIP</div>
              <div className="text-sm text-muted">Access Level</div>
            </div>
            <div className="text-center p-3 bg-gray-800 rounded-lg">
              <div className="text-2xl font-bold text-green-500">${balance.SPP * 0.15}</div>
              <div className="text-sm text-muted">Est. Value</div>
            </div>
          </div>
        </div>
      </Card>

      {/* Staking Tiers */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {presaleData.stakingTiersConfig.map((tier, index) => {
          const isActive = userStaked >= tier.minStakeAmount
          const isCurrent = currentTier.tierId === tier.tierId
          const TierIcon = getTierIcon(tier.tierId)
          
          return (
            <Card 
              key={tier.tierId}
              variant={isCurrent ? 'gradient-border' : 'default'}
              className={`relative transition-all hover:border-primary/50 ${
                isActive ? 'ring-2 ring-primary/30' : ''
              }`}
            >
              {isCurrent && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <span className="bg-primary text-white px-3 py-1 rounded-full text-xs font-medium">
                    Current Tier
                  </span>
                </div>
              )}
              
              <div className="text-center space-y-4">
                <div className="space-y-3">
                  <div className={`w-16 h-16 mx-auto rounded-full bg-gray-800 flex items-center justify-center ${
                    isActive ? 'ring-2 ring-primary' : ''
                  }`}>
                    <TierIcon className={`w-8 h-8 ${getTierColor(tier.tierId)}`} />
                  </div>
                  
                  <div>
                    <h3 className="text-xl font-bold text-text">{tier.name}</h3>
                    <div className="text-3xl font-bold text-primary">
                      {tier.bonusPercentage}%
                    </div>
                    <div className="text-sm text-muted">Bonus Rate</div>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <div className="text-lg font-semibold text-text">
                    {tier.minStakeAmount.toLocaleString()} SPP
                  </div>
                  <div className="text-sm text-muted">Minimum Stake</div>
                </div>
                
                <div className="space-y-2 text-sm">
                  {tier.benefits?.map((benefit, idx) => (
                    <div key={idx} className="flex items-center space-x-2 text-muted">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                      <span>{benefit}</span>
                    </div>
                  ))}
                </div>
                
                <Button
                  onClick={() => handleStake(tier)}
                  variant={isCurrent ? 'primary' : isActive ? 'secondary' : 'outline'}
                  className="w-full"
                  disabled={!connected}
                >
                  {isActive ? 'Increase Stake' : 'Stake Now'}
                </Button>
              </div>
            </Card>
          )
        })}
      </div>

      {/* Benefits Comparison */}
      <Card>
        <h3 className="heading text-text mb-6">Tier Benefits Comparison</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-700">
                <th className="text-left p-3 text-text">Feature</th>
                {presaleData.stakingTiersConfig.map(tier => (
                  <th key={tier.tierId} className="text-center p-3 text-text">
                    {tier.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="text-sm">
              <tr className="border-b border-gray-800">
                <td className="p-3 text-muted">Bonus Percentage</td>
                {presaleData.stakingTiersConfig.map(tier => (
                  <td key={tier.tierId} className="text-center p-3 text-text font-medium">
                    {tier.bonusPercentage}%
                  </td>
                ))}
              </tr>
              <tr className="border-b border-gray-800">
                <td className="p-3 text-muted">Priority Access</td>
                {presaleData.stakingTiersConfig.map(tier => (
                  <td key={tier.tierId} className="text-center p-3">
                    {tier.tierId >= 2 ? (
                      <Zap className="w-4 h-4 text-green-500 mx-auto" />
                    ) : (
                      <span className="text-gray-500">-</span>
                    )}
                  </td>
                ))}
              </tr>
              <tr className="border-b border-gray-800">
                <td className="p-3 text-muted">NFT Badges</td>
                {presaleData.stakingTiersConfig.map(tier => (
                  <td key={tier.tierId} className="text-center p-3">
                    {tier.tierId >= 2 ? (
                      <Star className="w-4 h-4 text-yellow-500 mx-auto" />
                    ) : (
                      <span className="text-gray-500">-</span>
                    )}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-3 text-muted">Exclusive Access</td>
                {presaleData.stakingTiersConfig.map(tier => (
                  <td key={tier.tierId} className="text-center p-3">
                    {tier.tierId >= 3 ? (
                      <Crown className="w-4 h-4 text-purple-500 mx-auto" />
                    ) : (
                      <span className="text-gray-500">-</span>
                    )}
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </Card>

      {/* Staking Rewards Calculator */}
      <Card>
        <h3 className="heading text-text mb-6">Rewards Calculator</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-text mb-2">
              Stake Amount (SPP)
            </label>
            <input
              type="number"
              placeholder="1000"
              className="w-full p-3 bg-bg border border-gray-600 rounded-md text-text"
              onChange={(e) => {
                const value = e.target.value
                // Calculate rewards based on staking amount
              }}
            />
          </div>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-muted">Estimated Monthly Rewards:</span>
              <span className="text-text font-medium">125 SPP</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted">Annual Percentage Yield:</span>
              <span className="text-green-500 font-medium">15% APY</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted">Presale Bonus:</span>
              <span className="text-primary font-medium">+{currentTier.bonusPercentage}%</span>
            </div>
          </div>
        </div>
      </Card>

      {/* Stake Modal */}
      <Modal isOpen={showStake} onClose={() => setShowStake(false)} title={`Stake for ${selectedTier?.name} Tier`}>
        {selectedTier && (
          <div className="space-y-6">
            <div className="text-center p-4 bg-gray-800 rounded-lg">
              <div className="flex items-center justify-center space-x-2 mb-3">
                {React.createElement(getTierIcon(selectedTier.tierId), { 
                  className: `w-8 h-8 ${getTierColor(selectedTier.tierId)}` 
                })}
                <h4 className="font-semibold text-text">{selectedTier.name} Tier</h4>
              </div>
              
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <div className="text-lg font-bold text-primary">
                    {selectedTier.bonusPercentage}%
                  </div>
                  <div className="text-muted">Bonus Rate</div>
                </div>
                <div>
                  <div className="text-lg font-bold text-text">
                    {selectedTier.minStakeAmount.toLocaleString()}
                  </div>
                  <div className="text-muted">Min. Stake</div>
                </div>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-text mb-2">
                Stake Amount (SPP)
              </label>
              <input
                type="number"
                value={stakeAmount}
                onChange={(e) => setStakeAmount(e.target.value)}
                placeholder={selectedTier.minStakeAmount.toString()}
                min={selectedTier.minStakeAmount}
                className="w-full p-3 bg-bg border border-gray-600 rounded-md text-text"
              />
              <div className="mt-2 text-sm text-muted">
                Available: {balance.SPP} SPP
              </div>
            </div>

            {stakeAmount && (
              <div className="p-4 bg-gray-800 rounded-lg">
                <h5 className="font-medium text-text mb-2">Staking Summary</h5>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted">Stake Amount:</span>
                    <span className="text-text">{stakeAmount} SPP</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted">Monthly Rewards:</span>
                    <span className="text-green-500">~{(parseFloat(stakeAmount) * 0.01).toFixed(1)} SPP</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted">Presale Bonus:</span>
                    <span className="text-primary">+{selectedTier.bonusPercentage}%</span>
                  </div>
                </div>
              </div>
            )}

            <div className="flex space-x-3">
              <Button 
                onClick={() => setShowStake(false)} 
                variant="outline" 
                className="flex-1"
              >
                Cancel
              </Button>
              <Button 
                onClick={confirmStake} 
                variant="primary" 
                className="flex-1"
                disabled={!stakeAmount || parseFloat(stakeAmount) < selectedTier.minStakeAmount}
              >
                Confirm Stake
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}