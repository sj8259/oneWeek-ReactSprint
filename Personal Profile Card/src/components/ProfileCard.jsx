import React from 'react'

export default function ProfileCard({ name, avatar, bio }) {
  return (
    <div className="profile-card">
      <img className="avatar" src={avatar} alt={`${name} avatar`} />
      <div className="profile-info">
        <h2 className="profile-name">{name}</h2>
        <p className="profile-bio">{bio}</p>
      </div>
    </div>
  )
}
