import AppRoutes from './routes/AppRoutes';
import { ContentProvider } from './context/ContentContext';
import { AuthProvider } from './context/AuthContect.jsx';
import { Provider } from 'react-redux';
import { store } from './redux/strore.js';

function App() {
  return (
    <div className='font-sans w-full'>
        <Provider store={store}>
          <AuthProvider >
            <ContentProvider>
            <AppRoutes />
          </ContentProvider>
        </AuthProvider>
      </Provider>
    </div>
  );
}

export default App;