import React, { useState } from "react";
import "./App.css";

function App() {
  const [image, setImage] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleUpload = async () => {
    if (!image) return alert("Please select an image");

    setLoading(true);
    const formData = new FormData();
    formData.append("image", image);

    const res = await fetch("https://your-backend-url.onrender.com/remove-bg", {
      method: "POST",
      body: formData,
    });

    const blob = await res.blob();
    setResult(URL.createObjectURL(blob));
    setLoading(false);
  };

  return (
    <div className="App">
      <h2>🪄 Background Remover</h2>
      <input type="file" accept="image/*" onChange={(e) => setImage(e.target.files[0])} />
      <button onClick={handleUpload}>Remove Background</button>

      {loading && <p>Processing...</p>}
      {result && (
        <div>
          <h3>Result:</h3>
          <img src={result} alt="output" style={{ maxWidth: "400px" }} />
          <br />
          <a href={result} download="no-bg.png">Download Image</a>
        </div>
      )}
    </div>
  );
}

export default App;
