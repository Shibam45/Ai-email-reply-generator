import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'

import EmailReply from './EmailReply';

function App() {
  return <EmailReply />;
}

export default App;

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
