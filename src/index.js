import React from 'react'
import ReactDOM from 'react-dom/client'

import App from './App'

import './styles/index.css'

const rootView = document.getElementById('root')

if (rootView) {
  const root = ReactDOM.createRoot(rootView)
  root.render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  )
}
