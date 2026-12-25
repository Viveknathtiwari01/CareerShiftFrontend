import { Routes, Route } from "react-router-dom";
import Landing from "../pages/Landing";
import About from "../pages/About";
import Auth from "../pages/Auth";
import Privacy from "../pages/Privacy";
import Terms from "../pages/Terms";
import PricingPage from "../pages/PricingPage";
import SampleReportPage from "../pages/SampleReportPage";
import FaqPage from "../pages/FaqPage";
import CorporatePage from "../pages/CorporatePage";
import BlogPage from "../pages/BlogPage";
import NotFound from "../pages/NotFound";
import Checkout from "../pages/Checkout";
import PaymentSuccess from "../pages/PaymentSuccess";
import PaymentCancel from "../pages/PaymentCancel";
import AuthenticatedLayout from "../components/layout/AuthenticatedLayout";
import Dashboard from "../pages/dashboard";
import Assessment from "../pages/assessment";
import History from "../pages/history";
import Insights from "../pages/insights";
import Onboarding from "../pages/onboarding";
import Profile from "../pages/profile";
import Report from "../pages/report";
import Toolkit from "../pages/toolkit";
import MyProfile from "../pages/my-career/profile";
import AIFitness from "../pages/ai-fitness";
// import Workshops from "../pages/workshops";
import ThreeBAnalysisPage from "../pages/three-b-analysis";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/about" element={<About />} />
      <Route path="/pricing" element={<PricingPage />} />
      <Route path="/sample-report" element={<SampleReportPage />} />
      <Route path="/faq" element={<FaqPage />} />
      <Route path="/corporate" element={<CorporatePage />} />
      <Route path="/blog" element={<BlogPage />} />
      <Route path="/auth" element={<Auth />} />
      <Route path="/privacy" element={<Privacy />} />
      <Route path="/terms" element={<Terms />} />
      <Route path="/checkout" element={<Checkout />} />
      <Route path="/payment/success" element={<PaymentSuccess />} />
      <Route path="/payment/cancel" element={<PaymentCancel />} />

      <Route element={<AuthenticatedLayout />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/assessment" element={<Assessment />} />
        <Route path="/3b-analysis" element={<ThreeBAnalysisPage />} />
        <Route path="/history" element={<History />} />
        <Route path="/insights" element={<Insights />} />
        <Route path="/onboarding" element={<Onboarding />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/report" element={<Report />} />

        <Route path="/toolkit" element={<Toolkit />} />
        <Route path="/my-profile" element={<MyProfile />} />
        <Route path="/ai-fitness" element={<AIFitness />} />
        {/* <Route path="/workshops" element={<Workshops />} /> */}
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
