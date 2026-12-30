import { lazy, Suspense } from 'react'
import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './components/Home'
import ContactUs from './pages/ContactUs'
import Portfolio from './pages/Portfolio'
import Design from './pages/Design'
import TermsAndCondition from './pages/TermsAndCondition'
import ScrollToTop from './components/ScrollToTop'
import BackToTop from './components/BackToTop'
import Seo from './pages/Seo'
import Smo from './pages/Smo'
import Ppc from './pages/Ppc'
import Webapps from './pages/Webapps'
import MobileApp from './pages/MobileApp'
import EcommerceDev from './pages/EcommerceDev'
import SoftwareDev from './pages/SoftwareDev'
import NotFound from './components/NotFound'
import AiSolution from './pages/AiSolution'
import About from './pages/About'
import Blogs from './pages/Blogs'
import Brochure from './pages/Brochure'
import Career from './pages/Career'

const BlogPost = lazy(() => import('./pages/BlogPost'))

const App = () => {
  return (
    <>
      <Header />

      <ScrollToTop/>
      <main style={{ paddingTop: '0px', paddingBottom: '60px' }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/contactus" element={<ContactUs />} />
          <Route path="/portfolio" element={<Portfolio/>} />
          <Route path="/seo" element={<Seo/>} />
          <Route path="/smo" element={<Smo/>} />
          <Route path="/ppc" element={<Ppc/>} />
          <Route path="/web" element={<Webapps/>} />
          <Route path="/mobile" element={<MobileApp/>} />
          <Route path="/ecommerce" element={<EcommerceDev/>} />
          <Route path="/software" element={<SoftwareDev/>} />
          <Route path="/design" element={<Design/>} />
          <Route path="/ai-solution" element={<AiSolution/>} />
          <Route path="/about" element={<About/>} />
          <Route path="/blogs" element={<Blogs/>} />
          <Route path="/blogs/:slug" element={<Suspense fallback={<div className="min-h-svh bg-black" />}><BlogPost/></Suspense>} />
          <Route path="/brochure" element={<Brochure/>} />
          <Route path="/career" element={<Career/>} />
          <Route path="/terms-and-condition" element={<TermsAndCondition />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <Footer />
      <BackToTop />
    </>
  )
}

export default App
