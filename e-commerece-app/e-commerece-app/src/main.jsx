import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { ContentProvider } from './context/ContentContext';
import { AuthProvider } from './context/authContect.jsx';
import { Provider } from 'react-redux';
import { store } from './redux/strore.js';


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
      <AuthProvider >
        <ContentProvider>
          <App />
        </ContentProvider>
      </AuthProvider>
    </Provider>
  </StrictMode>,
)
