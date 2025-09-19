import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import DashboardLayout from "./layouts/DashboardLayout";

import CampaignsList from "./pages/CampaignsList";
import CampaignForm from "./pages/CampaignForm";
import CampaignDetail from "./pages/CampaignDetail";
import ContentLibrary from "./pages/ContentLibrary";
import Settings from "./pages/Settings";

import { CampaignsProvider } from "./context/CampaignsContext";
import { ContentProvider } from "./context/ContentContext";
import { SettingsProvider } from "./context/SettingsContext";

function App() {
  return (
    <Router>
      <CampaignsProvider>
        <ContentProvider>
          <SettingsProvider>
            <Routes>
              <Route element={<DashboardLayout />}>
                <Route path="/" element={<Navigate to="/campaigns" replace />} />
                <Route path="/campaigns" element={<CampaignsList />} />
                <Route path="/campaigns/new" element={<CampaignForm />} />
                <Route path="/campaigns/:id" element={<CampaignDetail />} />
                <Route path="/content" element={<ContentLibrary />} />
                <Route path="/settings" element={<Settings />} />
              </Route>
            </Routes>
          </SettingsProvider>
        </ContentProvider>
      </CampaignsProvider>
    </Router>
  );
}

export default App;
