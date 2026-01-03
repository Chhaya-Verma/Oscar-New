import React, { useState } from 'react';
import { Mic, Cpu, FileText, CheckCircle2 } from 'lucide-react';

const HowItWorks = () => {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      id: 0,
      title: 'Voice Recording',
      description: 'Crystal clear audio capture with noise reduction for perfect transcription results.',
      icon: <Mic className="w-8 h-8" />,
      color: 'from-blue-500 to-cyan-500',
      delay: 'delay-100',
    },
    {
      id: 1,
      title: 'AI Processing',
      description: 'Advanced AI models analyze and transcribe your voice with incredible accuracy.',
      icon: <Cpu className="w-8 h-8" />,
      color: 'from-purple-500 to-pink-500',
      delay: 'delay-200',
    },
    {
      id: 2,
      title: 'Smart Formatting',
      description: 'Automatic punctuation, paragraphs, and formatting for professional output.',
      icon: <FileText className="w-8 h-8" />,
      color: 'from-emerald-500 to-teal-500',
      delay: 'delay-300',
    },
  ];

  return (
    <section className="relative py-20 md:py-32 bg-gradient-to-b from-white via-blue-50/30 to-white overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-100 rounded-full blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-100 rounded-full blur-3xl opacity-20 animate-pulse animation-delay-2000"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <div className="text-center mb-16 md:mb-24 slide-in-down">
          <div className="inline-block mb-4">
            <span className="text-primary font-medium text-sm md:text-base px-4 py-2 bg-primary/10 rounded-full">
              How It Works
            </span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6">
            Powerful Features for Perfect Transcription
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Oscar combines cutting-edge AI technology with intuitive design to deliver the best voice-to-text experience.
          </p>
        </div>

        {/* Desktop View - Interactive Steps */}
        <div className="hidden md:grid md:grid-cols-3 gap-8 mb-12">
          {steps.map((step, index) => (
            <div
              key={step.id}
              onClick={() => setActiveStep(step.id)}
              className="group relative cursor-pointer"
            >
              {/* Connection Line */}
              {index < steps.length - 1 && (
                <div className="absolute top-24 -right-4 w-8 h-1 bg-gradient-to-r from-primary/50 to-transparent group-hover:from-primary transition-all duration-300"></div>
              )}

              {/* Card */}
              <div
                className={`relative h-full p-8 rounded-2xl border-2 transition-all duration-300 ${
                  activeStep === step.id
                    ? `border-primary bg-gradient-to-br ${step.color} shadow-xl scale-105`
                    : 'border-gray-200 bg-white hover:border-primary/30 hover:shadow-lg'
                }`}
              >
                {/* Number Badge */}
                <div className="absolute -top-4 -left-4">
                  <div
                    className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg transition-all duration-300 ${
                      activeStep === step.id
                        ? `bg-gradient-to-br ${step.color} text-white shadow-lg`
                        : 'bg-gray-100 text-gray-600 border-2 border-gray-200'
                    }`}
                  >
                    {index + 1}
                  </div>
                </div>

                {/* Icon */}
                <div
                  className={`w-16 h-16 rounded-xl mb-6 flex items-center justify-center transition-all duration-300 ${
                    activeStep === step.id
                      ? `bg-white/20 text-white shadow-lg`
                      : `bg-gradient-to-br ${step.color} text-white`
                  }`}
                >
                  {step.icon}
                </div>

                {/* Title & Description */}
                <h3
                  className={`text-xl font-bold mb-3 transition-all duration-300 ${
                    activeStep === step.id ? 'text-white' : 'text-foreground'
                  }`}
                >
                  {step.title}
                </h3>
                <p
                  className={`text-sm leading-relaxed transition-all duration-300 ${
                    activeStep === step.id ? 'text-white/90' : 'text-muted-foreground'
                  }`}
                >
                  {step.description}
                </p>

                {/* Animated Border */}
                {activeStep === step.id && (
                  <div className="absolute inset-0 rounded-2xl border-2 border-transparent animate-pulse opacity-0"></div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Mobile View - Timeline */}
        <div className="md:hidden space-y-8">
          {steps.map((step, index) => (
            <div key={step.id} className="relative pl-8">
              {/* Timeline Line */}
              {index !== steps.length - 1 && (
                <div className="absolute left-3.5 top-20 w-1 h-12 bg-gradient-to-b from-primary to-transparent"></div>
              )}

              {/* Timeline Dot */}
              <div className="absolute -left-2 top-0">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg transition-all duration-300 bg-gradient-to-br ${step.color} text-white shadow-lg`}>
                  {index + 1}
                </div>
              </div>

              {/* Card */}
              <div className="bg-white border-2 border-gray-200 rounded-xl p-6 hover:border-primary/50 transition-all duration-300">
                <div className={`w-14 h-14 rounded-lg mb-4 flex items-center justify-center bg-gradient-to-br ${step.color} text-white`}>
                  {step.icon}
                </div>
                <h3 className="text-lg font-bold text-foreground mb-2">{step.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{step.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-full">
            <CheckCircle2 className="w-5 h-5 text-green-600" />
            <span className="text-green-700 font-medium">Ready to experience Oscar?</span>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes pulse-slow {
          0%, 100% {
            opacity: 0.2;
          }
          50% {
            opacity: 0.4;
          }
        }
        
        .animation-delay-2000 {
          animation-delay: 2s;
        }

        .slide-in-down {
          animation: slideInDown 0.6s ease-out;
        }

        @keyframes slideInDown {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </section>
  );
};

export default HowItWorks;
