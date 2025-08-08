import { Suspense, lazy } from '@/utils/imports'
import { Route, Routes } from 'react-router-dom'
import NavbarWithMegaMenu from './components/NavbarWithMegaMenu';
import Loader from './components/Loader';
const Home = lazy(() => import("@/pages/home/Home.tsx"));
const Signup = lazy(() => import("@/pages/authentication/signup/Signup"));
const Login = lazy(() => import("@/pages/authentication/login/Login"));
const PageNotFound = lazy(() => import("@/pages/404/PageNotFound"));
const Pricing = lazy(() => import("@/pages/pricing/Pricing"));
const About = lazy(() => import("@/pages/about/About"));
const FAQ = lazy(() => import("@/pages/faq/FAQ"));
const VerifyAccount = lazy(() => import("@/pages/authentication/verify-account/VerifyAccount"));
const ResetPassword = lazy(() => import("@/pages/authentication/reset-password/ResetPassword"));
const CertificateHome = lazy(() => import("@/pages/certificate/CertificateHome"));
const MakeOneCertificate = lazy(() => import("@/pages/certificate/MakeOneCertificate"));
const MakeManyCertificates = lazy(() => import("@/pages/certificate/MakeManyCertificates"));


function App() {
  const lang: 'en' | 'ar' = 'en';

  return (
    <div
      className='container max-w-7xl mx-auto relative z-10 text-primary'
      style={{ fontFamily: lang === 'en' ? 'Montserrat' : 'Cairo' }}
    >
      <header>
        <NavbarWithMegaMenu />
      </header>

      <Suspense fallback={<Loader />}>
        <Routes>
          {/* HOME */}
          <Route path="/" element={<Home />} />

          {/* PRICING */}
          <Route path="/pricing" element={<Pricing />} />

          {/* ABOUT US */}
          <Route path="/about-us" element={<About />} />

          {/* FAQ */}
          <Route path="/faq" element={<FAQ />} />

          {/* AUTHENTICATION */}
          <Route path="/signup" element={<Signup />} />
          <Route path="/login" element={<Login />} />
          <Route path="/verify-account" element={<VerifyAccount />} />
          <Route path="/forget-password" element={<ResetPassword />} />

          {/* CERTIFICATES */}
          <Route path="/certificates">
            <Route index element={<CertificateHome />} />
            <Route path="make-one" element={<MakeOneCertificate />} />
            <Route path="make-many" element={<MakeManyCertificates />} />
          </Route>

          {/* Error Handling */}
          <Route path="*" element={<PageNotFound />} />

        </Routes>
      </Suspense>
    </div>
  )
}

export default App
