// First, as in the build: the sections' own styles come after the shared ones.
import './scss/index.scss'
import { createRoot } from 'react-dom/client'

import App from './components/App/App'

const initialLoader = document.getElementById('initial-loader');

createRoot(document.getElementById('root')).render(
  // <StrictMode>
    <App  />
  // </StrictMode>,
)
initialLoader?.remove();