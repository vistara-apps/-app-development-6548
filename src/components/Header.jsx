import React, { useState } from 'react'
import { Button } from './Button'
import { Modal } from './Modal'
import { useWallet } from '../contexts/WalletContext'
import { Wallet, Bell, Copy, ExternalLink } from 'lucide-react'

export const Header = () => {
  const { wallet, connected, connecting, connect, disconnect, balance } = useWallet()
  const [showWalletModal, setShowWalletModal] = useState(false)

  const copyAddress = () => {
    if (wallet?.address) {
      navigator.clipboard.writeText(wallet.address)
      alert('Address copied to clipboard!')
    }
  }

  const openExplorer = () => {
    if (wallet?.address) {
      window.open(`https://explorer.solana.com/address/${wallet.address}`, '_blank')
    }
  }

  return (
    <>
      <header className="bg-surface border-b border-gray-800 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <h1 className="text-xl font-semibold text-text">Solana Presale Pro</h1>
            {connected && (
              <div className="flex items-center space-x-4 text-sm">
                <div className="flex items-center space-x-2">
                  <span className="text-muted">SOL:</span>
                  <span className="text-text font-medium">{balance.SOL}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-muted">USDC:</span>
                  <span className="text-text font-medium">${balance.USDC}</span>
                </div>
              </div>
            )}
          </div>
          
          <div className="flex items-center space-x-4">
            <Button variant="outline" size="sm">
              <Bell className="w-4 h-4" />
            </Button>
            
            {connected ? (
              <div className="flex items-center space-x-2">
                <Button 
                  onClick={() => setShowWalletModal(true)}
                  variant="outline" 
                  size="sm"
                  className="flex items-center space-x-2"
                >
                  <Wallet className="w-4 h-4" />
                  <span className="text-sm">
                    {wallet?.address?.slice(0, 6)}...{wallet?.address?.slice(-4)}
                  </span>
                </Button>
              </div>
            ) : (
              <Button 
                onClick={connect} 
                disabled={connecting}
                variant="primary"
                size="sm"
              >
                <Wallet className="w-4 h-4 mr-2" />
                {connecting ? 'Connecting...' : 'Connect Wallet'}
              </Button>
            )}
          </div>
        </div>
      </header>

      {/* Wallet Details Modal */}
      <Modal 
        isOpen={showWalletModal} 
        onClose={() => setShowWalletModal(false)} 
        title="Wallet Details"
      >
        <div className="space-y-6">
          <div className="text-center">
            <Wallet className="w-12 h-12 mx-auto mb-3 text-primary" />
            <h3 className="text-lg font-semibold text-text mb-1">
              {wallet?.provider === 'phantom' ? 'Phantom Wallet' : 'Demo Wallet'}
            </h3>
            <p className="text-sm text-muted">Connected and ready</p>
          </div>

          <div className="space-y-3">
            <div className="p-3 bg-gray-800 rounded-lg">
              <div className="text-sm text-muted mb-1">Wallet Address</div>
              <div className="font-mono text-text text-sm break-all">
                {wallet?.address}
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div className="text-center p-3 bg-gray-800 rounded-lg">
                <div className="text-lg font-bold text-text">{balance.SOL}</div>
                <div className="text-sm text-muted">SOL</div>
              </div>
              <div className="text-center p-3 bg-gray-800 rounded-lg">
                <div className="text-lg font-bold text-text">${balance.USDC}</div>
                <div className="text-sm text-muted">USDC</div>
              </div>
              <div className="text-center p-3 bg-gray-800 rounded-lg">
                <div className="text-lg font-bold text-text">{balance.SPP}</div>
                <div className="text-sm text-muted">SPP</div>
              </div>
            </div>
          </div>

          <div className="flex space-x-3">
            <Button onClick={copyAddress} variant="outline" className="flex-1">
              <Copy className="w-4 h-4 mr-2" />
              Copy Address
            </Button>
            <Button onClick={openExplorer} variant="outline" className="flex-1">
              <ExternalLink className="w-4 h-4 mr-2" />
              View on Explorer
            </Button>
          </div>

          <Button onClick={disconnect} variant="outline" className="w-full">
            Disconnect Wallet
          </Button>
        </div>
      </Modal>
    </>
  )
}