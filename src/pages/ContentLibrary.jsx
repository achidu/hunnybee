import { useContent } from "../context/ContentContext";
import { useState } from "react";
import Button from "../components/Button";
import Card from "../components/Card";
import { UploadSimple, FileText, VideoCamera, Files } from "phosphor-react";

export default function ContentLibrary() {
  const { content, addContent, deleteContent } = useContent();
  const [files, setFiles] = useState(null);

  const handleUpload = (e) => {
    e.preventDefault();
    if (files && files.length > 0) {
      addContent(Array.from(files));
      setFiles(null);
      e.target.reset();
    }
  };

  if (content.length === 0) {
    return (
      <div className="empty-box">
        <div className="empty-icon">
          <UploadSimple size={56} weight="duotone" color="#6E62E7" />
        </div>
        <h3 className="empty-title">Ready to upload your first content?</h3>
        <p className="empty-description">
          Upload your digital content like webinars, guides, templates, or
          videos to start creating powerful marketing campaigns that convert.
        </p>

        <form onSubmit={handleUpload} className="upload-form">
          <label className="file-upload">
            <input
              type="file"
              multiple
              onChange={(e) => setFiles(e.target.files)}
            />
            Choose Files
          </label>
          <Button type="submit" disabled={!files}>
            <UploadSimple size={20} weight="bold" /> Upload Your First Content
          </Button>
        </form>

        <div className="empty-tags">
          <div className="tag">
            <FileText size={18} weight="duotone" color="#6E62E7" /> PDFs & Guides
          </div>
          <div className="tag">
            <VideoCamera size={18} weight="duotone" color="#6E62E7" /> Videos & Webinars
          </div>
          <div className="tag">
            <Files size={18} weight="duotone" color="#6E62E7" /> Templates
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <h2>Content Library</h2>
      <form onSubmit={handleUpload}>
        <input
          type="file"
          multiple
          onChange={(e) => setFiles(e.target.files)}
        />
        <Button type="submit" disabled={!files}>
          Upload Content
        </Button>
      </form>

      {content.map((item) => (
        <Card key={item.id} title={item.name}>
          <Button variant="secondary" onClick={() => deleteContent(item.id)}>
            Delete
          </Button>
        </Card>
      ))}
    </div>
  );
}
