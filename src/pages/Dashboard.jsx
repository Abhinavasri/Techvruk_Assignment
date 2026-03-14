import React, { useState, useEffect } from "react";
import UploadBox from "../components/UploadBox";
import DiagramViewer from "../components/DiagramViewer";
import ComponentList from "../components/ComponentList";
import { getComponents } from "../services/api";

function Dashboard() {

  const [image, setImage] = useState(null);
  const [fileName, setFileName] = useState("");
  const [components, setComponents] = useState([]);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    getComponents().then((data) => {
      setComponents(data);
    });
  }, []);

  return (
    <div style={{ fontFamily: "Arial" }}>

      <UploadBox setImage={setImage} setFileName={setFileName} />

      {fileName && (
        <div style={{ textAlign: "center", marginTop: "10px" }}>
          Uploaded File: {fileName}
        </div>
      )}

      <div style={{
        display: "flex",
        height: "80vh",
        marginTop: "20px"
      }}>

        <div style={{ flex: 3 }}>
          <DiagramViewer image={image} selected={selected}/>
        </div>

        <div style={{ flex: 1 }}>
          <ComponentList
            components={components}
            selected={selected}
            setSelected={setSelected}
          />
        </div>

      </div>

    </div>
  );
}

export default Dashboard;