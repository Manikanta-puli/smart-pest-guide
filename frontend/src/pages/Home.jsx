import { useNavigate } from 'react-router-dom';
import { Leaf, Cloud, Activity } from 'lucide-react';

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen">
      {/* Navbar */}
      <nav className="bg-white/80 backdrop-blur-sm border-b border-border/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center">
              <Leaf className="w-7 h-7 text-white" />
            </div>
            <span className="text-2xl font-heading font-bold text-foreground">Smart Pest Guide</span>
          </div>
          <div className="flex items-center gap-8">
            <a href="#" className="text-foreground hover:text-primary font-medium" data-testid="nav-home">Home</a>
            <a href="#" className="text-foreground hover:text-primary font-medium" data-testid="nav-diagnosis-tool">Diagnosis Tool</a>
            <a href="#" className="text-foreground hover:text-primary font-medium" data-testid="nav-about">About</a>
            <a href="#" className="text-foreground hover:text-primary font-medium" data-testid="nav-contact">Contact</a>
            <button
              onClick={() => navigate('/diagnosis')}
              className="bg-primary text-white hover:bg-primary/90 rounded-full px-6 py-3 font-medium shadow-lg hover:-translate-y-0.5 transition-all"
              data-testid="nav-start-diagnosis-btn"
            >
              Start Diagnosis
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <h1 className="text-5xl lg:text-6xl font-heading font-bold text-foreground leading-tight tracking-tight">
              Diagnose Plant Diseases with{' '}
              <span className="text-primary">AI Precision</span>
            </h1>
            <p className="text-xl text-foreground/70 leading-relaxed">
              Get instant, intelligent pest control recommendations powered by deep learning and real-time weather data. Protect your crops with confidence.
            </p>
            <div className="flex gap-4">
              <button
                onClick={() => navigate('/diagnosis')}
                className="bg-primary text-white hover:bg-primary/90 rounded-full px-8 py-6 text-lg font-medium shadow-lg hover:-translate-y-1 transition-all"
                data-testid="hero-start-diagnosis-btn"
              >
                Start Free Diagnosis
              </button>
              <button
                className="bg-secondary text-primary hover:bg-secondary/80 rounded-full px-8 py-6 text-lg font-medium transition-all"
                data-testid="hero-learn-more-btn"
              >
                Learn More
              </button>
            </div>
          </div>
          <div className="rounded-3xl overflow-hidden shadow-2xl">
            <img
              src="https://images.unsplash.com/photo-1672414447932-51d63205d812?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzV8MHwxfHNlYXJjaHwyfHxsdXNoJTIwZ3JlZW4lMjBmYXJtJTIwZmllbGQlMjBzdW5ueXxlbnwwfHx8fDE3NjU1MTA3MzF8MA&ixlib=rb-4.1.0&q=85"
              alt="Lush green farm field"
              className="w-full h-full object-cover"
              data-testid="hero-image"
            />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-heading font-bold text-center text-foreground mb-4">
            Advanced Agricultural Intelligence
          </h2>
          <p className="text-center text-foreground/70 text-lg mb-16 max-w-3xl mx-auto">
            Our AI-powered system combines cutting-edge technology with agricultural expertise to deliver precise, actionable insights for your crops.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div
              className="bg-white rounded-3xl border border-border/20 shadow-sm hover:shadow-md transition-all duration-300 p-6"
              data-testid="feature-card-ai-detection"
            >
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-6">
                <Leaf className="w-9 h-9 text-primary" />
              </div>
              <h3 className="text-2xl font-heading font-bold text-foreground mb-4">AI Disease Detection</h3>
              <p className="text-foreground/70 leading-relaxed">
                Advanced deep learning models analyze plant images to identify diseases with high accuracy.
              </p>
            </div>

            {/* Feature 2 */}
            <div
              className="bg-white rounded-3xl border border-border/20 shadow-sm hover:shadow-md transition-all duration-300 p-6"
              data-testid="feature-card-weather"
            >
              <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mb-6">
                <Cloud className="w-9 h-9 text-blue-600" />
              </div>
              <h3 className="text-2xl font-heading font-bold text-foreground mb-4">Weather Integration</h3>
              <p className="text-foreground/70 leading-relaxed">
                Real-time weather data helps provide context-aware recommendations for your location.
              </p>
            </div>

            {/* Feature 3 */}
            <div
              className="bg-white rounded-3xl border border-border/20 shadow-sm hover:shadow-md transition-all duration-300 p-6"
              data-testid="feature-card-recommendations"
            >
              <div className="w-16 h-16 bg-accent/30 rounded-2xl flex items-center justify-center mb-6">
                <Activity className="w-9 h-9 text-primary" />
              </div>
              <h3 className="text-2xl font-heading font-bold text-foreground mb-4">Smart Recommendations</h3>
              <p className="text-foreground/70 leading-relaxed">
                Get customized pest control solutions with precise dosage guidelines and safety tips.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
