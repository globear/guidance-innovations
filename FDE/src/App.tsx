import { Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import { About, Business, Consultation, HowWeWork, IndustryPage, Leaders, Legal, NotFound, Security } from "./pages/Pages";
import { AssessmentPage, SystemPage } from "./pages/System";
import { OldCaseRedirect } from "./pages/Case";

/** Every route, shared by the browser entry (main.tsx) and the pre-renderer (prerender.tsx). */
export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/business" element={<Business />} />
        <Route path="/leaders" element={<Leaders />} />
        <Route path="/industries/:slug" element={<IndustryPage />} />
        <Route path="/how-we-work" element={<HowWeWork />} />
        <Route path="/how-we-work/cases/:slug" element={<OldCaseRedirect />} />
        <Route path="/cases/:slug" element={<OldCaseRedirect />} />
        <Route path="/system" element={<SystemPage />} />
        <Route path="/data-assessment" element={<AssessmentPage />} />
        <Route path="/security" element={<Security />} />
        <Route path="/about" element={<About />} />
        <Route path="/consultation" element={<Consultation />} />
        <Route path="/privacy" element={<Legal doc="privacy" />} />
        <Route path="/terms" element={<Legal doc="terms" />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
