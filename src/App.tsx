import { Suspense, lazy, useEffect } from '@/utils/imports'
import { Route, Routes, useLocation } from 'react-router-dom'
import Loader from './components/base/Loader';
import Footer from './components/base/Footer';
import PrivateRoute from './components/PrivateRoute';
import NavbarWithMegaMenu from './components/base/NavbarWithMegaMenu'

const Home = lazy(() => import("@/pages/home/Home.tsx"));
const Signup = lazy(() => import("@/pages/authentication/signup/Signup"));
const Login = lazy(() => import("@/pages/authentication/login/Login"));
const PageNotFound = lazy(() => import("@/pages/404/PageNotFound"));
const Pricing = lazy(() => import("@/pages/pricing/Pricing"));
const About = lazy(() => import("@/pages/about/About"));
const Contact = lazy(() => import("@/pages/contact/Contact"));
const FAQ = lazy(() => import("@/pages/faq/FAQ"));
const Followers = lazy(() => import("@/pages/follower/Followers"));
const Follower = lazy(() => import("@/pages/follower/Follower"));
const Client = lazy(() => import("@/pages/client/Client"));
const Documents = lazy(() => import("@/pages/document/Documents"));
const VerifyAccount = lazy(() => import("@/pages/authentication/verify-account/VerifyAccount"));
const ResetPassword = lazy(() => import("@/pages/authentication/reset-password/ResetPassword"));
const CertificateHome = lazy(() => import("@/pages/certificate/CertificateHome"));
const MakeOneCertificate = lazy(() => import("@/pages/certificate/MakeOneCertificate"));
const Orders = lazy(() => import("@/pages/order/Orders"));
const Order = lazy(() => import("@/pages/order/Order"));


function App() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [pathname]);

  return (
    <div
      className='container max-w-7xl mx-auto relative z-10 text-primary
                flex flex-col items-center justify-start gap-6 '
    >
      <div className='sm:px-2 px-1 w-full'>
        <NavbarWithMegaMenu />
      </div>

      <Suspense fallback={<Loader />}>
        <Routes>
          {/* HOME */}
          <Route path="/" element={<Home />} />

          {/* PRICING */}
          <Route path="/pricing" element={<Pricing />} />

          {/* ABOUT US */}
          <Route path="/about-us" element={<About />} />

          {/* CONTACT US */}
          <Route path="/contact-us" element={<Contact />} />

          {/* FAQ */}
          <Route path="/faq" element={<FAQ />} />

          {/* CLIENT */}
          <Route path="/client" element={<Client />} />

          {/* AUTHENTICATION */}
          <Route path="/signup" element={<Signup />} />
          <Route path="/login" element={<Login />} />
          <Route path="/verify-account" element={<VerifyAccount />} />
          <Route path="/forget-password" element={<ResetPassword />} />

          {/* PRIVATE ROUTES (user signed only) */}
          <Route element={<PrivateRoute />}>
            {/* FOLLOWERS */}
            <Route path="/followers">
              <Route index element={<Followers />} />
              <Route path=":followerId" element={<Follower />} />
            </Route>

            {/* DOCUMENTS */}
            <Route path="/documents" element={<Documents />} />

            {/* CERTIFICATES */}
            <Route path="/certificates">
              <Route index element={<CertificateHome />} />
              <Route path="make-one/:certId" element={<MakeOneCertificate />} />
            </Route>

            {/* ORDERS */}
            <Route path="/orders">
              <Route index element={<Orders />} />
              <Route path="new" element={<Order />} />
              <Route path=":orderId" element={<Order />} />
            </Route>
          </Route>

          {/* Error Handling */}
          <Route path="*" element={<PageNotFound />} />
        </Routes>
      </Suspense>

      {/* FOOTER */}
      <div className='sm:px-2 w-full max-w-screen-xl'>
        <Footer />
      </div>
    </div>
  )
}

export default App
