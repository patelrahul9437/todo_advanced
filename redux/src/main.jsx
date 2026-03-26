import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import Todo from './todo.jsx'
import Login from './login.jsx'
import Register from './register.jsx'
import { Provider } from 'react-redux'
import { store } from './store/store.js'
import Auth from './auth/auth.jsx'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import NavigationBar from './nav/navbar.jsx'
import Layout from './components/Layout.jsx'

createRoot(document.getElementById('root')).render(
  <Provider store={store}>
    <BrowserRouter>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
        <ToastContainer 
          position="top-right" 
          autoClose={3000} 
          hideProgressBar={false}
          newestOnTop
          closeOnClick
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
          theme="colored"
        />
        <NavigationBar />
        <Routes>
          <Route path="/" element={<Auth><Layout><App /></Layout></Auth>} />
          <Route path="/todo" element={<Auth><Layout><Todo /></Layout></Auth>} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="*" element={<Navigate to="/todo" replace />} />
        </Routes>
      </div>
    </BrowserRouter>
  </Provider>
)
