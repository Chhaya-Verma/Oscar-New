import Navbar from '@/components/Navbar';

const Features = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-24 pb-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-display text-3xl font-bold text-foreground">Features</h1>
          <p className="text-muted-foreground mt-4">Coming soon...</p>
        </div>
      </main>
    </div>
  );
};

export default Features;