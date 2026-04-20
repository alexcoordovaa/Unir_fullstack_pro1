import { createContext, useContext } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage'
import { users } from '../mocks/users'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useLocalStorage('rdp_user', null)

  const login = (username, password) => {
    const found = users.find(
      (u) => u.username === username && u.password === password
    )
    if (found) {
      const { password: _pw, ...safeUser } = found
      setCurrentUser(safeUser)
      return true
    }
    return false
  }

  const logout = () => {
    setCurrentUser(null)
  }

  return (
    <AuthContext.Provider value={{ currentUser, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth debe usarse dentro de AuthProvider')
  return ctx
}
