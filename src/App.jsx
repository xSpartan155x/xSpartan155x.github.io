import Layout from './components/Layout.jsx'
import About from './pages/About.jsx'
import Faq from './pages/Faq.jsx'
import Home from './pages/Home.jsx'
import NotFound from './pages/NotFound.jsx'
import Products from './pages/Products.jsx'
import Updates from './pages/Updates.jsx'

const pages = { home: Home, products: Products, updates: Updates, faq: Faq, about: About, notFound: NotFound }

export default function App({ page, lang }) {
  const Page = pages[page]
  return <Layout page={page} lang={lang} cover={page === 'home' || page === 'notFound'}><Page lang={lang} /></Layout>
}
