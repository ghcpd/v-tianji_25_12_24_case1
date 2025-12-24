import React, { useState } from 'react'

function UserProfile({ userId }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(false)

  const fetchUser = async () => {
    setLoading(true)
    try {
      const response = await fetch(`/api/users/${userId}`)
      const data = await response.json()
      setUser(data)
    } catch (error) {
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  React.useEffect(() => {
    if (userId) {
      fetchUser()
    }
  }, [userId])

  if (loading) {
    return <div>Loading</div>
  }

  if (!user) {
    return <div>Not found</div>
  }

  return (
    <div className="user-profile">
      <h3>{user.name}</h3>
      <p>{user.email}</p>
      <img src={user.avatar} />
    </div>
  )
}

export default UserProfile

