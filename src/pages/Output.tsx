import { useState } from 'react';
import React from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import { CheckCircle, FileText, Clock, Globe } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import RichTextEditor from '@/components/RichTextEditor';

const Output = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [isCopied, setIsCopied] = useState(false);
  const [editableText, setEditableText] = useState('');

  const transcription = {
    text: `Hello, and welcome to this demonstration of Oscar, the AI-powered voice transcription service.

Today, I want to share with you how easy it is to transform your spoken words into beautifully formatted text. Oscar uses advanced artificial intelligence to understand not just your words, but also the context and meaning behind them.

Here are some key features that make Oscar stand out:

First, our real-time processing ensures that your transcriptions are ready in seconds, not hours. 

Second, we support over 50 languages, making Oscar truly accessible to users around the world.

Third, our smart formatting automatically adds punctuation, paragraphs, and structure to your text.

Whether you're a journalist conducting interviews, a student taking lecture notes, or a professional creating documentation, Oscar is here to help you work smarter, not harder.

Thank you for choosing Oscar for your transcription needs!`,
    duration: '2:45',
    wordCount: 156,
    language: 'English',
    accuracy: 99,
  };

  // Initialize editable text on first render
  React.useEffect(() => {
    setEditableText(transcription.text);
  }, [transcription.text]);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(editableText);
    setIsCopied(true);
    toast({
      title: "Copied!",
      description: "Transcription copied to clipboard",
    });
    setTimeout(() => setIsCopied(false), 2000);
  };

  const handleDownload = () => {
    const blob = new Blob([editableText], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'oscar-transcription.txt';
    a.click();
    URL.revokeObjectURL(url);
    toast({
      title: "Downloaded!",
      description: "Transcription saved as TXT file",
    });
  };

  const handleRecordNew = () => {
    navigate('/record');
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="pt-24 pb-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            {/* Header */}
            <div className="text-center mb-8">
              <div className="inline-flex items-center gap-2 text-green-600 mb-4 slide-in-up">
                <CheckCircle className="w-5 h-5" />
                <span className="font-medium">Transcription Complete!</span>
              </div>
              <h1 className="font-display text-3xl md:text-4xl font-bold mb-4 slide-in-up delay-100 text-foreground">
                Your <span className="text-primary">Transcription</span> is Ready
              </h1>
              <p className="text-muted-foreground slide-in-up delay-200">
                Review, edit, and export your beautifully formatted text
              </p>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              {[
                { icon: <Clock className="w-5 h-5" />, label: 'Duration', value: transcription.duration },
                { icon: <FileText className="w-5 h-5" />, label: 'Words', value: transcription.wordCount.toString() },
                { icon: <Globe className="w-5 h-5" />, label: 'Language', value: transcription.language },
                { icon: <CheckCircle className="w-5 h-5" />, label: 'Accuracy', value: `${transcription.accuracy}%` },
              ].map((stat, i) => (
                <div
                  key={i}
                  className="glass-card p-4 text-center slide-in-up"
                  style={{ animationDelay: `${200 + i * 100}ms` }}
                >
                  <div className="text-primary mb-2 flex justify-center">{stat.icon}</div>
                  <p className="text-2xl font-display font-bold text-foreground">{stat.value}</p>
                  <p className="text-xs text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </div>

            {/* Main Output Card */}
            <div className="glass-card p-6 md:p-8 mb-6 scale-in delay-400 relative overflow-hidden">
              {/* Animated Background */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/3 via-transparent to-secondary/3 pointer-events-none" />
              
              <div className="relative z-10">
                {/* Rich Text Editor */}
                <RichTextEditor
                  initialText={transcription.text}
                  onCopy={handleCopy}
                  onDownload={handleDownload}
                  onRecordNew={handleRecordNew}
                  isCopied={isCopied}
                  onTextChange={setEditableText}
                  editableText={editableText}
                />
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Output;