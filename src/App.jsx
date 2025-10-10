import { BrowserRouter as Router } from 'react-router-dom'
import './App.css'
import AppRoutes from './Routes/AppRoutes'
import { AuthProvider } from './contexts/AuthContext'

function App() {
  return (
    <Router>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </Router>
  )
}

export default App
