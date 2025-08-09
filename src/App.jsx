import { BrowserRouter as Router, Routes, Route } from "react-router"
import PrivateRouter from "./routes/PrivateRouter"
import { lazy, Suspense } from "react"
import OTPAuth from "./pages/OTPAuth"
import { ThemeProvider } from "./context/ThemeContext";

const Home = lazy(() => import("./pages/Home"));
const DocView = lazy(() => import("./pages/DocView"))

const App = () => {

  return (
    <ThemeProvider>
      <Router>
        <Routes>
          <Route path="/otp-auth" element={<OTPAuth />} />
          <Route path="/doc-view/:docId" element={<Suspense fallback={<Loader />} ><DocView /></Suspense>} />
          <Route element={<PrivateRouter />} >
            <Route path="/" element={<Suspense fallback={<Loader />} ><Home /></Suspense>} />
          </Route>
        </Routes>
      </Router>
    </ThemeProvider>

  )
};

const Loader = () => {
  return (
    <div className="h-screen w-full content-center text-center bg-slate-950">
      <div className="flex justify-center items-center gap-2.5 text-slate-50">
        <div className="loader2"></div>
        <p className="text-xl">Just a sec..</p>
      </div>

    </div>
  )
}

export default App
