import { createContext, useContext, useState } from 'react'
import { v4 as uuid } from 'uuid'

const AppContext = createContext()

export const useApp = () => useContext(AppContext)

export function AppProvider({ children }) {
  const [issues, setIssues] = useState([])
  const [bannedUsers, setBannedUsers] = useState([])

  const reportIssue = (data) => {
    setIssues([...issues, {
      id: uuid(),
      ...data,
      status: 'Reported',
      flagged: 0,
      hidden: false,
      logs: [{ status: 'Reported', time: new Date().toISOString() }]
    }])
  }

  const updateStatus = (id, newStatus) => {
    setIssues(prev =>
      prev.map(i =>
        i.id === id ? {
          ...i,
          status: newStatus,
          logs: [...i.logs, { status: newStatus, time: new Date().toISOString() }]
        } : i))
  }

  const flagIssue = (id) => {
    setIssues(prev => prev.map(i =>
      i.id === id
        ? { ...i, flagged: i.flagged + 1, hidden: (i.flagged + 1 >= 3) }
        : i
    ))
  }

  const banUser = (email) => {
    setBannedUsers([...bannedUsers, email])
  }

  return (
    <AppContext.Provider value={{
      issues,
      reportIssue,
      updateStatus,
      flagIssue,
      bannedUsers,
      banUser
    }}>
      {children}
    </AppContext.Provider>
  )
}
