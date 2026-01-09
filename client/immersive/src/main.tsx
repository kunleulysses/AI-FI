import React from 'react'
import ReactDOM from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { WorldStateService } from './network/WorldStateService';
import { museService } from './network/MuseService';

// Initialize services
WorldStateService.getInstance().initialize();
museService.startPolling();

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
