import React, { useState } from "react";

function DiagramViewer({ image, selected }) {

  const [zoom, setZoom] = useState(1);

  const zoomIn = () => setZoom(prev => prev + 0.2);
  const zoomOut = () => setZoom(prev => (prev > 0.4 ? prev - 0.2 : prev));
  const reset = () => setZoom(1);

  const componentMap = {
    1: { top: "30%", left: "40%", color: "red" },
    2: { top: "50%", left: "60%", color: "blue" },
    3: { top: "70%", left: "35%", color: "green" },
    4: { top: "40%", left: "75%", color: "orange" }
  };

  const locator = componentMap[selected];

  return (
    <div style={{ padding: "20px" }}>

      {/* Zoom Controls */}
      <div style={{
        marginBottom: "10px",
        display: "flex",
        gap: "10px",
        justifyContent: "center"
      }}>
        <button onClick={zoomIn}>Zoom In</button>
        <button onClick={zoomOut}>Zoom Out</button>
        <button onClick={reset}>Reset</button>
      </div>

      {/* Image Viewer */}
      <div style={{
        position: "relative",
        width: "100%",
        height: "500px",
        border: "1px solid #ccc",
        overflow: "hidden",
        display: "flex",
        justifyContent: "center",
        alignItems: "center"
      }}>

        {image ? (
          <img
            src={image}
            alt="diagram"
            style={{
              maxWidth: "100%",
              maxHeight: "100%",
              transform: `scale(${zoom})`,
              transformOrigin: "center",
              transition: "0.3s"
            }}
          />
        ) : (
          <p>No diagram uploaded</p>
        )}

        {/* Locator */}
        {locator && (
          <div
            style={{
              position: "absolute",
              top: locator.top,
              left: locator.left,
              width: "35px",
              height: "35px",
              border: `4px solid ${locator.color}`,
              borderRadius: "50%",
              transform: "translate(-50%, -50%)"
            }}
          />
        )}

      </div>

    </div>
  );
}

export default DiagramViewer;