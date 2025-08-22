import { useState, useEffect } from 'react'

export const useUserData = () => {
  const [userData, setUserData] = useState(() => {
    // Try to load from localStorage
    const saved = localStorage.getItem('solana-presale-pro-user')
    if (saved) {
      return JSON.parse(saved)
    }
    
    return {
      userId: 'user123',
      walletAddress: 'Demo123...xyz',
      referralCode: 'SPP' + Math.random().toString(36).substring(2, 8).toUpperCase(),
      leaderboardScore: 2450,
      spinAttempts: 3,
      earnedNFTs: ['elite_participant', 'early_adopter'],
      stakingHistory: [],
      joinedAt: new Date().toISOString(),
      lastSpinDate: null,
      totalReferrals: 12,
      contributions: []
    }
  })

  // Save to localStorage whenever userData changes
  useEffect(() => {
    localStorage.setItem('solana-presale-pro-user', JSON.stringify(userData))
  }, [userData])

  const updateUserData = (updates) => {
    setUserData(prev => ({ ...prev, ...updates }))
  }

  const canSpin = () => {
    const today = new Date().toDateString()
    const lastSpin = userData.lastSpinDate ? new Date(userData.lastSpinDate).toDateString() : null
    return lastSpin !== today
  }

  const recordSpin = (prize) => {
    const newScore = userData.leaderboardScore + 100
    let newNFTs = [...userData.earnedNFTs]
    
    // Award NFT badge if prize is NFT
    if (prize.value === 'nft_badge' && !newNFTs.includes('spin_winner')) {
      newNFTs.push('spin_winner')
    }
    
    updateUserData({
      lastSpinDate: new Date().toISOString(),
      leaderboardScore: newScore,
      earnedNFTs: newNFTs,
      spinAttempts: userData.spinAttempts + 1
    })
  }

  const addContribution = (amount, token, tokensReceived) => {
    const contribution = {
      id: Date.now(),
      amount,
      token,
      tokensReceived,
      timestamp: new Date().toISOString()
    }
    
    updateUserData({
      contributions: [...userData.contributions, contribution],
      leaderboardScore: userData.leaderboardScore + (amount * 10) // 10 points per dollar
    })
  }

  return {
    userData,
    updateUserData,
    canSpin,
    recordSpin,
    addContribution
  }
}