import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { AuthProvider } from './contexts/AuthContext'
import { App } from './App'
import './index.css'
import { TaskProvider } from './contexts/TaskContext'
import { CategoryProvider } from './contexts/CategoryContext'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
      <TaskProvider>
        <CategoryProvider>
          <App />
        </CategoryProvider>
      </TaskProvider>
    </AuthProvider>
  </StrictMode>,
)
