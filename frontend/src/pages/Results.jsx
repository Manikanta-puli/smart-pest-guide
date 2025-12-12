import { useLocation, useNavigate } from 'react-router-dom';
import { Leaf, Cloud, Thermometer, Droplets, Wind, Gauge, AlertCircle, CheckCircle2, Info } from 'lucide-react';
import { useEffect, useState } from 'react';

const Results = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [diagnosisData, setDiagnosisData] = useState(null);

  useEffect(() => {
    if (location.state?.diagnosisData) {
      setDiagnosisData(location.state.diagnosisData);
    } else {
      // Redirect to diagnosis page if no data
      navigate('/diagnosis');
    }
  }, [location, navigate]);

  if (!diagnosisData) {
    return <div>Loading...</div>;
  }

  const { disease, confidence, severity, description, weather, pesticide_recommendations, safety_guidelines } = diagnosisData;

  // Determine severity color
  const getSeverityColor = (sev) => {
    if (sev === 'High') return 'text-destructive';
    if (sev === 'Moderate') return 'text-warning';
    return 'text-green-600';
  };

  const getWeatherImpact = () => {
    if (weather.humidity > 70) {
      return 'High humidity detected - disease may spread rapidly. Immediate treatment recommended.';
    } else if (weather.humidity > 50) {
      return 'Moderate conditions - follow standard treatment protocols';
    } else {
      return 'Low humidity conditions - favorable for treatment application';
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
            <a href="/diagnosis" className="text-foreground hover:text-primary font-medium" data-testid="nav-diagnosis-tool">Diagnosis Tool</a>
            <a href="#" className="text-foreground hover:text-primary font-medium" data-testid="nav-about">About</a>
            <a href="#" className="text-foreground hover:text-primary font-medium" data-testid="nav-contact">Contact</a>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Diagnosis Results Card */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-3xl border border-border/20 shadow-sm p-8" data-testid="diagnosis-results-card">
              <h2 className="text-3xl font-heading font-bold text-foreground mb-6">Diagnosis Results</h2>
              
              <div className="space-y-6">
                <div className="flex justify-between items-start" data-testid="disease-detected">
                  <span className="text-foreground/70 font-medium">Disease Detected:</span>
                  <span className="text-destructive font-bold text-xl">{disease}</span>
                </div>

                <div className="flex justify-between items-start" data-testid="confidence-level">
                  <span className="text-foreground/70 font-medium">Confidence:</span>
                  <span className="text-green-600 font-bold text-xl">{confidence.toFixed(0)}%</span>
                </div>

                <div className="flex justify-between items-start" data-testid="severity-level">
                  <span className="text-foreground/70 font-medium">Severity:</span>
                  <span className={`${getSeverityColor(severity)} font-bold text-xl`}>{severity}</span>
                </div>

                <div className="pt-4 border-t border-border/20">
                  <p className="text-foreground/70 leading-relaxed">{description}</p>
                </div>
              </div>
            </div>

            <button
              onClick={() => navigate('/diagnosis')}
              className="w-full bg-primary text-white hover:bg-primary/90 rounded-full px-8 py-4 text-lg font-medium shadow-lg hover:-translate-y-1 transition-all"
              data-testid="new-diagnosis-btn"
            >
              Start New Diagnosis
            </button>
          </div>

          {/* Weather & Treatment Section */}
          <div className="lg:col-span-7 space-y-6">
            {/* Weather Analysis */}
            <div className="bg-white rounded-3xl border border-border/20 shadow-sm p-8" data-testid="weather-section">
              <h2 className="text-3xl font-heading font-bold text-foreground mb-6">Weather Analysis & Treatment Timing</h2>
              
              <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
                <div className="text-center" data-testid="weather-temperature">
                  <div className="flex flex-col items-center gap-2">
                    <Thermometer className="w-6 h-6 text-primary" />
                    <span className="text-sm text-foreground/60">Temperature</span>
                    <span className="text-xl font-bold text-foreground">{weather.temperature}°C</span>
                  </div>
                </div>

                <div className="text-center" data-testid="weather-humidity">
                  <div className="flex flex-col items-center gap-2">
                    <Droplets className="w-6 h-6 text-blue-600" />
                    <span className="text-sm text-foreground/60">Humidity</span>
                    <span className="text-xl font-bold text-foreground">{weather.humidity}%</span>
                  </div>
                </div>

                <div className="text-center" data-testid="weather-condition">
                  <div className="flex flex-col items-center gap-2">
                    <Cloud className="w-6 h-6 text-gray-600" />
                    <span className="text-sm text-foreground/60">Conditions</span>
                    <span className="text-xl font-bold text-foreground">{weather.condition}</span>
                  </div>
                </div>

                <div className="text-center" data-testid="weather-pressure">
                  <div className="flex flex-col items-center gap-2">
                    <Gauge className="w-6 h-6 text-primary" />
                    <span className="text-sm text-foreground/60">Pressure</span>
                    <span className="text-xl font-bold text-foreground">{weather.pressure} hPa</span>
                  </div>
                </div>

                <div className="text-center" data-testid="weather-wind">
                  <div className="flex flex-col items-center gap-2">
                    <Wind className="w-6 h-6 text-blue-600" />
                    <span className="text-sm text-foreground/60">Wind Speed</span>
                    <span className="text-xl font-bold text-foreground">{weather.wind_speed} km/h</span>
                  </div>
                </div>
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-xl p-4" data-testid="weather-impact">
                <p className="text-sm font-medium text-foreground/70 mb-1">Weather Impact Assessment:</p>
                <p className="text-foreground">{getWeatherImpact()}</p>
              </div>
            </div>

            {/* Treatment Recommendations */}
            <div className="bg-white rounded-3xl border border-border/20 shadow-sm p-8" data-testid="treatment-section">
              <h2 className="text-3xl font-heading font-bold text-foreground mb-6">Treatment Recommendations</h2>
              
              <div className="space-y-4">
                {pesticide_recommendations.map((rec, index) => (
                  <div
                    key={index}
                    className="border border-border/20 rounded-2xl p-5 hover:shadow-md transition-shadow"
                    data-testid={`recommendation-${index}`}
                  >
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                        <span className="text-white font-bold text-sm">{index + 1}</span>
                      </div>
                      <div className="flex-1">
                        <h3 className="font-bold text-foreground text-lg mb-2">{rec.name}</h3>
                        <div className="space-y-2 text-sm text-foreground/70">
                          <p><strong>Dosage:</strong> {rec.dosage}</p>
                          <p><strong>Timing:</strong> {rec.timing}</p>
                          <p><strong>Safety:</strong> {rec.safety}</p>
                          {rec.weather_impact && (
                            <p className="text-primary font-medium"><strong>Weather Note:</strong> {rec.weather_impact}</p>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Safety Guidelines */}
            <div className="bg-yellow-50 border-2 border-yellow-200 rounded-3xl p-8" data-testid="safety-section">
              <div className="flex items-center gap-3 mb-6">
                <Info className="w-6 h-6 text-yellow-800" />
                <h2 className="text-2xl font-heading font-bold text-foreground">Safety Guidelines:</h2>
              </div>
              
              <ul className="space-y-3">
                {safety_guidelines.map((guideline, index) => (
                  <li key={index} className="flex items-start gap-3" data-testid={`safety-guideline-${index}`}>
                    <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span className="text-foreground/80">{guideline}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Results;
