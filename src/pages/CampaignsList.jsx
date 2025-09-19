import { Link } from "react-router-dom";
import { useCampaigns } from "../context/CampaignsContext";
import Button from "../components/Button";
import Card from "../components/Card";
import { Megaphone, Lightning, Broadcast, UsersThree } from "phosphor-react";

export default function CampaignsList() {
  const { campaigns } = useCampaigns();

  if (campaigns.length === 0) {
    return (
      <div className="empty-box">
        <div className="empty-icon">
          <Megaphone size={56} weight="duotone" color="#6E62E7" />
        </div>
        <h3 className="empty-title">Create your first campaign</h3>
        <p className="empty-description">
          Transform your content into powerful marketing campaigns. Generate
          email sequences, social posts, ads, and more with AI-powered
          automation.
        </p>

        <div className="empty-features">
          <div className="empty-feature">
            <Lightning size={32} weight="duotone" color="#6E62E7" />
            <p className="feature-title">AI-Powered</p>
            <small className="feature-desc">
              Generate campaigns in minutes, not hours
            </small>
          </div>
          <div className="empty-feature">
            <Broadcast size={32} weight="duotone" color="#6E62E7" />
            <p className="feature-title">Multi-Channel</p>
            <small className="feature-desc">
              Email, social, ads, and landing pages
            </small>
          </div>
          <div className="empty-feature">
            <UsersThree size={32} weight="duotone" color="#6E62E7" />
            <p className="feature-title">Brand-Aligned</p>
            <small className="feature-desc">
              Matches your unique voice and style
            </small>
          </div>
        </div>

        <Link to="/campaigns/new">
          <Button>+ Create Your First Campaign</Button>
        </Link>

        <p className="empty-secondary">
          Need content first?{" "}
          <Link to="/content" className="link">
            Upload your content
          </Link>{" "}
          to get started.
        </p>
      </div>
    );
  }

  return (
    <div>
      <h2>Campaigns</h2>
      <Link to="/campaigns/new">
        <Button>+ Create Campaign</Button>
      </Link>
      {campaigns.map((c) => (
        <Card key={c.id} title={c.title}>
          <Link to={`/campaigns/${c.id}`}>View Details</Link>
        </Card>
      ))}
    </div>
  );
}
