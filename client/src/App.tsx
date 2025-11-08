import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Header from "@/components/Header";
import LandingPage from "@/pages/LandingPage";
import PlanTripPage from "@/pages/PlanTripPage";
import DashboardPage from "@/pages/DashboardPage";
import ItineraryPage from "@/pages/ItineraryPage";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={LandingPage} />
      <Route path="/plan" component={PlanTripPage} />
      <Route path="/dashboard" component={DashboardPage} />
      <Route path="/itinerary/:id" component={ItineraryPage} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <div className="min-h-screen bg-background">
          <Header onLoginClick={() => console.log('Login clicked')} />
          <Router />
        </div>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
