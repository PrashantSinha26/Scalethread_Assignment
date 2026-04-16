import { useState, useEffect } from 'react'
import './Users.css'

function Users() {
  const [users, setUsers] = useState([])
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [showForm, setShowForm] = useState(false)
  const [newUser, setNewUser] = useState({ name: '', email: '', city: '' })

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then((res) => {
        if (!res.ok) throw new Error('Failed to fetch users')
        return res.json()
      })
      .then((data) => {
        setUsers(data)
        setLoading(false)
      })
      .catch((err) => {
        setError(err.message)
        setLoading(false)
      })
  }, [])

  const handleAdd = (e) => {
    e.preventDefault()
    if (!newUser.name || !newUser.email || !newUser.city) return

    const user = {
      id: Date.now(),
      name: newUser.name,
      email: newUser.email,
      address: { city: newUser.city },
    }

    setUsers([...users, user])
    setNewUser({ name: '', email: '', city: '' })
    setShowForm(false)
  }

  const handleDelete = (id) => {
    setUsers(users.filter((u) => u.id !== id))
  }

  const filtered = users.filter((u) =>
    u.name.toLowerCase().includes(search.toLowerCase())
  )

  if (loading) return <div className="status-msg">Loading users...</div>
  if (error) return <div className="status-msg error-msg">Error: {error}</div>

  return (
    <div className="users-page">
      <div className="users-header">
        <h2>Users</h2>
        <button className="add-btn" onClick={() => setShowForm(!showForm)}>
          {showForm ? 'Cancel' : '+ Add User'}
        </button>
      </div>

      {showForm && (
        <form className="add-form" onSubmit={handleAdd}>
          <input
            type="text"
            placeholder="Name"
            value={newUser.name}
            onChange={(e) => setNewUser({ ...newUser, name: e.target.value })}
          />
          <input
            type="email"
            placeholder="Email"
            value={newUser.email}
            onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
          />
          <input
            type="text"
            placeholder="City"
            value={newUser.city}
            onChange={(e) => setNewUser({ ...newUser, city: e.target.value })}
          />
          <button type="submit">Add</button>
        </form>
      )}

      <input
        type="text"
        className="search-input"
        placeholder="Search by name..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <table className="users-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>City</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {filtered.length === 0 ? (
            <tr><td colSpan="4" style={{ textAlign: 'center' }}>No users found</td></tr>
          ) : (
            filtered.map((user) => (
              <tr key={user.id}>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>{user.address?.city}</td>
                <td>
                  <button className="delete-btn" onClick={() => handleDelete(user.id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  )
}

export default Users
