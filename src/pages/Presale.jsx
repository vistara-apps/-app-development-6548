import React, { useState, useEffect } from 'react'
import { Card } from '../components/Card'
import { Button } from '../components/Button'
import { ProgressBar } from '../components/ProgressBar'
import { Modal } from '../components/Modal'
import { usePresaleData } from '../hooks/usePresaleData'
import { useUserData } from '../hooks/useUserData'
import { useWallet } from '../contexts/WalletContext'
import { Coins, TrendingUp, Users, Clock, DollarSign, Shield, Zap, Check } from 'lucide-react'

export const Presale = () => {
  const { presaleData } = usePresaleData()
  const { userData, addContribution } = useUserData()
  const { connected, balance, sendTransaction } = useWallet()
  const [showPurchase, setShowPurchase] = useState(false)
  const [amount, setAmount] = useState('')
  const [paymentToken, setPaymentToken] = useState('USDC')
  const [purchasing, setPurchasing] = useState(false)
  const [purchaseSuccess, setPurchaseSuccess] = useState(false)

  const progress = (presaleData.raisedAmountUSD / presaleData.hardCap) * 100
  const timeLeft = Math.ceil((new Date(presaleData.endDate) - new Date()) / (1000 * 60 * 60 * 24))
  const tokensForAmount = amount ? (parseFloat(amount) / presaleData.tokenPrice).toFixed(2) : '0'
  
  // Calculate user's bonus based on staking/leaderboard
  const getUserBonus = () => {
    if (userData.leaderboardScore > 5000) return 35
    if (userData.leaderboardScore > 3000) return 20
    if (userData.leaderboardScore > 1000) return 10
    return 5
  }
  
  const userBonus = getUserBonus()
  const bonusTokens = amount ? (parseFloat(tokensForAmount) * userBonus / 100).toFixed(2) : '0'

  const handlePurchase = () => {
    if (!connected) {
      alert('Please connect your wallet first')
      return
    }
    setShowPurchase(true)
  }

  const confirmPurchase = async () => {
    setPurchasing(true)
    try {
      // Simulate transaction
      await sendTransaction('presale_contract', parseFloat(amount), paymentToken)
      
      // Record the contribution
      addContribution(parseFloat(amount), paymentToken, parseFloat(tokensForAmount))
      
      setPurchaseSuccess(true)
      setTimeout(() => {
        setShowPurchase(false)
        setPurchaseSuccess(false)
        setAmount('')
      }, 3000)
    } catch (error) {
      alert('Transaction failed. Please try again.')
    } finally {
      setPurchasing(false)
    }
  }

  return (
    <div className="space-y-6">
      <div className="mb-8">
        <h1 className="display text-text mb-2">{presaleData.tokenSymbol} Token Presale</h1>
        <p className="body text-muted">Secure your allocation in the next generation DeFi platform</p>
      </div>

      {/* Live Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="pulse-glow">
          <div className="flex items-center space-x-3">
            <DollarSign className="w-8 h-8 text-green-500" />
            <div>
              <div className="text-2xl font-bold text-text">
                ${presaleData.raisedAmountUSD.toLocaleString()}
              </div>
              <div className="text-sm text-muted">Raised</div>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center space-x-3">
            <TrendingUp className="w-8 h-8 text-primary" />
            <div>
              <div className="text-2xl font-bold text-text">{progress.toFixed(1)}%</div>
              <div className="text-sm text-muted">Progress</div>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center space-x-3">
            <Users className="w-8 h-8 text-accent" />
            <div>
              <div className="text-2xl font-bold text-text">{presaleData.participantCount.toLocaleString()}</div>
              <div className="text-sm text-muted">Participants</div>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center space-x-3">
            <Clock className="w-8 h-8 text-orange-500" />
            <div>
              <div className="text-2xl font-bold text-text">{timeLeft}</div>
              <div className="text-sm text-muted">Days Left</div>
            </div>
          </div>
        </Card>
      </div>

      {/* User Bonus Info */}
      {connected && (
        <Card variant="gradient-border">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Zap className="w-8 h-8 text-yellow-500" />
              <div>
                <h3 className="font-semibold text-text">Your Exclusive Bonus</h3>
                <p className="text-sm text-muted">Based on your leaderboard ranking and activity</p>
              </div>
            </div>
            <div className="text-right">
              <div className="text-3xl font-bold text-yellow-500">+{userBonus}%</div>
              <div className="text-sm text-muted">Bonus Tokens</div>
            </div>
          </div>
        </Card>
      )}

      {/* Main Presale Card */}
      <Card variant="gradient-border">
        <div className="space-y-6">
          <div className="text-center">
            <h2 className="heading text-text mb-2">Live Presale Progress</h2>
            <p className="text-muted">Join {presaleData.participantCount.toLocaleString()} investors building the future of DeFi</p>
          </div>

          <ProgressBar 
            value={presaleData.raisedAmountUSD} 
            max={presaleData.hardCap}
            variant="animated"
            className="mb-6"
          />

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <div>
              <div className="text-lg font-bold text-text">${presaleData.tokenPrice}</div>
              <div className="text-sm text-muted">Token Price</div>
            </div>
            <div>
              <div className="text-lg font-bold text-text">
                {(presaleData.totalTokensForSale / 1000000).toFixed(1)}M
              </div>
              <div className="text-sm text-muted">Total Supply</div>
            </div>
            <div>
              <div className="text-lg font-bold text-text">
                ${presaleData.softCap.toLocaleString()}
              </div>
              <div className="text-sm text-muted">Soft Cap</div>
            </div>
            <div>
              <div className="text-lg font-bold text-text">
                ${presaleData.hardCap.toLocaleString()}
              </div>
              <div className="text-sm text-muted">Hard Cap</div>
            </div>
          </div>

          <Button 
            onClick={handlePurchase}
            variant="primary" 
            size="lg" 
            className="w-full"
            disabled={!connected}
          >
            <Coins className="w-5 h-5 mr-2" />
            {connected ? 'Buy Tokens Now' : 'Connect Wallet to Participate'}
          </Button>
        </div>
      </Card>

      {/* Token Information & Features */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <h3 className="heading text-text mb-4">Token Details</h3>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-muted">Symbol</span>
              <span className="text-text font-medium">{presaleData.tokenSymbol}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted">Blockchain</span>
              <span className="text-text font-medium">Solana</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted">Token Standard</span>
              <span className="text-text font-medium">SPL Token</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted">Distribution</span>
              <span className="text-text font-medium">Immediate</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted">Vesting</span>
              <span className="text-text font-medium">No Lock-up</span>
            </div>
          </div>
        </Card>

        <Card>
          <h3 className="heading text-text mb-4">Key Features</h3>
          <div className="space-y-3">
            {[
              'Immediate token distribution',
              'No vesting or lock-up periods',
              'Audited smart contracts',
              'Decentralized governance',
              'Yield farming opportunities'
            ].map((feature, index) => (
              <div key={index} className="flex items-center space-x-3">
                <Check className="w-5 h-5 text-green-500" />
                <span className="text-text">{feature}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Security & Trust */}
      <Card>
        <div className="flex items-center space-x-4 mb-4">
          <Shield className="w-8 h-8 text-green-500" />
          <div>
            <h3 className="heading text-text">Security & Trust</h3>
            <p className="text-muted">Your investment is protected by industry-leading security measures</p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="text-center p-4 bg-gray-800 rounded-lg">
            <Shield className="w-6 h-6 text-green-500 mx-auto mb-2" />
            <div className="font-semibold text-text">Smart Contract Audited</div>
            <div className="text-sm text-muted">Verified by leading security firms</div>
          </div>
          <div className="text-center p-4 bg-gray-800 rounded-lg">
            <Users className="w-6 h-6 text-blue-500 mx-auto mb-2" />
            <div className="font-semibold text-text">Community Driven</div>
            <div className="text-sm text-muted">Transparent development process</div>
          </div>
          <div className="text-center p-4 bg-gray-800 rounded-lg">
            <Zap className="w-6 h-6 text-yellow-500 mx-auto mb-2" />
            <div className="font-semibold text-text">Fast & Secure</div>
            <div className="text-sm text-muted">Built on Solana for speed</div>
          </div>
        </div>
      </Card>

      {/* Purchase Modal */}
      <Modal isOpen={showPurchase} onClose={() => setShowPurchase(false)} title="Purchase SPP Tokens">
        {purchaseSuccess ? (
          <div className="text-center space-y-4">
            <Check className="w-16 h-16 text-green-500 mx-auto" />
            <h3 className="text-xl font-bold text-text">Purchase Successful!</h3>
            <p className="text-muted">Your tokens will be distributed immediately to your wallet.</p>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="p-3 bg-gray-800 rounded-lg">
                <div className="text-lg font-bold text-text">{balance.SOL}</div>
                <div className="text-sm text-muted">SOL</div>
              </div>
              <div className="p-3 bg-gray-800 rounded-lg">
                <div className="text-lg font-bold text-text">${balance.USDC}</div>
                <div className="text-sm text-muted">USDC</div>
              </div>
              <div className="p-3 bg-gray-800 rounded-lg">
                <div className="text-lg font-bold text-text">{balance.SPP}</div>
                <div className="text-sm text-muted">SPP</div>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-text mb-2">
                Payment Token
              </label>
              <select 
                value={paymentToken}
                onChange={(e) => setPaymentToken(e.target.value)}
                className="w-full p-3 bg-bg border border-gray-600 rounded-md text-text"
              >
                <option value="USDC">USDC</option>
                <option value="SOL">SOL</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-text mb-2">
                Amount ({paymentToken})
              </label>
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="0.00"
                className="w-full p-3 bg-bg border border-gray-600 rounded-md text-text"
              />
            </div>

            {amount && (
              <div className="space-y-3">
                <div className="p-4 bg-gray-800 rounded-lg space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted">You will receive:</span>
                    <span className="text-text font-medium">
                      {tokensForAmount} {presaleData.tokenSymbol}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted">Bonus tokens (+{userBonus}%):</span>
                    <span className="text-accent font-medium">
                      +{bonusTokens} {presaleData.tokenSymbol}
                    </span>
                  </div>
                  <div className="border-t border-gray-700 pt-2">
                    <div className="flex justify-between">
                      <span className="text-text font-medium">Total tokens:</span>
                      <span className="text-primary font-bold">
                        {(parseFloat(tokensForAmount) + parseFloat(bonusTokens)).toFixed(2)} {presaleData.tokenSymbol}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            <div className="flex space-x-3">
              <Button 
                onClick={() => setShowPurchase(false)} 
                variant="outline" 
                className="flex-1"
                disabled={purchasing}
              >
                Cancel
              </Button>
              <Button 
                onClick={confirmPurchase} 
                variant="primary" 
                className="flex-1"
                disabled={!amount || purchasing}
              >
                {purchasing ? 'Processing...' : 'Confirm Purchase'}
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}