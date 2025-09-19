import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCampaigns } from "../context/CampaignsContext";
import Button from "../components/Button";
import Input from "../components/Input";

export default function CampaignForm() {
  const [title, setTitle] = useState("");
  const navigate = useNavigate();
  const { addCampaign } = useCampaigns();

  const handleSubmit = (e) => {
    e.preventDefault();

    const newCampaign = {
      id: Date.now().toString(),
      title,
    };

    addCampaign(newCampaign);
    navigate("/campaigns");
  };

  return (
    <div>
      <h2>New Campaign</h2>
      <form onSubmit={handleSubmit}>
        <Input
          label="Campaign Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        <Button type="submit">Create Campaign</Button>
      </form>
    </div>
  );
}
