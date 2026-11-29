import React from 'react';
import ReactDOM from 'react-dom/client';
import { Amplify } from 'aws-amplify';
import outputs from '../amplify_outputs.json';
import App from './App';

Amplify.configure(outputs);
const existing = Amplify.getConfig();
Amplify.configure({
  ...existing,
  API: {
    ...existing.API,
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    REST: (outputs as any).custom.API,
  },
});

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
