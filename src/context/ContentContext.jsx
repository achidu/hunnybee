import { createContext, useContext, useEffect, useState } from "react";

const ContentContext = createContext();

export function ContentProvider({ children }) {
  const [content, setContent] = useState(() => {
    return JSON.parse(localStorage.getItem("content") || "[]");
  });

  // Save to localStorage whenever content changes
  useEffect(() => {
    localStorage.setItem("content", JSON.stringify(content));
  }, [content]);

  const addContent = (files) => {
    const newItems = files.map((file) => ({
      id: Date.now().toString() + "-" + file.name,
      name: file.name,
    }));
    setContent((prev) => [...prev, ...newItems]);
  };

  const deleteContent = (id) => {
    setContent((prev) => prev.filter((c) => c.id !== id));
  };

  return (
    <ContentContext.Provider value={{ content, addContent, deleteContent }}>
      {children}
    </ContentContext.Provider>
  );
}

export function useContent() {
  return useContext(ContentContext);
}
