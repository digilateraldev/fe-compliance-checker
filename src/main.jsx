// function isSafari12() {
//   const ua = navigator.userAgent;
//   return ua.includes('Safari') && ua.includes('Version/12');
// }

// // Add a class to the body
// if (isSafari12()) {
//   document.body.classList.add('safari12');
// }

function isOldSafari() {
  const ua = navigator.userAgent;
  const isSafari = /^((?!chrome|android).)*safari/i.test(ua);

  if (!isSafari) return false;

  // Extract Safari version
  const match = ua.match(/Version\/(\d+)/);
  if (match && match[1]) {
    const version = parseInt(match[1], 10);
    return version < 14; // treat Safari < 14 as "old"
  }

  return false; // default: not old Safari
}

// Add a class to the body
if (isOldSafari()) {
  document.body.classList.add('old-safari');
}


import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

