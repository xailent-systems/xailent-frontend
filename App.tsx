import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import About from "./pages/About";
import Capabilities from "./pages/Capabilities";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/company/about" element={<About />} />
          <Route path="/company/*" element={<About />} />
          <Route path="/capabilities" element={<Capabilities />} />
          <Route path="/capabilities/*" element={<Capabilities />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/solutions" element={<NotFound />} />
          <Route path="/industries" element={<NotFound />} />
          <Route path="/insights" element={<NotFound />} />
          <Route path="/careers" element={<NotFound />} />
          <Route path="/legal" element={<NotFound />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;