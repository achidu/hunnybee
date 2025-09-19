import { useParams } from "react-router-dom";
import { useCampaigns } from "../context/CampaignsContext";
import Card from "../components/Card";

export default function CampaignDetail() {
  const { id } = useParams();
  const { campaigns } = useCampaigns();

  const campaign = campaigns.find((c) => c.id === id);

  if (!campaign) {
    return <p>Campaign not found.</p>;
  }

  return (
    <Card title={campaign.title}>
      <p><strong>ID:</strong> {campaign.id}</p>
      <p>Details and editing will go here.</p>
    </Card>
  );
}
