import { useState, useEffect } from 'react'
import './Users.css'

function Users() {
  const [users, setUsers] = useState([])
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [showForm, setShowForm] = useState(false)
  const [newUser, setNewUser] = useState({ name: '', email: '', city: '' })
  const [formErrors, setFormErrors] = useState({})
  const [deleteTarget, setDeleteTarget] = useState(null)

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
    const errors = {}

    if (!newUser.name.trim()) errors.name = 'Name is required'
    if (!newUser.email.trim()) {
      errors.email = 'Email is required'
    } else if (!/\S+@\S+\.\S+/.test(newUser.email)) {
      errors.email = 'Enter a valid email'
    }
    if (!newUser.city.trim()) errors.city = 'City is required'

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors)
      return
    }

    const user = {
      id: Date.now(),
      name: newUser.name,
      email: newUser.email,
      address: { city: newUser.city },
    }

    setUsers([...users, user])
    setNewUser({ name: '', email: '', city: '' })
    setFormErrors({})
    setShowForm(false)
  }

  const confirmDelete = () => {
    setUsers(users.filter((u) => u.id !== deleteTarget.id))
    setDeleteTarget(null)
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
        <button className="add-btn" onClick={() => { setShowForm(!showForm); setFormErrors({}) }}>
          {showForm ? 'Cancel' : '+ Add User'}
        </button>
      </div>

      {showForm && (
        <form className="add-form" onSubmit={handleAdd}>
          <div className="form-field">
            <input
              type="text"
              placeholder="Name"
              value={newUser.name}
              onChange={(e) => setNewUser({ ...newUser, name: e.target.value })}
            />
            {formErrors.name && <span className="field-error">{formErrors.name}</span>}
          </div>
          <div className="form-field">
            <input
              type="text"
              placeholder="Email"
              value={newUser.email}
              onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
            />
            {formErrors.email && <span className="field-error">{formErrors.email}</span>}
          </div>
          <div className="form-field">
            <input
              type="text"
              placeholder="City"
              value={newUser.city}
              onChange={(e) => setNewUser({ ...newUser, city: e.target.value })}
            />
            {formErrors.city && <span className="field-error">{formErrors.city}</span>}
          </div>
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
                  <button className="delete-btn" onClick={() => setDeleteTarget(user)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>

      {deleteTarget && (
        <div className="modal-overlay">
          <div className="modal-box">
            <h3>Confirm Delete</h3>
            <p>Are you sure you want to delete <strong>{deleteTarget.name}</strong>?</p>
            <div className="modal-actions">
              <button className="modal-cancel" onClick={() => setDeleteTarget(null)}>Cancel</button>
              <button className="modal-delete" onClick={confirmDelete}>Delete</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Users
