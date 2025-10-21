import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { AuthProvider } from "@/contexts/AuthContext";
import { GroupsProvider } from "@/contexts/GroupsContext";
import { PlansProvider } from "@/contexts/PlansContext";
import { useGoogleAnalytics } from "@/hooks/useGoogleAnalytics";
import { useFacebookPixel } from "@/hooks/useFacebookPixel";
import { mockSeoSettings } from "@/lib/mockData";
import Index from "./pages/Index";
import GroupDetails from "./pages/GroupDetails";
import Dashboard from "./pages/Dashboard";
import Plans from "./pages/Plans";
import Blog from "./pages/Blog";
import Auth from "./pages/Auth";
import Profile from "./pages/Profile";
import CreateGroup from "./pages/CreateGroup";
import BoostGroup from "./pages/BoostGroup";
import Credits from "./pages/Credits";
import Admin from "./pages/Admin";
import NotFound from "./pages/NotFound";
import BlogPost from "./pages/BlogPost";
import Sitemap from "./pages/Sitemap";
import Robots from "./pages/Robots";

const queryClient = new QueryClient();

function AppContent() {
  useGoogleAnalytics(mockSeoSettings.google_analytics_id);
  useFacebookPixel(mockSeoSettings.facebook_pixel_id);

  return (
    <Routes>
      <Route path="/" element={<Index />} />
      <Route path="/grupo-whats/:slug" element={<GroupDetails />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/plans" element={<Plans />} />
      <Route path="/blog" element={<Blog />} />
      <Route path="/blog/:slug" element={<BlogPost />} />
      <Route path="/auth" element={<Auth />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="/create-group" element={<CreateGroup />} />
      <Route path="/boost-group" element={<BoostGroup />} />
      <Route path="/credits" element={<Credits />} />
      <Route path="/admin" element={<Admin />} />
      <Route path="/sitemap.xml" element={<Sitemap />} />
      <Route path="/robots.txt" element={<Robots />} />
      {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

const App = () => (
  <HelmetProvider>
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <AuthProvider>
            <GroupsProvider>
              <PlansProvider>
                <AppContent />
              </PlansProvider>
            </GroupsProvider>
          </AuthProvider>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  </HelmetProvider>
);

export default App;
