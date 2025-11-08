import { useState } from "react";
import ScrollStack, { ScrollStackItem } from "./components/ScrollStack";
import "./components/ScrollStack.css";

export default function App() {
  const [openDialog, setOpenDialog] = useState(false);
  const [dialogContent, setDialogContent] = useState("");

  const handleReadMore = (text) => {
    setDialogContent(text);
    setOpenDialog(true);
  };

  return (
    <>
      <ScrollStack>

        {/* Card 1 */}
        <ScrollStackItem>
          <div className="stack-card-header">
            <h3>My Project</h3>
            <div className="stack-card-actions">
              <button onClick={() => window.open("https://github.com", "_blank")}>View Code</button>
              <button onClick={() => window.open("https://yourwebsite.com", "_blank")}>View Site</button>
            </div>
          </div>

          <img src="https://cdn.pixabay.com/photo/2025/08/09/17/47/modelling-9764984_640.jpg" className="stack-image" />

          <p>A modern portfolio website with animations.</p>

          <button className="read-more" onClick={() => handleReadMore("More details about project...")}>
            Read More
          </button>
        </ScrollStackItem>
         {/* Card 1 */}
        <ScrollStackItem>
          <div className="stack-card-header">
            <h3>My Project</h3>
            <div className="stack-card-actions">
              <button onClick={() => window.open("https://github.com", "_blank")}>View Code</button>
              <button onClick={() => window.open("https://yourwebsite.com", "_blank")}>View Site</button>
            </div>
          </div>

          <img src="https://cdn.pixabay.com/photo/2025/08/09/17/47/modelling-9764984_640.jpg" className="stack-image" />

          <p>A modern portfolio website with animations.</p>

          <button className="read-more" onClick={() => handleReadMore("More details about project...")}>
            Read More
          </button>
        </ScrollStackItem>
         {/* Card 1 */}
        <ScrollStackItem>
          <div className="stack-card-header">
            <h3>My Project</h3>
            <div className="stack-card-actions">
              <button onClick={() => window.open("https://github.com", "_blank")}>View Code</button>
              <button onClick={() => window.open("https://yourwebsite.com", "_blank")}>View Site</button>
            </div>
          </div>

          <img src="https://cdn.pixabay.com/photo/2025/08/09/17/47/modelling-9764984_640.jpg" className="stack-image" />

          <p>A modern portfolio website with animations.</p>

          <button className="read-more" onClick={() => handleReadMore("More details about project...")}>
            Read More
          </button>
        </ScrollStackItem>
         {/* Card 1 */}
        <ScrollStackItem>
          <div className="stack-card-header">
            <h3>My Project</h3>
            <div className="stack-card-actions">
              <button onClick={() => window.open("https://github.com", "_blank")}>View Code</button>
              <button onClick={() => window.open("https://yourwebsite.com", "_blank")}>View Site</button>
            </div>
          </div>

          <img src="https://cdn.pixabay.com/photo/2025/08/09/17/47/modelling-9764984_640.jpg" className="stack-image" />

          <p>A modern portfolio website with animations.</p>

          <button className="read-more" onClick={() => handleReadMore("More details about project...")}>
            Read More
          </button>
        </ScrollStackItem>
         {/* Card 1 */}
        <ScrollStackItem>
          <div className="stack-card-header">
            <h3>My Project</h3>
            <div className="stack-card-actions">
              <button onClick={() => window.open("https://github.com", "_blank")}>View Code</button>
              <button onClick={() => window.open("https://yourwebsite.com", "_blank")}>View Site</button>
            </div>
          </div>

          <img src="https://cdn.pixabay.com/photo/2025/08/09/17/47/modelling-9764984_640.jpg" className="stack-image" />

          <p>A modern portfolio website with animations.</p>

          <button className="read-more" onClick={() => handleReadMore("More details about project...")}>
            Read More
          </button>
        </ScrollStackItem> 

        {/* Duplicate Cards for demo */}
        <ScrollStackItem>
          <div className="stack-card-header">
            <h3>Landing Page</h3>
            <div className="stack-card-actions">
              <button>View Code</button>
              <button>View Site</button>
            </div>
          </div>

          <img src="https://cdn.pixabay.com/photo/2025/09/24/10/41/autumn-9852400_640.png" className="stack-image" />
          <p>SaaS landing page with GSAP animations.</p>
          <button className="read-more" onClick={() => handleReadMore("Landing page details...")}>Read More</button>
        </ScrollStackItem>

      </ScrollStack>

      {/* Dialog */}
      {openDialog && (
        <div className="dialog-overlay" onClick={() => setOpenDialog(false)}>
          <div className="dialog-box" onClick={(e) => e.stopPropagation()}>
            <h3>Project Info</h3>
            <p>{dialogContent}</p>
            <button className="read-more" onClick={() => setOpenDialog(false)}>Close</button>
          </div>
        </div>
      )}
   
    </>
  );
}
