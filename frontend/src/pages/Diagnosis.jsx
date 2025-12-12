import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Camera, MapPin, Sparkles, AlertCircle, RefreshCw, Leaf } from 'lucide-react';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Diagnosis = () => {
  const navigate = useNavigate();
  const [image, setImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [location, setLocation] = useState('');
  const [cropType, setCropType] = useState('Tomato');
  const [autoDetectionFailed, setAutoDetectionFailed] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(file);
      setImagePreview(URL.createObjectURL(file));
      // Simulate auto-detection failure after upload
      setTimeout(() => {
        setAutoDetectionFailed(true);
      }, 1500);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith('image/')) {
      setImage(file);
      setImagePreview(URL.createObjectURL(file));
      setTimeout(() => {
        setAutoDetectionFailed(true);
      }, 1500);
    }
  };

  const retryAutoDetection = () => {
    setAutoDetectionFailed(false);
    setTimeout(() => {
      setAutoDetectionFailed(true);
    }, 1500);
  };

  const convertToBase64 = (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => {
        // Remove the data:image/...;base64, prefix
        const base64 = reader.result.split(',')[1];
        resolve(base64);
      };
      reader.onerror = (error) => reject(error);
    });
  };

  const handleDiagnose = async () => {
    if (!image || !location) {
      setError('Please upload an image and enter your location');
      return;
    }

    setLoading(true);
    setError('');

    try {
      // Convert image to base64
      const imageBase64 = await convertToBase64(image);

      // Make API request
      const response = await axios.post(`${API}/diagnose`, {
        image_base64: imageBase64,
        location: location,
        crop_type: cropType
      });

      // Navigate to results page with data
      navigate('/results', { state: { diagnosisData: response.data } });
    } catch (err) {
      console.error('Diagnosis error:', err);
      setError('Failed to process diagnosis. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen">
      {/* Navbar */}
      <nav className="bg-white/80 backdrop-blur-sm border-b border-border/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => navigate('/')}>
            <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center">
              <Leaf className="w-7 h-7 text-white" />
            </div>
            <span className="text-2xl font-heading font-bold text-foreground">Smart Pest Guide</span>
          </div>
          <div className="flex items-center gap-8">
            <a href="/" className="text-foreground hover:text-primary font-medium" data-testid="nav-home">Home</a>
            <a href="#" className="text-primary font-medium" data-testid="nav-diagnosis-tool">Diagnosis Tool</a>
            <a href="#" className="text-foreground hover:text-primary font-medium" data-testid="nav-about">About</a>
            <a href="#" className="text-foreground hover:text-primary font-medium" data-testid="nav-contact">Contact</a>
          </div>
        </div>
      </nav>

      <div className="max-w-4xl mx-auto px-6 py-12">
        <div className="space-y-8">
          {/* Plant Image Upload */}
          <div className="bg-white rounded-3xl border border-border/20 shadow-sm p-8" data-testid="image-upload-section">
            <div className="flex items-center gap-3 mb-6">
              <Camera className="w-6 h-6 text-foreground" />
              <h2 className="text-2xl font-heading font-bold text-foreground">Plant Image</h2>
            </div>

            {!imagePreview ? (
              <div
                className="border-2 border-dashed border-primary/30 hover:border-primary/50 rounded-2xl p-12 text-center cursor-pointer transition-colors bg-secondary/30"
                onDragOver={handleDragOver}
                onDrop={handleDrop}
                onClick={() => document.getElementById('imageInput').click()}
                data-testid="image-dropzone"
              >
                <div className="flex flex-col items-center gap-4">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
                    <Camera className="w-8 h-8 text-primary" />
                  </div>
                  <div>
                    <p className="text-lg font-medium text-foreground mb-2">
                      Drop your plant image here, or click to browse
                    </p>
                    <p className="text-sm text-foreground/60">Supports JPG, PNG up to 10MB</p>
                  </div>
                </div>
                <input
                  id="imageInput"
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handleImageUpload}
                  data-testid="image-input"
                />
              </div>
            ) : (
              <div className="space-y-4">
                <div className="rounded-2xl overflow-hidden border border-border/20">
                  <img
                    src={imagePreview}
                    alt="Plant preview"
                    className="w-full h-64 object-cover"
                    data-testid="image-preview"
                  />
                </div>
                <button
                  onClick={() => {
                    setImage(null);
                    setImagePreview(null);
                    setAutoDetectionFailed(false);
                  }}
                  className="text-primary hover:text-primary/80 text-sm font-medium"
                  data-testid="change-image-btn"
                >
                  Click to change image
                </button>
              </div>
            )}
          </div>

          {/* AI Crop Detection */}
          <div className="bg-white rounded-3xl border border-border/20 shadow-sm p-8" data-testid="crop-detection-section">
            <div className="flex items-center gap-3 mb-6">
              <Sparkles className="w-6 h-6 text-foreground" />
              <h2 className="text-2xl font-heading font-bold text-foreground">AI Crop Detection</h2>
            </div>

            {!image ? (
              <div className="bg-secondary/50 rounded-xl p-6 text-center">
                <p className="text-foreground/60">Upload an image to automatically detect the crop type</p>
              </div>
            ) : autoDetectionFailed ? (
              <div className="space-y-4">
                <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-yellow-600 mt-0.5" />
                  <div className="flex-1">
                    <p className="text-yellow-800 font-medium">Auto-detection failed</p>
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground block">Select Crop Type</label>
                  <select
                    value={cropType}
                    onChange={(e) => setCropType(e.target.value)}
                    className="w-full bg-white border border-border rounded-xl h-12 px-4 text-foreground focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                    data-testid="crop-type-select"
                  >
                    <option value="Tomato">Tomato</option>
                    <option value="Potato">Potato</option>
                    <option value="Corn">Corn</option>
                    <option value="Wheat">Wheat</option>
                    <option value="Rice">Rice</option>
                  </select>
                </div>
                <button
                  onClick={retryAutoDetection}
                  className="flex items-center gap-2 text-primary hover:text-primary/80 text-sm font-medium"
                  data-testid="retry-auto-detection-btn"
                >
                  <RefreshCw className="w-4 h-4" />
                  Try Auto-Detection Again
                </button>
              </div>
            ) : (
              <div className="bg-secondary/50 rounded-xl p-6 text-center">
                <p className="text-foreground/60">Analyzing image...</p>
              </div>
            )}
          </div>

          {/* Location */}
          <div className="bg-white rounded-3xl border border-border/20 shadow-sm p-8" data-testid="location-section">
            <div className="flex items-center gap-3 mb-6">
              <MapPin className="w-6 h-6 text-foreground" />
              <h2 className="text-2xl font-heading font-bold text-foreground">Location</h2>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground block">
                Enter your city or region
              </label>
              <input
                type="text"
                placeholder="e.g., California, USA"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full bg-white border border-border rounded-xl h-12 px-4 text-foreground placeholder:text-foreground/40 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                data-testid="location-input"
              />
            </div>
          </div>

          {/* Error Message */}
          {error && (
            <div className="bg-red-50 border border-red-200 rounded-xl p-4 flex items-start gap-3" data-testid="error-message">
              <AlertCircle className="w-5 h-5 text-red-600 mt-0.5" />
              <p className="text-red-800">{error}</p>
            </div>
          )}

          {/* Diagnose Button */}
          <button
            onClick={handleDiagnose}
            disabled={loading}
            className="w-full bg-primary text-white hover:bg-primary/90 rounded-full px-8 py-6 text-lg font-medium shadow-lg hover:-translate-y-1 transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0"
            data-testid="diagnose-btn"
          >
            {loading ? 'Processing...' : 'Get Diagnosis & Recommendations'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Diagnosis;
