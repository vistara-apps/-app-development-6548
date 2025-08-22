import { useState, useEffect } from 'react'

export const usePresaleData = () => {
  const [presaleData, setPresaleData] = useState({
    presaleId: 'presale1',
    tokenSymbol: 'SPP',
    tokenContractAddress: 'SPP123TokenContract456789ABC',
    startDate: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(), // Started 7 days ago
    endDate: new Date(Date.now() + 23 * 24 * 60 * 60 * 1000).toISOString(), // Ends in 23 days
    softCap: 500000,
    hardCap: 2000000,
    tokenPrice: 0.15,
    totalTokensForSale: 10000000,
    raisedAmountUSD: 1250000,
    distributionType: 'immediate',
    participantCount: 1247,
    stakingTiersConfig: [
      { 
        tierId: 1, 
        name: 'Bronze', 
        minStakeAmount: 100, 
        bonusPercentage: 5,
        benefits: ['5% bonus tokens', 'Basic priority access']
      },
      { 
        tierId: 2, 
        name: 'Silver', 
        minStakeAmount: 500, 
        bonusPercentage: 10,
        benefits: ['10% bonus tokens', 'Enhanced priority access', 'Silver NFT badge']
      },
      { 
        tierId: 3, 
        name: 'Gold', 
        minStakeAmount: 1000, 
        bonusPercentage: 20,
        benefits: ['20% bonus tokens', 'VIP priority access', 'Gold NFT badge', 'Exclusive Discord channel']
      },
      { 
        tierId: 4, 
        name: 'Diamond', 
        minStakeAmount: 5000, 
        bonusPercentage: 35,
        benefits: ['35% bonus tokens', 'Guaranteed allocation', 'Diamond NFT badge', 'Private community access', 'Early access to future presales']
      }
    ]
  })

  const [leaderboardData, setLeaderboardData] = useState([
    { rank: 1, address: 'CryptoKing...abc', score: 5420, nftBadges: 3, referrals: 28 },
    { rank: 2, address: 'SolanaQueen...def', score: 4890, nftBadges: 2, referrals: 22 },
    { rank: 3, address: 'TokenMaster...ghi', score: 4320, nftBadges: 2, referrals: 18 },
    { rank: 4, address: 'Demo123...xyz', score: 2450, nftBadges: 2, referrals: 12 },
    { rank: 5, address: 'HODLer...jkl', score: 2100, nftBadges: 1, referrals: 8 },
    { rank: 6, address: 'DeFiExplorer...mno', score: 1850, nftBadges: 1, referrals: 6 },
    { rank: 7, address: 'BlockchainPro...pqr', score: 1650, nftBadges: 1, referrals: 4 },
    { rank: 8, address: 'CryptoNewbie...stu', score: 1400, nftBadges: 0, referrals: 2 },
    { rank: 9, address: 'SolanaFan...vwx', score: 1200, nftBadges: 0, referrals: 1 },
    { rank: 10, address: 'InvestorBro...yz1', score: 1000, nftBadges: 0, referrals: 0 }
  ])

  // Simulate live updates to raised amount
  useEffect(() => {
    const interval = setInterval(() => {
      setPresaleData(prev => ({
        ...prev,
        raisedAmountUSD: Math.min(prev.raisedAmountUSD + Math.random() * 500, prev.hardCap),
        participantCount: prev.participantCount + Math.floor(Math.random() * 3)
      }))
    }, 10000) // Update every 10 seconds

    return () => clearInterval(interval)
  }, [])

  return {
    presaleData,
    leaderboardData,
    setPresaleData
  }
}