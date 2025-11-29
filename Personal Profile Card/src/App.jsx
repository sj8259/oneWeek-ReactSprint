import React from 'react'
import ProfileCard from './components/ProfileCard'

export default function App() {
  const user = {
    name: 'Alex Morgan',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=800&q=80&auto=format&fit=crop&ixlib=rb-4.0.3&s=ef5e7a8f6b3f9d8a3c7c8b6b1b2a1a2c',
    bio: 'Frontend developer passionate about accessible UI, performance, and clean code. Loves coffee and hiking.'
  }

  return (
    <div className="app-root">
      <h1>Personal Profile Card</h1>
      <ProfileCard name={user.name} avatar={user.avatar} bio={user.bio} />
    </div>
  )
}
