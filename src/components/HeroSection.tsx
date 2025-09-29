import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Sprout, Users, Trophy, Zap } from "lucide-react";

interface HeroSectionProps {
  onGetStarted: () => void;
  onLearnMore: () => void;
}

export const HeroSection = ({ onGetStarted, onLearnMore }: HeroSectionProps) => {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-hero overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-20 animate-float">
          <Sprout className="h-16 w-16 text-white" />
        </div>
        <div className="absolute top-40 right-32 animate-float" style={{ animationDelay: '1s' }}>
          <Users className="h-12 w-12 text-white" />
        </div>
        <div className="absolute bottom-40 left-32 animate-float" style={{ animationDelay: '2s' }}>
          <Trophy className="h-14 w-14 text-white" />
        </div>
        <div className="absolute bottom-20 right-20 animate-float" style={{ animationDelay: '0.5s' }}>
          <Zap className="h-10 w-10 text-white" />
        </div>
      </div>

      <div className="container mx-auto px-4 text-center relative z-10">
        <div className="max-w-4xl mx-auto space-y-8">
          {/* Badge */}
          <Badge 
            variant="secondary" 
            className="bg-white/20 text-white border-white/30 hover:bg-white/30 transition-all duration-300"
          >
            🌱 Transforming Agriculture Through Gamification
          </Badge>

          {/* Main Heading */}
          <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight">
            Grow Smarter,
            <br />
            <span className="bg-gradient-to-r from-white to-white/80 bg-clip-text text-transparent">
              Farm Better
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto leading-relaxed">
            Join thousands of farmers transforming agriculture through interactive missions, 
            sustainable practices, and community-driven learning.
          </p>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-2xl mx-auto">
            <div className="bg-white/10 backdrop-blur-md rounded-lg p-6 border border-white/20">
              <div className="text-3xl font-bold text-white">10,000+</div>
              <div className="text-white/80">Active Farmers</div>
            </div>
            <div className="bg-white/10 backdrop-blur-md rounded-lg p-6 border border-white/20">
              <div className="text-3xl font-bold text-white">500+</div>
              <div className="text-white/80">Sustainable Practices</div>
            </div>
            <div className="bg-white/10 backdrop-blur-md rounded-lg p-6 border border-white/20">
              <div className="text-3xl font-bold text-white">85%</div>
              <div className="text-white/80">Improved Yields</div>
            </div>
          </div>

          {/* Call to Action */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button 
              onClick={onGetStarted}
              size="lg"
              className="bg-white text-primary hover:bg-white/90 shadow-glow hover:shadow-nature transition-all duration-300 transform hover:scale-105"
            >
              <Sprout className="h-5 w-5 mr-2" />
              Start Your Farming Journey
            </Button>
            
            <Button 
              onClick={onLearnMore}
              variant="outline"
              size="lg"
              className="border-white/30 text-green-400 hover:bg-white/10 hover:border-white/50 hover:text-green-300 transition-all duration-300"
            >
              Learn More
            </Button>
          </div>

          {/* Feature highlights */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 max-w-4xl mx-auto pt-12">
            <div className="text-center">
              <div className="bg-white/10 backdrop-blur-md rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-3">
                <Sprout className="h-8 w-8 text-white" />
              </div>
              <h3 className="font-semibold text-white mb-1">Interactive Missions</h3>
              <p className="text-sm text-white/80">Learn through engaging challenges</p>
            </div>
            
            <div className="text-center">
              <div className="bg-white/10 backdrop-blur-md rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-3">
                <Trophy className="h-8 w-8 text-white" />
              </div>
              <h3 className="font-semibold text-white mb-1">Earn Rewards</h3>
              <p className="text-sm text-white/80">Points, badges, and real benefits</p>
            </div>
            
            <div className="text-center">
              <div className="bg-white/10 backdrop-blur-md rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-3">
                <Users className="h-8 w-8 text-white" />
              </div>
              <h3 className="font-semibold text-white mb-1">Community Driven</h3>
              <p className="text-sm text-white/80">Connect with fellow farmers</p>
            </div>
            
            <div className="text-center">
              <div className="bg-white/10 backdrop-blur-md rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-3">
                <Zap className="h-8 w-8 text-white" />
              </div>
              <h3 className="font-semibold text-white mb-1">Sustainable Practices</h3>
              <p className="text-sm text-white/80">Eco-friendly farming methods</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
