import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import NotFound from "./pages/NotFound";
import C2CLogin from "./pages/c2c/Login";
import C2CDashboard from "./pages/c2c/Dashboard";
import C2CProjects from "./pages/c2c/Projects";
import C2CDocs from "./pages/c2c/Docs";
import C2CResources from "./pages/c2c/Resources";
import C2CDeliverableDetail from "./pages/c2c/resources/DeliverableDetail";
import C2CInsights from "./pages/c2c/Insights";
import C2CPricing from "./pages/c2c/Pricing";
import C2CStatus from "./pages/c2c/Status";
import C2CMeetings from "./pages/c2c/Meetings";
import C2CBid from "./pages/c2c/Bid";
import C2CBidUpdates from "./pages/c2c/BidUpdates";
import C2CVendors from "./pages/c2c/Vendors";
import C2CCapabilityStatement from "./pages/c2c/CapabilityStatement";
import C2CRetainer from "./pages/c2c/Retainer";
import { ProtectedRoute as C2CProtectedRoute } from "./components/c2c/ProtectedRoute";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          {/* Redirect root to C2C login */}
          <Route path="/" element={<Navigate to="/c2c" replace />} />
          
          {/* C2C Routes */}
          <Route path="/c2c" element={<C2CLogin />} />
          <Route path="/c2c/dash" element={
            <C2CProtectedRoute><C2CDashboard /></C2CProtectedRoute>
          } />
          <Route path="/c2c/projects" element={
            <C2CProtectedRoute><C2CProjects /></C2CProtectedRoute>
          } />
          <Route path="/c2c/meetings" element={
            <C2CProtectedRoute><C2CMeetings /></C2CProtectedRoute>
          } />
          <Route path="/c2c/bid" element={
            <C2CProtectedRoute><C2CBid /></C2CProtectedRoute>
          } />
          <Route path="/c2c/bid/updates" element={
            <C2CProtectedRoute><C2CBidUpdates /></C2CProtectedRoute>
          } />
          <Route path="/c2c/insights" element={
            <C2CProtectedRoute><C2CInsights /></C2CProtectedRoute>
          } />
          <Route path="/c2c/status" element={
            <C2CProtectedRoute><C2CStatus /></C2CProtectedRoute>
          } />
          <Route path="/c2c/docs" element={
            <C2CProtectedRoute><C2CDocs /></C2CProtectedRoute>
          } />
          <Route path="/c2c/resources" element={
            <C2CProtectedRoute><C2CResources /></C2CProtectedRoute>
          } />
          <Route path="/c2c/resources/:deliverableId" element={
            <C2CProtectedRoute><C2CDeliverableDetail /></C2CProtectedRoute>
          } />
          <Route path="/c2c/pricing" element={
            <C2CProtectedRoute><C2CPricing /></C2CProtectedRoute>
          } />
          <Route path="/c2c/vendors" element={
            <C2CProtectedRoute><C2CVendors /></C2CProtectedRoute>
          } />
          <Route path="/c2c/retainer" element={
            <C2CProtectedRoute><C2CRetainer /></C2CProtectedRoute>
          } />
          <Route path="/c2c/capabilitystatement" element={
            <C2CProtectedRoute><C2CCapabilityStatement /></C2CProtectedRoute>
          } />
          
          {/* Catch-all 404 */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
