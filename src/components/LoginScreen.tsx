import { useState } from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Input } from './ui/input';
import { Shield, Compass, Map, Sparkles } from 'lucide-react';

interface LoginScreenProps {
  onLogin: () => void;
}

export default function LoginScreen({ onLogin }: LoginScreenProps) {
  const [playerName, setPlayerName] = useState('');

  const handleSocialLogin = (provider: string) => {
    console.log(`Login with ${provider} - Player name: ${playerName}`);
    onLogin(); // Navigate to setup
  };

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Paused Background Video Effect - Static Layered Images */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1647368094557-56c81ca9ec9a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aXJ0dWFsJTIwZmluYW5jaWFsJTIwd29ybGQlMjBjaXR5c2NhcGUlMjBvdmVydmlld3xlbnwxfHx8fDE3NTYwODI4MTl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral')`
        }}
      />
      
      {/* Secondary Background Layer */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-40 mix-blend-overlay"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1719759794013-56e4431d5240?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg0Nzd8MHwxfHNlYXJjaHwxfHxmdXR1cmlzdGljJTIwZmluYW5jZSUyMGRpZ2l0YWwlMjBsYW5kc2NhcGUlMjBwYW5vcmFtaWN8ZW58MXx8fHwxNzU2MDgyODIzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral')`
        }}
      />

      {/* Crypto Network Layer */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-25"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1602272367965-c762564d2932?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcnlwdG8lMjBibG9ja2NoYWluJTIwZmluYW5jaWFsJTIwbmV0d29yayUyMHdvcmxkfGVufDF8fHx8MTc1NjA4MjgyNXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral')`
        }}
      />

      {/* Dark Overlay for Better Contrast */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900/80 via-blue-900/70 to-cyan-900/80" />

      {/* Static Finance Elements (Paused Animation Effect) */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Static floating elements */}
        <div className="absolute top-20 left-20 w-8 h-8 bg-yellow-400 rounded-full opacity-40 shadow-lg shadow-yellow-400/30" />
        <div className="absolute top-40 right-32 w-6 h-6 bg-green-400 rounded-full opacity-30 shadow-lg shadow-green-400/20" />
        <div className="absolute bottom-32 left-16 w-10 h-10 bg-pink-400 rounded-full opacity-25 shadow-lg shadow-pink-400/20" />
        <div className="absolute top-60 left-1/3 w-4 h-4 bg-blue-400 rounded-full opacity-35 shadow-lg shadow-blue-400/25" />
        <div className="absolute bottom-20 right-20 w-12 h-12 bg-purple-400 rounded-full opacity-20 shadow-lg shadow-purple-400/20" />
        
        {/* Static currency symbols */}
        <div className="absolute top-40 left-1/2 text-2xl text-yellow-400 opacity-30">$</div>
        <div className="absolute bottom-32 right-1/3 text-xl text-green-400 opacity-25">€</div>
        <div className="absolute top-1/2 left-16 text-3xl text-blue-400 opacity-20">₿</div>
        <div className="absolute bottom-1/4 left-2/3 text-lg text-purple-400 opacity-35">£</div>
      </div>

      {/* Top Left Logo - Same as PlayerSetupScreen */}
      <div className="absolute top-6 left-6 z-50">
        <div className="flex items-center space-x-3">
          {/* Logo Icons - 30% of original size */}
          <div className="relative">
            <Shield className="w-4 h-4 text-yellow-400 drop-shadow-lg filter blur-[1px] absolute" />
            <Shield className="w-4 h-4 text-yellow-400 relative z-10" />
            <Compass className="w-2 h-2 text-cyan-400 absolute -top-0.5 -right-0.5 z-20 drop-shadow-sm" />
            <Map className="w-1 h-1 text-orange-400 absolute bottom-0 left-0 z-20 drop-shadow-sm" />
            <Sparkles className="w-1 h-1 text-white absolute -top-1 left-1 z-30 animate-pulse" />
          </div>

          {/* Logo Text - 30% of original size, in one row */}
          <div className="flex flex-col">
            <h1 className="text-base font-bold bg-gradient-to-r from-yellow-300 via-orange-300 to-yellow-400 bg-clip-text text-transparent drop-shadow-lg">
              Legacy Guardians
            </h1>
            <p className="text-xs text-cyan-300 opacity-80 drop-shadow-sm">Learn, Invest, Conquer</p>
          </div>
        </div>
      </div>

      {/* Central Login Card */}
      <div className="absolute inset-0 flex items-center justify-center z-30">
        <Card className="w-full max-w-lg mx-8 bg-black/40 backdrop-blur-2xl border-2 border-white/30 rounded-3xl shadow-2xl shadow-cyan-500/20">
          <div className="p-12">
            {/* Welcome Message with Name Input */}
            <div className="text-center mb-12">
              <div className="mb-8">
                <h2 className="text-3xl font-bold bg-gradient-to-r from-white to-cyan-200 bg-clip-text text-transparent mb-6">
                  Welcome,
                </h2>
                
                {/* Name Input Field */}
                <div className="max-w-xs mx-auto mb-6">
                  <Input
                    type="text"
                    placeholder="Enter your name"
                    value={playerName}
                    onChange={(e) => setPlayerName(e.target.value)}
                    className="w-full h-16 text-center text-2xl bg-white/10 backdrop-blur-sm border-2 border-white/30 text-white rounded-2xl placeholder:text-white/50 focus:border-cyan-400/50 transition-all"
                  />
                </div>
              </div>
              
              {playerName && (
                <p className="text-blue-200 opacity-90 animate-fade-in">
                  Choose how you'd like to enter the realm, {playerName}
                </p>
              )}
            </div>

            {/* Social Login Buttons */}
            <div className="space-y-4">
              {/* Google Login */}
              <Button
                onClick={() => handleSocialLogin('Google')}
                disabled={!playerName.trim()}
                className={`w-full h-16 backdrop-blur-sm border-2 rounded-2xl font-medium transition-all duration-300 transform shadow-lg ${
                  playerName.trim() 
                    ? 'bg-white/10 hover:bg-white/20 border-white/30 hover:border-red-400/50 text-white hover:scale-105 hover:shadow-red-500/25' 
                    : 'bg-white/5 border-white/10 text-white/40 cursor-not-allowed'
                }`}
              >
                <div className="flex items-center justify-center space-x-4">
                  {/* Google Icon */}
                  <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
                    <svg className="w-5 h-5" viewBox="0 0 24 24">
                      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                    </svg>
                  </div>
                  <span className="text-lg">Continue with Google</span>
                </div>
              </Button>

              {/* Apple Login */}
              <Button
                onClick={() => handleSocialLogin('Apple')}
                disabled={!playerName.trim()}
                className={`w-full h-16 backdrop-blur-sm border-2 rounded-2xl font-medium transition-all duration-300 transform shadow-lg ${
                  playerName.trim() 
                    ? 'bg-white/10 hover:bg-white/20 border-white/30 hover:border-gray-400/50 text-white hover:scale-105 hover:shadow-gray-500/25' 
                    : 'bg-white/5 border-white/10 text-white/40 cursor-not-allowed'
                }`}
              >
                <div className="flex items-center justify-center space-x-4">
                  {/* Apple Icon */}
                  <div className="w-8 h-8 flex items-center justify-center">
                    <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
                    </svg>
                  </div>
                  <span className="text-lg">Continue with Apple</span>
                </div>
              </Button>

              {/* Discord Login */}
              <Button
                onClick={() => handleSocialLogin('Discord')}
                disabled={!playerName.trim()}
                className={`w-full h-16 backdrop-blur-sm border-2 rounded-2xl font-medium transition-all duration-300 transform shadow-lg ${
                  playerName.trim() 
                    ? 'bg-white/10 hover:bg-white/20 border-white/30 hover:border-indigo-400/50 text-white hover:scale-105 hover:shadow-indigo-500/25' 
                    : 'bg-white/5 border-white/10 text-white/40 cursor-not-allowed'
                }`}
              >
                <div className="flex items-center justify-center space-x-4">
                  {/* Discord Icon */}
                  <div className="w-8 h-8 flex items-center justify-center">
                    <svg className="w-7 h-7 text-indigo-400" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/>
                    </svg>
                  </div>
                  <span className="text-lg">Continue with Discord</span>
                </div>
              </Button>
            </div>

            {/* Additional Options */}
            <div className="mt-8 text-center">
              <p className="text-white/60 text-sm mb-4">
                By continuing, you agree to our Terms of Service and Privacy Policy
              </p>
              
              <button className="text-cyan-300 hover:text-cyan-100 font-medium transition-colors text-sm">
                Need help? Contact support
              </button>
            </div>
          </div>
        </Card>
      </div>

      {/* Subtle Corner Accents */}
      <div className="absolute top-0 left-0 w-24 h-24 bg-gradient-to-br from-cyan-400/10 to-transparent rounded-br-full" />
      <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-purple-400/10 to-transparent rounded-bl-full" />
      <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-yellow-400/10 to-transparent rounded-tr-full" />
      <div className="absolute bottom-0 right-0 w-24 h-24 bg-gradient-to-tl from-green-400/10 to-transparent rounded-tl-full" />
    </div>
  );
}