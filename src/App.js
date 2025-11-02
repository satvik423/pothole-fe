import {
  AlertTriangle,
  ArrowRight,
  Camera,
  CheckCircle,
  MapPin,
  Play,
  Shield,
  TrendingUp,
  Upload,
  Zap,
} from "lucide-react";
import React, { useState } from "react";

// Navigation Component
const Navigation = ({ activeTab, setActiveTab }) => {
  return (
    <nav className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 backdrop-blur-lg border-b border-slate-700/50">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
              <Shield className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white">RoadGuard AI</h1>
              <p className="text-xs text-slate-400">Pothole Detection System</p>
            </div>
          </div>

          <div className="flex space-x-1 bg-slate-800/50 rounded-xl p-1">
            <button
              onClick={() => setActiveTab("home")}
              className={`px-6 py-2 rounded-lg font-medium transition-all duration-300 ${
                activeTab === "home"
                  ? "bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg"
                  : "text-slate-300 hover:text-white hover:bg-slate-700/50"
              }`}
            >
              Overview
            </button>
            <button
              onClick={() => setActiveTab("predict")}
              className={`px-6 py-2 rounded-lg font-medium transition-all duration-300 ${
                activeTab === "predict"
                  ? "bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg"
                  : "text-slate-300 hover:text-white hover:bg-slate-700/50"
              }`}
            >
              Detect
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

// Home Component
const Home = ({ setActiveTab }) => {
  const stats = [
    {
      label: "Detection Accuracy",
      value: "94.2%",
      icon: CheckCircle,
      color: "text-green-400",
    },
    {
      label: "Processing Speed",
      value: "30 FPS",
      icon: Zap,
      color: "text-yellow-400",
    },
    {
      label: "Roads Analyzed",
      value: "1,200+",
      icon: MapPin,
      color: "text-blue-400",
    },
  ];

  const models = [
    { name: "YOLOv8", accuracy: "94.2%", speed: "30 FPS", best: "Recommended" },
    {
      name: "Faster R-CNN",
      accuracy: "96.1%",
      speed: "12 FPS",
      best: "Highest Accuracy",
    },
    {
      name: "MobileNet SSD",
      accuracy: "88.7%",
      speed: "45 FPS",
      best: "Fastest",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-purple-600/20"></div>
        <div className="relative max-w-7xl mx-auto px-6 py-20">
          <div className="text-center">
            <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-blue-500/20 rounded-full px-4 py-2 mb-8">
              <AlertTriangle className="w-4 h-4 text-yellow-400" />
              <span className="text-sm text-slate-300">
                AI-Powered Road Safety Solution
              </span>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
              Smart Pothole
              <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                {" "}
                Detection
              </span>
            </h1>

            <p className="text-xl text-slate-300 mb-12 max-w-3xl mx-auto leading-relaxed">
              Revolutionary deep learning technology that automatically
              identifies road hazards in real-time, making Indian roads safer
              for everyone.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
              <button
                onClick={() => setActiveTab("predict")}
                className="group bg-gradient-to-r from-blue-500 to-purple-600 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:shadow-2xl hover:shadow-blue-500/25 transform hover:scale-105 transition-all duration-300 flex items-center space-x-3"
              >
                <Play className="w-5 h-5" />
                <span>Try Detection</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>

              {/* <button className="bg-slate-800/50 text-white px-8 py-4 rounded-xl font-semibold text-lg border border-slate-700 hover:bg-slate-700/50 transition-all duration-300">
                View Documentation
              </button> */}
            </div>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-6 hover:bg-slate-800/70 transition-all duration-300"
            >
              <div className="flex items-center justify-between mb-4">
                <stat.icon className={`w-8 h-8 ${stat.color}`} />
                <TrendingUp className="w-5 h-5 text-slate-500" />
              </div>
              <div className="text-3xl font-bold text-white mb-2">
                {stat.value}
              </div>
              <div className="text-slate-400">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Model Comparison */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-white mb-4">
            Model Performance
          </h2>
          <p className="text-slate-400 text-lg">
            Comprehensive evaluation of state-of-the-art detection models
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {models.map((model, index) => (
            <div
              key={index}
              className={`bg-slate-800/50 backdrop-blur-sm border rounded-2xl p-8 hover:scale-105 transition-all duration-300 ${
                model.name === "YOLOv8"
                  ? "border-blue-500/50 bg-gradient-to-br from-blue-500/10 to-purple-500/10"
                  : "border-slate-700/50"
              }`}
            >
              {model.name === "YOLOv8" && (
                <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white text-xs font-bold px-3 py-1 rounded-full mb-4 w-fit">
                  RECOMMENDED
                </div>
              )}

              <h3 className="text-2xl font-bold text-white mb-4">
                {model.name}
              </h3>

              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-slate-400">Accuracy</span>
                  <span className="text-white font-semibold">
                    {model.accuracy}
                  </span>
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-slate-400">Speed</span>
                  <span className="text-white font-semibold">
                    {model.speed}
                  </span>
                </div>

                <div className="pt-4 border-t border-slate-700">
                  <span className="text-sm bg-slate-700 text-slate-300 px-3 py-1 rounded-full">
                    {model.best}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Technology Section */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="bg-gradient-to-r from-slate-800/50 to-slate-700/50 backdrop-blur-sm border border-slate-700/50 rounded-3xl p-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-3xl font-bold text-white mb-6">
                Advanced AI Technology
              </h3>
              <p className="text-slate-300 mb-8 leading-relaxed">
                Our system combines cutting-edge computer vision with deep
                learning to process video streams from diverse Indian road
                conditions. Trained on datasets from Karnataka, Maharashtra, and
                Kerala, it handles varying lighting, weather, and road surface
                conditions.
              </p>

              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-400" />
                  <span className="text-slate-300">
                    Real-time processing at 30+ FPS
                  </span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-400" />
                  <span className="text-slate-300">
                    Works in all lighting conditions
                  </span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-400" />
                  <span className="text-slate-300">
                    Optimized for Indian road conditions
                  </span>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-2xl p-8 border border-blue-500/20">
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-300">Dataset Coverage</span>
                    <span className="text-white font-bold">3 States</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-300">Training Images</span>
                    <span className="text-white font-bold">15,000+</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-300">Model Size</span>
                    <span className="text-white font-bold">45MB</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-300">Inference Time</span>
                    <span className="text-white font-bold">33ms</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Predict Component
const Predict = () => {
  const [videoSrc, setVideoSrc] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [dragOver, setDragOver] = useState(false);

  const handleUpload = async (file) => {
    if (!file) return;

    setIsProcessing(true);

    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch("http://localhost:8000/stream-video/", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      setVideoSrc(`http://localhost:8000${data.stream_url}`);
    } catch (error) {
      console.error("Upload failed:", error);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleFileSelect = (e) => {
    const file = e.target.files[0];
    handleUpload(file);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files[0];
    handleUpload(file);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setDragOver(true);
  };

  const handleDragLeave = () => {
    setDragOver(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 py-12">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-white mb-4">
            AI Pothole Detection
          </h1>
          <p className="text-slate-400 text-lg">
            Upload a video to analyze road conditions in real-time
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Upload Section */}
          <div className="space-y-8">
            <div
              className={`relative border-2 border-dashed rounded-2xl p-12 text-center transition-all duration-300 ${
                dragOver
                  ? "border-blue-500 bg-blue-500/10"
                  : "border-slate-600 hover:border-slate-500"
              } ${isProcessing ? "opacity-50" : ""}`}
              onDrop={handleDrop}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
            >
              <input
                type="file"
                accept="video/*"
                onChange={handleFileSelect}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                disabled={isProcessing}
              />

              <div className="space-y-6">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto">
                  <Upload className="w-8 h-8 text-white" />
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-white mb-2">
                    {isProcessing
                      ? "Processing Video..."
                      : "Drop your video here"}
                  </h3>
                  <p className="text-slate-400">
                    {isProcessing
                      ? "AI is analyzing the road conditions"
                      : "or click to browse files"}
                  </p>
                </div>

                {isProcessing && (
                  <div className="flex items-center justify-center space-x-2">
                    <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce"></div>
                    <div
                      className="w-2 h-2 bg-blue-500 rounded-full animate-bounce"
                      style={{ animationDelay: "0.1s" }}
                    ></div>
                    <div
                      className="w-2 h-2 bg-blue-500 rounded-full animate-bounce"
                      style={{ animationDelay: "0.2s" }}
                    ></div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Results Section */}
          <div className="space-y-8">
            {videoSrc ? (
              <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-6">
                <h3 className="text-lg font-semibold text-white mb-4 flex items-center space-x-2">
                  <CheckCircle className="w-5 h-5 text-green-400" />
                  <span>Detection Results</span>
                </h3>

                <div className="relative rounded-xl overflow-hidden">
                  <img
                    src={videoSrc}
                    alt="Pothole Detection Stream"
                    className="w-full h-auto"
                  />
                  {/* <div className="absolute top-4 left-4 bg-red-500/90 text-white px-3 py-1 rounded-full text-sm font-medium">
                    🔴 LIVE
                  </div> */}
                </div>

                {/* <div className="mt-6 grid grid-cols-2 gap-4">
                  <div className="bg-slate-700/50 rounded-xl p-4 text-center">
                    <div className="text-2xl font-bold text-green-400">✓</div>
                    <div className="text-sm text-slate-300 mt-1">Processing</div>
                  </div>
                  <div className="bg-slate-700/50 rounded-xl p-4 text-center">
                    <div className="text-2xl font-bold text-blue-400">30</div>
                    <div className="text-sm text-slate-300 mt-1">FPS</div>
                  </div>
                </div> */}
              </div>
            ) : (
              <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-12 text-center">
                <div className="w-16 h-16 bg-slate-700 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <Camera className="w-8 h-8 text-slate-400" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">
                  No Video Selected
                </h3>
                <p className="text-slate-400">
                  Upload a video to see AI detection in action
                </p>
              </div>
            )}

            {/* Real-time Stats */}
            {/* <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-6">
              <h3 className="text-lg font-semibold text-white mb-4">Detection Statistics</h3>
              
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-slate-300">Potholes Detected</span>
                  <span className="text-white font-bold">{videoSrc ? '12' : '0'}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-300">Confidence Score</span>
                  <span className="text-white font-bold">{videoSrc ? '94.2%' : '0%'}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-300">Processing Speed</span>
                  <span className="text-white font-bold">{videoSrc ? '30 FPS' : '0 FPS'}</span>
                </div>
              </div>
            </div> */}
          </div>
        </div>

        {/* Instructions */}
        <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-8 gap-6 mt-6">
          <h3 className="text-lg font-semibold text-white mb-4 flex items-center space-x-2">
            <Camera className="w-5 h-5 text-blue-400" />
            <span>Tips for Best Results</span>
          </h3>

          <div className="space-y-3">
            <div className="flex items-center space-x-3">
              <div className="w-2 h-2 bg-green-400 rounded-full"></div>
              <span className="text-slate-300">
                Use stable, clear video footage
              </span>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-2 h-2 bg-green-400 rounded-full"></div>
              <span className="text-slate-300">
                Ensure good lighting conditions
              </span>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-2 h-2 bg-green-400 rounded-full"></div>
              <span className="text-slate-300">Focus on road surface area</span>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-2 h-2 bg-green-400 rounded-full"></div>
              <span className="text-slate-300">Supported formats: MP4</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Main App Component
const App = () => {
  const [activeTab, setActiveTab] = useState("home");

  return (
    <div className="min-h-screen bg-slate-900">
      <Navigation activeTab={activeTab} setActiveTab={setActiveTab} />

      {activeTab === "home" && <Home setActiveTab={setActiveTab} />}
      {activeTab === "predict" && <Predict />}
    </div>
  );
};

export default App;
