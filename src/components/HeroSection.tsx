import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import FloatingCard from '@/components/FloatingCard';
import { Mic, Zap, FileText, Wand2 } from 'lucide-react';
import AnimatedWaveBackground from '@/components/AnimatedWaveBackground';

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      <AnimatedWaveBackground />
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <p className="text-primary font-medium slide-in-left delay-100 flex items-center gap-2">
                AI-Powered Voice Transcription
              </p>
              <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold leading-tight slide-in-left delay-200 text-foreground">
                Transform Your
                <span className="block text-primary">Voice into Text</span>
              </h1>
              <p className="text-lg text-muted-foreground max-w-lg slide-in-left delay-300">
                Experience the future of transcription. Record your voice and watch Oscar's AI transform it into beautifully formatted text in seconds.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 slide-in-left delay-400">
              <Link to="/record">
                <Button variant="default" size="xl" className="gap-3">
                  <Mic className="w-5 h-5" />
                  Start Recording
                </Button>
              </Link>
            </div>
          </div>

          {/* Right Content - AI Image & Floating Cards */}
          <div className="relative flex justify-center">
            {/* Floating Cards - Left Side */}
            <div className="absolute left-0 top-1/4 z-10 space-y-4">
              <FloatingCard
                icon={<Zap className="w-5 h-5 text-primary" />}
                title="Fast Processing"
                subtitle="Real-time transcription"
                direction="left"
                delay={600}
              />
            </div>

            {/* AI Image with Circle Background */}
            <div className="relative scale-in delay-400 flex flex-col items-center gap-6">
              {/* Animated Circle Background */}
              <div className="relative w-[300px] md:w-[400px] h-[300px] md:h-[400px]">
                {/* Outer glowing circle */}
                <div className="absolute inset-0 rounded-full bg-gradient-to-r from-primary/20 to-primary/10 blur-3xl animate-pulse"></div>
                
                {/* Middle circle with gradient border */}
                <div className="absolute inset-0 rounded-full border-2 border-primary/40 animate-spin-slow" style={{ animationDuration: '8s' }}></div>
                
                {/* Inner circle */}
                <div className="absolute inset-4 rounded-full bg-gradient-to-br from-primary/10 to-transparent border border-primary/20 flex items-center justify-center">
                  {/* AI Image */}
                  <img
                    src="/image-wm.png"
                    alt="Oscar AI Assistant"
                    className="w-[90%] h-[90%] object-cover rounded-full float-animation"
                  />
                </div>
              </div>
            </div>

            {/* Floating Cards - Right Side */}
            <div className="absolute right-0 top-1/3 z-10 space-y-4">
              <FloatingCard
                icon={<FileText className="w-5 h-5 text-primary" />}
                title="Smart Format"
                subtitle="Auto-punctuation"
                direction="right"
                delay={800}
              />
              <FloatingCard
                icon={<Wand2 className="w-5 h-5 text-primary" />}
                title="AI Enhanced"
                subtitle="Context aware"
                direction="right"
                delay={900}
                className="mr-8"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;