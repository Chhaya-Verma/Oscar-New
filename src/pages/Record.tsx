import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import { Button } from '@/components/ui/button';
import { Mic, Square, Play, Pause, RotateCcw, ArrowRight, Volume2, CheckCircle2 } from 'lucide-react';

const Record = () => {
  const navigate = useNavigate();
  const [isRecording, setIsRecording] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const [audioBlob, setAudioBlob] = useState<Blob | null>(null);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [waveformData, setWaveformData] = useState<number[]>(Array(28).fill(0));
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const analyzerRef = useRef<AnalyserNode | null>(null);
  const animationRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
      if (audioUrl) URL.revokeObjectURL(audioUrl);
    };
  }, [audioUrl]);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
      const analyzer = audioContext.createAnalyser();
      analyzer.fftSize = 256;
      const source = audioContext.createMediaStreamSource(stream);
      source.connect(analyzer);
      analyzerRef.current = analyzer;

      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      chunksRef.current = [];

      mediaRecorder.ondataavailable = (e) => {
        if (e.data.size > 0) {
          chunksRef.current.push(e.data);
        }
      };

      mediaRecorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: 'audio/webm' });
        setAudioBlob(blob);
        setAudioUrl(URL.createObjectURL(blob));
        stream.getTracks().forEach(track => track.stop());
        if (animationRef.current) cancelAnimationFrame(animationRef.current);
      };

      // Start waveform animation
      const animateWaveform = () => {
        const dataArray = new Uint8Array(analyzer.frequencyBinCount);
        analyzer.getByteFrequencyData(dataArray);
        
        const newWaveform = Array.from(dataArray.slice(0, 28)).map(v => v / 255 * 100);
        setWaveformData(newWaveform);
        
        animationRef.current = requestAnimationFrame(animateWaveform);
      };

      mediaRecorder.start(100);
      setIsRecording(true);
      setIsPaused(false);
      animateWaveform();
      
      timerRef.current = setInterval(() => {
        setRecordingTime(prev => prev + 1);
      }, 1000);
    } catch (error) {
      console.error('Error accessing microphone:', error);
    }
  };

  const pauseRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      if (isPaused) {
        // Resume
        mediaRecorderRef.current.resume();
        setIsPaused(false);
        timerRef.current = setInterval(() => {
          setRecordingTime(prev => prev + 1);
        }, 1000);
      } else {
        // Pause
        mediaRecorderRef.current.pause();
        setIsPaused(true);
        if (timerRef.current) clearInterval(timerRef.current);
      }
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      setIsPaused(false);
      if (timerRef.current) clearInterval(timerRef.current);
    }
  };

  const resetRecording = () => {
    setAudioBlob(null);
    if (audioUrl) URL.revokeObjectURL(audioUrl);
    setAudioUrl(null);
    setRecordingTime(0);
    setIsRecording(false);
    setIsPaused(false);
    if (timerRef.current) clearInterval(timerRef.current);
  };

  const handleProcess = () => {
    if (audioBlob) {
      sessionStorage.setItem('audioData', audioUrl || '');
      sessionStorage.setItem('recordingTime', recordingTime.toString());
      navigate('/processing');
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="pt-24 pb-20 min-h-[calc(100vh-80px)] flex items-center">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            {/* Header */}
            <div className="text-center mb-12">
              <h1 className="font-display text-3xl md:text-4xl font-bold mb-4 slide-in-up text-foreground">
                Record Your <span className="text-primary">Voice</span>
              </h1>
              <p className="text-muted-foreground slide-in-up delay-100">
                Press the microphone button and start speaking. Oscar will do the rest.
              </p>
            </div>

            {/* Recording Interface */}
            <div className="glass-card p-8 md:p-12 text-center scale-in delay-200 relative overflow-hidden">
              {/* Animated Background Gradient */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5 pointer-events-none" />
              
              {/* Animated Floating Particles */}
              {isRecording && !isPaused && (
                <>
                  <div className="absolute top-8 left-8 w-4 h-4 bg-primary/30 rounded-full animate-float" style={{ animationDelay: '0s' }} />
                  <div className="absolute top-20 right-12 w-3 h-3 bg-primary/20 rounded-full animate-float" style={{ animationDelay: '1s' }} />
                  <div className="absolute bottom-20 left-12 w-2 h-2 bg-primary/25 rounded-full animate-float" style={{ animationDelay: '2s' }} />
                  <div className="absolute bottom-10 right-20 w-4 h-4 bg-primary/20 rounded-full animate-float" style={{ animationDelay: '0.5s' }} />
                </>
              )}
              
              <div className="relative z-10">
                {/* Recording Status Badge */}
                {isRecording && (
                  <div className="inline-block mb-6 px-4 py-2 bg-primary/10 border border-primary/30 rounded-full">
                    <span className="flex items-center gap-2 text-primary text-sm font-medium">
                      <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                      Recording
                    </span>
                  </div>
                )}

                {/* Animated Waveform Visualization */}
                <div className="h-32 mb-8 flex items-center justify-center gap-1.5">
                  {waveformData.map((height, i) => (
                    <div
                      key={i}
                      className={`w-2 rounded-full transition-all duration-100 ${
                        isRecording && !isPaused
                          ? 'bg-gradient-to-t from-primary via-primary/70 to-primary/30 shadow-lg shadow-primary/50'
                          : audioBlob ? 'bg-primary/40' : 'bg-primary/20'
                      }`}
                      style={{
                        height: `${Math.max(12, height * 1.2)}px`,
                      }}
                    />
                  ))}
                </div>

              {/* Timer with Glow Effect */}
              <div className="relative mb-8">
                {isRecording && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-32 h-32 bg-primary/20 rounded-full blur-2xl animate-pulse" />
                  </div>
                )}
                <div className="font-display text-6xl md:text-7xl font-bold text-foreground relative z-10 tracking-wider">
                  {formatTime(recordingTime)}
                </div>
              </div>

              {/* Recording Controls */}
              <div className="flex items-center justify-center gap-6 mb-8 flex-wrap">
                {!isRecording && !audioBlob && (
                  <Button
                    variant="record"
                    size="icon-xl"
                    onClick={startRecording}
                    className="recording-pulse w-24 h-24 hover:scale-110 transition-transform"
                  >
                    <Mic className="w-12 h-12" />
                  </Button>
                )}

                {isRecording && (
                  <>
                    <Button
                      variant="glass"
                      size="icon-lg"
                      onClick={pauseRecording}
                      className="hover:scale-105 transition-transform"
                    >
                      {isPaused ? <Play className="w-6 h-6" /> : <Pause className="w-6 h-6" />}
                    </Button>
                    <Button
                      variant="destructive"
                      size="icon-xl"
                      onClick={stopRecording}
                      className="w-20 h-20 hover:scale-105 transition-transform"
                    >
                      <Square className="w-8 h-8" />
                    </Button>
                  </>
                )}

                {audioBlob && !isRecording && (
                  <>
                    <Button
                      variant="glass"
                      size="icon-lg"
                      onClick={resetRecording}
                      className="hover:scale-105 transition-transform"
                    >
                      <RotateCcw className="w-6 h-6" />
                    </Button>
                    <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary to-primary/50 flex items-center justify-center shadow-lg shadow-primary/40 hover:scale-105 transition-transform">
                      <Volume2 className="w-8 h-8 text-primary-foreground" />
                    </div>
                    <Button
                      variant="default"
                      size="icon-lg"
                      onClick={handleProcess}
                      className="w-16 h-16 hover:scale-105 transition-transform"
                    >
                      <ArrowRight className="w-6 h-6" />
                    </Button>
                  </>
                )}
              </div>

              {/* Audio Playback with Enhanced Styling */}
              {audioUrl && (
                <div className="slide-in-up mb-6">
                  <div className="bg-secondary/30 rounded-lg p-4 backdrop-blur">
                    <audio
                      src={audioUrl}
                      controls
                      className="w-full"
                    />
                  </div>
                </div>
              )}

              {/* Status Messages with Icons */}
              <div className="relative mt-8 p-4 rounded-lg bg-primary/5 border border-primary/10">
                <p className="text-sm text-muted-foreground font-medium">
                  {!isRecording && !audioBlob && (
                    <span className="flex items-center justify-center gap-2">
                      <span className="text-lg">🎙️</span> Click the microphone to start recording
                    </span>
                  )}
                  {isRecording && isPaused && (
                    <span className="flex items-center justify-center gap-2">
                      <span className="text-lg">⏸️</span> Recording paused - Click play to resume
                    </span>
                  )}
                  {isRecording && !isPaused && (
                    <span className="flex items-center justify-center gap-2">
                      <span className="text-lg animate-bounce">🔴</span> Recording in progress...
                    </span>
                  )}
                  {audioBlob && !isRecording && (
                    <span className="flex items-center justify-center gap-2">
                      <span className="text-lg">✅</span> Recording complete! Review and proceed to transcription
                    </span>
                  )}
                </p>
              </div>
              </div>
            </div>

            {/* Enhanced Tips Section */}
            <div className="grid md:grid-cols-3 gap-4 mt-8">
              {[
                { 
                  icon: '🎙️', 
                  tip: 'Speak clearly and at a steady pace',
                  desc: 'Clear pronunciation helps the AI transcribe accurately',
                  color: 'from-primary/20 to-primary/5',
                  borderColor: 'border-primary/30'
                },
                { 
                  icon: '🔇', 
                  tip: 'Find a quiet environment for best results',
                  desc: 'Background noise can affect transcription quality',
                  color: 'from-secondary/20 to-secondary/5',
                  borderColor: 'border-secondary/30'
                },
                { 
                  icon: '⏱️', 
                  tip: 'Keep recordings under 5 minutes for optimal processing',
                  desc: 'Shorter recordings process faster and more accurately',
                  color: 'from-purple-500/20 to-purple-500/5',
                  borderColor: 'border-purple-500/30'
                },
              ].map((item, i) => (
                <div
                  key={i}
                  className={`glass-card group p-6 text-center slide-in-up hover:scale-105 hover:shadow-lg transition-all duration-300 bg-gradient-to-br ${item.color} border ${item.borderColor} cursor-pointer relative overflow-hidden`}
                  style={{ animationDelay: `${400 + i * 100}ms` }}
                >
                  {/* Hover Background Effect */}
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  
                  <div className="relative z-10">
                    <span className="text-5xl mb-3 block group-hover:scale-110 transition-transform duration-300">{item.icon}</span>
                    <p className="text-sm font-semibold text-foreground mb-2 group-hover:text-primary transition-colors duration-300">{item.tip}</p>
                    <p className="text-xs text-muted-foreground/70">{item.desc}</p>
                    <div className="mt-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <CheckCircle2 className="w-4 h-4 mx-auto text-primary" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Record;