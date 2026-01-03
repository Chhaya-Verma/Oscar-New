import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import { Sparkles, Brain, FileText, CheckCircle, Zap } from 'lucide-react';

const Processing = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(0);
  const [progress, setProgress] = useState(0);

  const steps = [
    { icon: <Sparkles className="w-6 h-6" />, title: 'Analyzing Audio', description: 'Processing sound waves...' },
    { icon: <Brain className="w-6 h-6" />, title: 'AI Recognition', description: 'Understanding speech patterns...' },
    { icon: <FileText className="w-6 h-6" />, title: 'Formatting', description: 'Structuring your text...' },
    { icon: <CheckCircle className="w-6 h-6" />, title: 'Complete', description: 'Ready to view!' },
  ];

  useEffect(() => {
    const progressInterval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          setTimeout(() => navigate('/output'), 500);
          return 100;
        }
        return prev + 2;
      });
    }, 100);

    const stepInterval = setInterval(() => {
      setCurrentStep(prev => {
        if (prev >= steps.length - 1) {
          clearInterval(stepInterval);
          return prev;
        }
        return prev + 1;
      });
    }, 1500);

    return () => {
      clearInterval(progressInterval);
      clearInterval(stepInterval);
    };
  }, [navigate]);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="pt-24 pb-20 min-h-[calc(100vh-80px)] flex items-center">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            {/* Header */}
            <div className="mb-12">
              <h1 className="font-display text-3xl md:text-4xl font-bold mb-4 slide-in-up text-foreground">
                <span className="text-primary">Processing</span> Your Audio
              </h1>
              <p className="text-muted-foreground slide-in-up delay-100">
                Oscar's AI is working its magic...
              </p>
            </div>

            {/* Processing Animation */}
            <div className="glass-card p-8 md:p-12 scale-in delay-200 relative overflow-hidden">
              {/* Animated Background */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5 pointer-events-none" />
              
              {/* Animated Floating Particles */}
              <div className="absolute top-8 left-8 w-3 h-3 bg-primary/30 rounded-full animate-float" style={{ animationDelay: '0s' }} />
              <div className="absolute top-1/4 right-12 w-2 h-2 bg-primary/20 rounded-full animate-float" style={{ animationDelay: '1s' }} />
              <div className="absolute bottom-1/3 left-12 w-4 h-4 bg-primary/25 rounded-full animate-float" style={{ animationDelay: '2s' }} />
              <div className="absolute bottom-12 right-16 w-3 h-3 bg-primary/20 rounded-full animate-float" style={{ animationDelay: '0.5s' }} />
              
              <div className="relative z-10">
                {/* Central Animation with Multiple Rings */}
                <div className="relative w-48 h-48 mx-auto mb-8">
                  {/* Outer Glow */}
                  <div className="absolute -inset-4 rounded-full bg-gradient-to-r from-primary/20 to-secondary/20 blur-2xl animate-pulse" />
                  
                  {/* Outer Ring 1 */}
                  <div className="absolute inset-0 rounded-full border-2 border-primary/40 animate-ping" style={{ animationDuration: '2s' }} />
                  
                  {/* Outer Ring 2 - Rotating */}
                  <div 
                    className="absolute inset-0 rounded-full border-3 border-transparent border-t-primary border-r-primary/50"
                    style={{ animationDuration: '3s', animation: 'spin 3s linear infinite' }}
                  />
                  
                  {/* Middle Ring - Reverse Rotating */}
                  <div 
                    className="absolute inset-4 rounded-full border-2 border-transparent border-b-primary/60 border-l-primary/40"
                    style={{ animationDuration: '2s', animation: 'spin 2s linear infinite reverse' }}
                  />
                  
                  {/* Inner Circle */}
                  <div className="absolute inset-8 rounded-full bg-gradient-to-br from-primary/10 to-transparent border border-primary/30 flex items-center justify-center">
                    {/* Center Icon with Bounce */}
                    <div className="text-primary text-6xl animate-bounce" style={{ animationDuration: '1.5s' }}>
                      {steps[currentStep].icon}
                    </div>
                  </div>
                </div>

              {/* Current Step with Better Styling */}
              <div className="mb-8 h-20 flex flex-col items-center justify-center">
                <h2 className="font-display text-2xl font-bold mb-2 text-primary">
                  {steps[currentStep].title}
                </h2>
                <p className="text-muted-foreground text-sm">
                  {steps[currentStep].description}
                </p>
              </div>

              {/* Progress Bar with Gradient */}
              <div className="w-full max-w-md mx-auto mb-8">
                <div className="h-3 bg-secondary rounded-full overflow-hidden border border-primary/20 shadow-lg shadow-primary/20">
                  <div
                    className="h-full bg-gradient-to-r from-primary via-primary to-primary/70 transition-all duration-300 ease-out rounded-full shadow-lg shadow-primary/50"
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <p className="text-sm text-muted-foreground mt-3 font-semibold">{progress}% Complete</p>
              </div>

              {/* Steps Indicator */}
              <div className="flex justify-center gap-4 mb-8">
                {steps.map((step, i) => (
                  <div key={i} className="flex flex-col items-center gap-2">
                    <div
                      className={`w-4 h-4 rounded-full transition-all duration-300 ${
                        i <= currentStep
                          ? 'bg-primary scale-100 shadow-lg shadow-primary/50'
                          : 'bg-secondary scale-75'
                      }`}
                    />
                    <span className="text-xs text-muted-foreground hidden sm:block">{step.title.split(' ')[0]}</span>
                  </div>
                ))}
              </div>

              {/* Animated Status with Icons */}
              <div className="bg-primary/5 border border-primary/20 rounded-lg p-4 mb-6">
                <p className="text-sm text-muted-foreground flex items-center justify-center gap-2 font-medium">
                  <span className="text-lg">
                    {steps[currentStep].title === 'Complete' ? '🎉' : '⚙️'}
                  </span>
                  {steps[currentStep].title === 'Complete' 
                    ? 'Processing complete! Redirecting...' 
                    : `Processing step ${currentStep + 1} of ${steps.length}`}
                </p>
              </div>

              {/* Loading Dots Animation */}
              <div className="flex justify-center gap-3">
                <div className="w-3 h-3 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0s', animationDuration: '1.4s' }} />
                <div className="w-3 h-3 bg-primary/70 rounded-full animate-bounce" style={{ animationDelay: '0.2s', animationDuration: '1.4s' }} />
                <div className="w-3 h-3 bg-primary/40 rounded-full animate-bounce" style={{ animationDelay: '0.4s', animationDuration: '1.4s' }} />
              </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Processing;