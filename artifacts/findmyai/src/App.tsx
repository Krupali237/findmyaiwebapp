import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import HomePage from "@/pages/home";
import ExplorePage from "@/pages/explore";
import CategoriesPage from "@/pages/categories";
import CategoryDetailPage from "@/pages/category-detail";
import ToolDetailPage from "@/pages/tool-detail";
import ComparePage from "@/pages/compare";
import WorkflowBuilderPage from "@/pages/workflow-builder";
import BestChoicePage from "@/pages/best-choice";
import DailyPicksPage from "@/pages/daily-picks";
import AboutPage from "@/pages/about";
import NavBar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";

const queryClient = new QueryClient();

function Router() {
  return (
    <>
      <NavBar />
      <main>
        <Switch>
          <Route path="/" component={HomePage} />
          <Route path="/explore" component={ExplorePage} />
          <Route path="/categories" component={CategoriesPage} />
          <Route path="/categories/:slug" component={CategoryDetailPage} />
          <Route path="/tools/:slug" component={ToolDetailPage} />
          <Route path="/compare" component={ComparePage} />
          <Route path="/workflow-builder" component={WorkflowBuilderPage} />
          <Route path="/best-choice" component={BestChoicePage} />
          <Route path="/daily-picks" component={DailyPicksPage} />
          <Route path="/about" component={AboutPage} />
          <Route component={NotFound} />
        </Switch>
      </main>
      <Footer />
    </>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
