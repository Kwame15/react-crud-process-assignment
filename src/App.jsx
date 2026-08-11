import { useState } from 'react'
import './App.css'

const initialUsers = [
  { id: 1, name: 'Alice King', email: 'alice@example.com', role: 'Admin' },
  { id: 2, name: 'Michael Lee', email: 'michael@example.com', role: 'Editor' },
]

function App() {
  const [users, setUsers] = useState(initialUsers)
  const [form, setForm] = useState({ name: '', email: '', role: '' })
  const [editingId, setEditingId] = useState(null)

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const resetForm = () => {
    setForm({ name: '', email: '', role: '' })
    setEditingId(null)
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    if (!form.name || !form.email || !form.role) {
      return
    }

    if (editingId !== null) {
      setUsers((current) =>
        current.map((user) =>
          user.id === editingId ? { ...user, ...form } : user,
        ),
      )
    } else {
      setUsers((current) => [
        ...current,
        { id: Date.now(), name: form.name.trim(), email: form.email.trim(), role: form.role.trim() },
      ])
    }

    resetForm()
  }

  const handleEdit = (user) => {
    setForm({ name: user.name, email: user.email, role: user.role })
    setEditingId(user.id)
  }

  const handleDelete = (id) => {
    setUsers((current) => current.filter((user) => user.id !== id))
    if (editingId === id) {
      resetForm()
    }
  }

  return (
    <div className="app-shell">
      <header className="app-header">
        <div>
          <p className="eyebrow">React CRUD App</p>
          <h1>User management</h1>
          <p className="subtitle">Create, read, update, and delete users in a simple React interface.</p>
        </div>
        <div className="header-meta">{users.length} record{users.length === 1 ? '' : 's'}</div>
      </header>

      <main className="app-main">
        <section className="panel form-panel">
          <h2>{editingId !== null ? 'Edit user' : 'Add new user'}</h2>
          <form onSubmit={handleSubmit} className="user-form">
            <label>
              Name
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Enter a name"
              />
            </label>
            <label>
              Email
              <input
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                placeholder="Enter an email"
              />
            </label>
            <label>
              Role
              <input
                name="role"
                value={form.role}
                onChange={handleChange}
                placeholder="Enter a role"
              />
            </label>
            <div className="form-actions">
              <button type="submit" className="button primary">
                {editingId !== null ? 'Update user' : 'Create user'}
              </button>
              <button type="button" className="button secondary" onClick={resetForm}>
                Clear
              </button>
            </div>
          </form>
        </section>

        <section className="panel list-panel">
          <div className="panel-header">
            <h2>User list</h2>
            <p>View and manage existing users.</p>
          </div>

          {users.length > 0 ? (
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Role</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((user) => (
                    <tr key={user.id}>
                      <td>{user.name}</td>
                      <td>{user.email}</td>
                      <td>{user.role}</td>
                      <td className="actions-cell">
                        <button className="button small" onClick={() => handleEdit(user)}>
                          Edit
                        </button>
                        <button className="button danger small" onClick={() => handleDelete(user.id)}>
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="empty-state">No users available. Add one using the form.</p>
          )}
        </section>
      </main>
    </div>
  )
}

export default App
