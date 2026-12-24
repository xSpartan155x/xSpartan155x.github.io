import { createRoot, hydrateRoot } from 'react-dom/client'
import App from './App.jsx'
import { match } from './i18n.js'
import './index.css'

const root = document.getElementById('root')
const route = match(location.pathname)
const app = <App {...route} />
// Pages come out of the build already written. The 404 page is written in Italian, so in English it is drawn again.
if (root.firstElementChild && document.documentElement.lang === route.lang) hydrateRoot(root, app)
else {
  document.documentElement.lang = route.lang
  createRoot(root).render(app)
}
