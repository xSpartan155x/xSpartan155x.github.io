import { renderToString } from 'react-dom/server'
import App from './App.jsx'

export { paths, text, KOFI, GITHUB } from './i18n.js'
export const render = (route) => renderToString(<App {...route} />)
