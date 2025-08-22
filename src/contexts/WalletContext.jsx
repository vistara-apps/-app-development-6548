import React, { createContext, useContext, useState, useCallback, useEffect } from 'react'

const WalletContext = createContext()

export const useWallet = () => {
  const context = useContext(WalletContext)
  if (!context) {
    throw new Error('useWallet must be used within a WalletProvider')
  }
  return context
}

// Mock wallet addresses for demo
const DEMO_WALLETS = [
  'Phantom7x...Demo123',
  'Solflare9x...Demo456', 
  'Glow2x...Demo789',
  'Backpack5x...DemoABC'
]

export const WalletProvider = ({ children }) => {
  const [wallet, setWallet] = useState(null)
  const [connected, setConnected] = useState(false)
  const [connecting, setConnecting] = useState(false)
  const [balance, setBalance] = useState({ SOL: 0, USDC: 0, SPP: 0 })

  // Simulate balance updates
  useEffect(() => {
    if (connected) {
      setBalance({
        SOL: 12.45,
        USDC: 1250.00,
        SPP: 500
      })
    }
  }, [connected])

  const connect = useCallback(async () => {
    try {
      setConnecting(true)
      
      // Simulate connection delay
      await new Promise(resolve => setTimeout(resolve, 1500))
      
      // Check if real Phantom wallet is available
      if (window.solana && window.solana.isPhantom) {
        try {
          const response = await window.solana.connect()
          setWallet({
            publicKey: response.publicKey.toString(),
            address: response.publicKey.toString(),
            provider: 'phantom'
          })
        } catch (error) {
          // Fall back to demo wallet if real wallet connection fails
          const demoAddress = DEMO_WALLETS[Math.floor(Math.random() * DEMO_WALLETS.length)]
          setWallet({
            publicKey: demoAddress,
            address: demoAddress,
            provider: 'demo'
          })
        }
      } else {
        // Use demo wallet
        const demoAddress = DEMO_WALLETS[Math.floor(Math.random() * DEMO_WALLETS.length)]
        setWallet({
          publicKey: demoAddress,
          address: demoAddress,
          provider: 'demo'
        })
      }
      
      setConnected(true)
    } catch (error) {
      console.error('Wallet connection failed:', error)
    } finally {
      setConnecting(false)
    }
  }, [])

  const disconnect = useCallback(async () => {
    try {
      if (window.solana && window.solana.isPhantom && wallet?.provider === 'phantom') {
        await window.solana.disconnect()
      }
    } catch (error) {
      console.error('Wallet disconnect failed:', error)
    } finally {
      setWallet(null)
      setConnected(false)
      setBalance({ SOL: 0, USDC: 0, SPP: 0 })
    }
  }, [wallet])

  // Mock transaction function
  const sendTransaction = useCallback(async (to, amount, token = 'SOL') => {
    if (!connected) throw new Error('Wallet not connected')
    
    // Simulate transaction
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    return {
      signature: `mock_tx_${Date.now()}_${Math.random().toString(36).substring(7)}`,
      success: true
    }
  }, [connected])

  const value = {
    wallet,
    connected,
    connecting,
    balance,
    connect,
    disconnect,
    sendTransaction
  }

  return (
    <WalletContext.Provider value={value}>
      {children}
    </WalletContext.Provider>
  )
}