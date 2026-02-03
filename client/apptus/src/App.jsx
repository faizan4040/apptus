import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './components/Home'
import ContactUs from './pages/ContactUs'
import Portfolio from './pages/Portfolio'
import Design from './pages/Design'
import TermsAndCondition from './pages/TermsAndCondition'
import ScrollToTop from './components/ScrollToTop'

const App = () => {
  return (
    <>
      <Header />

          <ScrollToTop/>
      <main style={{ paddingTop: '70px', paddingBottom: '60px' }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/contactus" element={<ContactUs />} />
          <Route path="/portfolio" element={<Portfolio/>} />
          <Route path="/design" element={<Design/>} />
          <Route path="/terms-and-condition" element={<TermsAndCondition />} />
          <Route path="*" element={<h1>404 Page Not Found</h1>} />
        </Routes>
      </main>

      <Footer />
    </>
  )
}

export default App
