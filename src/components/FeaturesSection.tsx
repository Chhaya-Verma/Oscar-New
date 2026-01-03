import FeatureCard from '@/components/FeatureCard';
import { Mic, Wand2, FileText } from 'lucide-react';

const FeaturesSection = () => {
  const features = [
    {
      icon: <Mic className="w-7 h-7" />,
      title: 'Voice Recording',
      description: 'Crystal clear audio capture with noise reduction for perfect transcription results.',
    },
    {
      icon: <Wand2 className="w-7 h-7" />,
      title: 'AI Processing',
      description: 'Advanced AI models analyze and transcribe your voice with incredible accuracy.',
    },
    {
      icon: <FileText className="w-7 h-7" />,
      title: 'Smart Formatting',
      description: 'Automatic punctuation, paragraphs, and formatting for professional output.',
    },
  ];

  return (
    <section className="py-20 md:py-32 relative">
      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-primary font-medium mb-4 slide-in-up">How It Works</p>
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-4 slide-in-up delay-100 text-foreground">
            Powerful Features for
            <span className="text-primary"> Perfect Transcription</span>
          </h2>
          <p className="text-muted-foreground slide-in-up delay-200">
            Oscar combines cutting-edge AI technology with intuitive design to deliver the best voice-to-text experience.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <FeatureCard
              key={index}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
              delay={300 + index * 100}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;