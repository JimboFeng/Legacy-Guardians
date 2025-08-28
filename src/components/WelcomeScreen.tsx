import { Button } from './ui/button';
import { Shield, Compass, Map, Play, Sparkles } from 'lucide-react';

interface WelcomeScreenProps {
  onStartAdventure: () => void;
}

export default function WelcomeScreen({ onStartAdventure }: WelcomeScreenProps) {
  return (
    <div className="min-h-screen relative overflow-hidden bg-black">
      {/* Animated Background Layer 1 - Virtual Financial Cityscape */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat animate-pulse"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1647368094557-56c81ca9ec9a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aXJ0dWFsJTIwZmluYW5jaWFsJTIwd29ybGQlMjBjaXR5c2NhcGUlMjBvdmVydmlld3xlbnwxfHx8fDE3NTYwODI4MTl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral')`,
          animationDuration: '4s'
        }}
      />
      
      {/* Animated Background Layer 2 - Futuristic Finance Digital Landscape */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-70 animate-pulse"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1719759794013-56e4431d5240?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmdXR1cmlzdGljJTIwZmluYW5jZSUyMGRpZ2l0YWwlMjBsYW5kc2NhcGUlMjBwYW5vcmFtaWN8ZW58MXx8fHwxNzU2MDgyODIzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral')`,
          animationDuration: '6s',
          animationDelay: '1s'
        }}
      />

      {/* Animated Background Layer 3 - Crypto Network */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-40 animate-pulse"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1602272367965-c762564d2932?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcnlwdG8lMjBibG9ja2NoYWluJTIwZmluYW5jaWFsJTIwbmV0d29yayUyMHdvcmxkfGVufDF8fHx8MTc1NjA4MjgyNXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral')`,
          animationDuration: '8s',
          animationDelay: '2s'
        }}
      />

      {/* Dynamic Color Overlay for Neon Effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900/80 via-blue-900/70 to-cyan-900/80 animate-pulse" style={{animationDuration: '3s'}} />
      
      {/* Additional Neon Glow Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent animate-pulse" style={{animationDuration: '5s', animationDelay: '1.5s'}} />

      {/* Floating Animated Finance Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Crypto symbols floating */}
        <div className="absolute top-20 left-20 w-12 h-12 bg-yellow-400 rounded-full opacity-80 animate-bounce shadow-lg shadow-yellow-400/50" style={{animationDelay: '0s', animationDuration: '3s'}} />
        <div className="absolute top-32 right-32 w-8 h-8 bg-green-400 rounded-full opacity-70 animate-bounce shadow-lg shadow-green-400/50" style={{animationDelay: '1s', animationDuration: '4s'}} />
        <div className="absolute bottom-40 left-32 w-16 h-16 bg-blue-400 rounded-full opacity-60 animate-bounce shadow-lg shadow-blue-400/50" style={{animationDelay: '2s', animationDuration: '5s'}} />
        <div className="absolute top-60 left-1/3 w-6 h-6 bg-purple-400 rounded-full opacity-90 animate-bounce shadow-lg shadow-purple-400/50" style={{animationDelay: '0.5s', animationDuration: '3.5s'}} />
        <div className="absolute bottom-20 right-20 w-20 h-20 bg-pink-400 rounded-full opacity-50 animate-bounce shadow-lg shadow-pink-400/50" style={{animationDelay: '1.5s', animationDuration: '4.5s'}} />
        
        {/* Additional smaller elements for depth */}
        <div className="absolute top-1/3 left-1/4 w-4 h-4 bg-cyan-300 rounded-full opacity-80 animate-ping" style={{animationDelay: '0s'}} />
        <div className="absolute top-2/3 right-1/4 w-5 h-5 bg-orange-300 rounded-full opacity-70 animate-ping" style={{animationDelay: '2s'}} />
        <div className="absolute bottom-1/3 left-3/4 w-3 h-3 bg-red-300 rounded-full opacity-90 animate-ping" style={{animationDelay: '1s'}} />
        
        {/* Floating currency symbols */}
        <div className="absolute top-40 left-1/2 text-4xl text-yellow-400 opacity-70 animate-pulse">$</div>
        <div className="absolute bottom-32 right-1/3 text-3xl text-green-400 opacity-60 animate-pulse" style={{animationDelay: '1s'}}>€</div>
        <div className="absolute top-1/2 left-16 text-5xl text-blue-400 opacity-50 animate-pulse" style={{animationDelay: '2s'}}>₿</div>
        <div className="absolute bottom-1/4 left-2/3 text-2xl text-purple-400 opacity-80 animate-pulse" style={{animationDelay: '0.5s'}}>£</div>
      </div>

      {/* Particle Effect Simulation */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {Array.from({ length: 50 }).map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-cyan-400 rounded-full opacity-60 animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${2 + Math.random() * 3}s`
            }}
          />
        ))}
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-8">
        {/* Glowing Logo */}
        <div className="text-center mb-16">
          {/* Logo Icons with Glow Effect */}
          <div className="flex items-center justify-center mb-8">
            <div className="relative">
              <Shield className="w-20 h-20 text-yellow-400 drop-shadow-2xl filter blur-sm absolute" />
              <Shield className="w-20 h-20 text-yellow-400 relative z-10" />
              <Compass className="w-8 h-8 text-cyan-400 absolute -top-2 -right-2 z-20 drop-shadow-lg" />
              <Map className="w-6 h-6 text-orange-400 absolute bottom-1 left-1 z-20 drop-shadow-lg" />
              <Sparkles className="w-4 h-4 text-white absolute -top-3 left-3 z-30 animate-pulse" />
            </div>
          </div>

          {/* Main Logo Text with Proper Container and Glow - Fixed for proper text display */}
          <div className="relative mb-8">
            {/* Container with enough padding for descenders */}
            <div className="py-4 px-8">
              {/* Glow effect behind text */}
              <h1 className="text-7xl font-bold bg-gradient-to-r from-yellow-300 via-orange-300 to-yellow-400 bg-clip-text text-transparent absolute blur-lg opacity-70 inset-0 py-4 px-8">
                Legacy Guardians
              </h1>
              {/* Main text with proper spacing */}
              <h1 className="text-7xl font-bold bg-gradient-to-r from-yellow-300 via-orange-300 to-yellow-400 bg-clip-text text-transparent relative z-10 drop-shadow-2xl leading-tight">
                Legacy Guardians
              </h1>
            </div>
          </div>

          {/* Subtitle with Glow */}
          <div className="relative mt-4">
            <p className="text-2xl text-cyan-300 absolute blur-sm opacity-60">
              Learn, Invest, Conquer
            </p>
            <p className="text-2xl text-cyan-300 relative z-10 drop-shadow-lg">
              Learn, Invest, Conquer
            </p>
          </div>

          {/* Decorative Elements */}
          <div className="flex items-center justify-center space-x-12 mt-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-yellow-400/30 to-orange-500/30 rounded-full flex items-center justify-center mb-2 border border-yellow-400/50 backdrop-blur-sm">
                <span className="text-3xl">💰</span>
              </div>
              <span className="text-sm text-yellow-300 opacity-90">Build Wealth</span>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-400/30 to-cyan-500/30 rounded-full flex items-center justify-center mb-2 border border-blue-400/50 backdrop-blur-sm">
                <span className="text-3xl">📊</span>
              </div>
              <span className="text-sm text-blue-300 opacity-90">Learn Markets</span>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-400/30 to-pink-500/30 rounded-full flex items-center justify-center mb-2 border border-purple-400/50 backdrop-blur-sm">
                <span className="text-3xl">🏆</span>
              </div>
              <span className="text-sm text-purple-300 opacity-90">Achieve Glory</span>
            </div>
          </div>
        </div>

        {/* Main CTA Button */}
        <div className="relative">
          {/* Button glow effect */}
          <Button
            onClick={onStartAdventure}
            className="absolute bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 blur-lg opacity-60 px-16 py-8 text-2xl rounded-3xl"
          >
            <Play className="w-8 h-8 mr-4" />
            Start My Adventure
          </Button>
          
          {/* Main button */}
          <Button
            onClick={onStartAdventure}
            className="relative z-10 bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 hover:from-cyan-400 hover:via-blue-500 hover:to-purple-500 text-white px-16 py-8 text-2xl rounded-3xl font-bold transition-all duration-300 transform hover:scale-110 shadow-2xl shadow-blue-500/50 border-2 border-cyan-400/50"
          >
            <Play className="w-8 h-8 mr-4" />
            Start My Adventure
          </Button>
        </div>

        {/* Bottom hint text */}
        <div className="mt-12 text-center">
          <p className="text-lg text-white/70 animate-pulse">
            Embark on your financial journey and become a Legacy Guardian
          </p>
        </div>
      </div>

      {/* Animated corner accents */}
      <div className="absolute top-0 left-0 w-32 h-32 bg-gradient-to-br from-cyan-400/20 to-transparent rounded-br-full animate-pulse" />
      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-purple-400/20 to-transparent rounded-bl-full animate-pulse" style={{animationDelay: '1s'}} />
      <div className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-tr from-yellow-400/20 to-transparent rounded-tr-full animate-pulse" style={{animationDelay: '2s'}} />
      <div className="absolute bottom-0 right-0 w-32 h-32 bg-gradient-to-tl from-green-400/20 to-transparent rounded-tl-full animate-pulse" style={{animationDelay: '0.5s'}} />
    </div>
  );
}