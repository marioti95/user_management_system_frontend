import React from 'react';
import { Provider } from 'react-redux';
import { store } from './store';
import UserManagement from './components/UserManagement';
import './index.css';

const App: React.FC = () => {
  return (
    <Provider store={store}>
      <div className="App">
        <UserManagement />
      </div>
    </Provider>
  );
};

export default App;
