import { useState } from "react";
import { useSettings } from "../context/SettingsContext";
import Input from "./Input";
import Button from "./Button";

export default function BrandTone() {
  const { settings, updateSettings } = useSettings();

  const [form, setForm] = useState({
    writingStyle: settings.writingStyle || "",
    voiceDescription: settings.voiceDescription || "",
    guidelines: settings.guidelines || "",
    personality: settings.personality || [],
  });

  const [editing, setEditing] = useState(!settings.writingStyle);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handlePersonalityChange = (e) => {
    const values = e.target.value.split(",").map((v) => v.trim());
    setForm((prev) => ({ ...prev, personality: values }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    updateSettings(form);
    setEditing(false);
  };

  if (!editing) {
    return (
      <div>
        <h3>Brand Voice & Tone</h3>
        <p><strong>Default Writing Style:</strong> {settings.writingStyle}</p>
        <p><strong>Brand Voice Description:</strong> {settings.voiceDescription}</p>
        <p><strong>Tone Guidelines & Examples:</strong> {settings.guidelines}</p>
        <p><strong>Brand Personality:</strong> {settings.personality?.join(", ")}</p>
        <Button onClick={() => setEditing(true)}>Edit</Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit}>
      <h3>Brand Voice & Tone</h3>

      <label>
        Default Writing Style
        <select
          name="writingStyle"
          value={form.writingStyle}
          onChange={handleChange}
          required
          className="input"
        >
          <option value="">Select style</option>
          <option value="Conversational & Friendly">Conversational & Friendly</option>
          <option value="Professional">Professional</option>
          <option value="Witty">Witty</option>
          <option value="Inspirational">Inspirational</option>
        </select>
      </label>

      <Input
        label="Brand Voice Description"
        type="textarea"
        name="voiceDescription"
        value={form.voiceDescription}
        onChange={handleChange}
        rows="3"
      />

      <Input
        label="Tone Guidelines & Examples"
        type="textarea"
        name="guidelines"
        value={form.guidelines}
        onChange={handleChange}
        rows="3"
      />

      <Input
        label="Brand Personality (comma-separated)"
        name="personality"
        value={form.personality.join(", ")}
        onChange={handlePersonalityChange}
      />

      <Button type="submit">Save</Button>
    </form>
  );
}
