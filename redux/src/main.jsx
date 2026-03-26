import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import {BrowserRouter,Routes,Route} from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import Todo from './todo.jsx'
import Login from './login.jsx'
import Register from './register.jsx'
import { Provider } from 'react-redux'
import { store } from './store/store.js'
import Auth from './auth/auth.jsx'
import { ToastContainer,Bounce } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import NavigationBar from './nav/navbar.jsx'

createRoot(document.getElementById('root')).render(
  // <StrictMode>
    <Provider store={store}>
      <BrowserRouter>
      <ToastContainer 
      position="bottom-right" 
      autoClose={5000}
      transition={Bounce}
      pauseOnFocusLoss
      hideProgressBar
      theme="light"
      />
      <NavigationBar />
        <Routes>
          <Route path="/" element={<Auth><App /></Auth>} />
          <Route path="/todo" element={<Auth><Todo /></Auth>} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Routes>
      </BrowserRouter>
    </Provider>
  // </StrictMode>
)
