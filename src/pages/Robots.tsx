import { useEffect } from "react";
import { mockSeoSettings } from "@/lib/mockData";

const Robots = () => {
  useEffect(() => {
    const robotsTxt = mockSeoSettings.robots_txt_content;

    // Replace entire document with plain text
    document.open();
    document.write(`<pre>${robotsTxt}</pre>`);
    document.close();
  }, []);

  return null;
};

export default Robots;
