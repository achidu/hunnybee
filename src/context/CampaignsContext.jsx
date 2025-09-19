import { createContext, useContext, useEffect, useState } from "react";

const CampaignsContext = createContext();

export function CampaignsProvider({ children }) {
  const [campaigns, setCampaigns] = useState(() => {
    return JSON.parse(localStorage.getItem("campaigns") || "[]");
  });

  // Save to localStorage whenever campaigns change
  useEffect(() => {
    localStorage.setItem("campaigns", JSON.stringify(campaigns));
  }, [campaigns]);

  const addCampaign = (campaign) => {
    setCampaigns((prev) => [...prev, campaign]);
  };

  const updateCampaign = (id, updates) => {
    setCampaigns((prev) =>
      prev.map((c) => (c.id === id ? { ...c, ...updates } : c))
    );
  };

  const deleteCampaign = (id) => {
    setCampaigns((prev) => prev.filter((c) => c.id !== id));
  };

  return (
    <CampaignsContext.Provider
      value={{ campaigns, addCampaign, updateCampaign, deleteCampaign }}
    >
      {children}
    </CampaignsContext.Provider>
  );
}

export function useCampaigns() {
  return useContext(CampaignsContext);
}
