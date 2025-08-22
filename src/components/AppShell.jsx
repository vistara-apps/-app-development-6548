import React from 'react'
import { Sidebar } from './Sidebar'
import { Header } from './Header'

export const AppShell = ({ children, variant = 'default' }) => {
  return (
    <div className="min-h-screen bg-bg flex">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Header />
        <main className="flex-1 p-6">
          <div className="max-w-7xl mx-auto">
            {children}
          </div>
        </main>
      </div>
    </div>
  )
}