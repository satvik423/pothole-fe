
import {  useState } from "react";

export default function Predict() {
  const [videoSrc, setVideoSrc] = useState(null);
  const [outputPath] = useState(null);

  const handleUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("file", file);

    const res = await fetch("/stream-video/", {
      method: "POST",
      body: formData,
    });

    const data = await res.json();
    setVideoSrc(data.stream_url); // now GET works
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Predict</h1>
      <input type="file" accept="video/*" onChange={handleUpload} />

      {/* Streamed annotated video */}
      {videoSrc && (
        <div className="mt-4">
          <img src={videoSrc} alt="Stream" className="border" />
        </div>
      )}

      {/* Download processed video after stream ends */}
      {outputPath && (
        <a
          href={`http://127.0.0.1:8000/${outputPath}`}
          download
          className="text-blue-600 underline"
        >
          Download Processed Video
        </a>
      )}
    </div>
  );
}
