import React from 'react'
import { Routes, Route } from 'react-router-dom'
import { AppShell } from './components/AppShell'
import { Dashboard } from './pages/Dashboard'
import { Leaderboard } from './pages/Leaderboard'
import { DailySpin } from './pages/DailySpin'
import { Presale } from './pages/Presale'
import { Staking } from './pages/Staking'
import { Profile } from './pages/Profile'

function App() {
  return (
    <AppShell>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/leaderboard" element={<Leaderboard />} />
        <Route path="/daily-spin" element={<DailySpin />} />
        <Route path="/presale" element={<Presale />} />
        <Route path="/staking" element={<Staking />} />
        <Route path="/profile" element={<Profile />} />
      </Routes>
    </AppShell>
  )
}

export default App