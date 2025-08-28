import { Button } from './ui/button';
import { Shield, Compass, Map, Sparkles } from 'lucide-react';
import backgroundImage from 'figma:asset/2196a834628994a1fd58cdb3970359930a99f915.png';

interface PlayerSetupScreenProps {
  onSetupComplete: () => void;
  onGoBack: () => void;
}

export default function PlayerSetupScreen({ onSetupComplete, onGoBack }: PlayerSetupScreenProps) {
  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Background Image from New Figma Asset */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('${backgroundImage}')`
        }}
      />

      {/* Top Left Logo - Same as other screens */}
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

      {/* Speech Bubble - Positioned to point at skull, 1/3 wider with noise effect */}
      <div className="absolute top-1/4 left-1/4 z-40 max-w-3xl mx-4">
        <div className="relative">
          {/* Noise texture overlay */}
          <div 
            className="absolute inset-0 rounded-2xl opacity-30 mix-blend-multiply"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='0.4'/%3E%3C/svg%3E")`
            }}
          />
          
          {/* Main chatbox with D9D9D9 background at 90% opacity */}
          <div 
            className="relative rounded-2xl p-8 shadow-2xl border border-gray-300"
            style={{
              backgroundColor: '#D9D9D9',
              opacity: 0.9
            }}
          >
            {/* Speech bubble pointer pointing toward skull */}
            <div 
              className="absolute -bottom-4 left-20 w-8 h-8 transform rotate-45 border-r border-b border-gray-300"
              style={{
                backgroundColor: '#D9D9D9',
                opacity: 0.9
              }}
            />
            
            <p className="text-gray-800 text-lg leading-relaxed font-medium">
              Welcome kiddo. You've inherited a treasure chest of wealth. Now the world of money is yours to conquer — stocks, crypto, property, and surprise market twists! Do you have what it takes to rise as the 
              <span className="font-bold text-purple-600"> ultimate Legacy Guardian</span>?
            </p>
          </div>
        </div>
      </div>

      {/* Action Buttons - Positioned at bottom with wider gap */}
      <div className="absolute bottom-20 left-0 right-0 z-40">
        <div className="flex justify-center space-x-20 px-8">
          {/* Not yet button */}
          <Button
            onClick={onGoBack}
            className="px-12 py-6 text-xl rounded-2xl font-bold bg-gray-600/80 hover:bg-gray-500/80 text-white backdrop-blur-sm border-2 border-gray-400/50 transition-all duration-300 transform hover:scale-105 shadow-2xl shadow-gray-500/30"
          >
            Not yet...
          </Button>

          {/* Hell yeah button */}
          <Button
            onClick={onSetupComplete}
            className="px-12 py-6 text-xl rounded-2xl font-bold bg-gradient-to-r from-orange-500 via-red-600 to-pink-600 hover:from-orange-400 hover:via-red-500 hover:to-pink-500 text-white transition-all duration-300 transform hover:scale-105 shadow-2xl shadow-red-500/50 border-2 border-orange-400/50"
          >
            Hell yeah!
          </Button>
        </div>
      </div>

      {/* Subtle corner accents to maintain design consistency */}
      <div className="absolute top-0 left-0 w-20 h-20 bg-gradient-to-br from-cyan-400/10 to-transparent rounded-br-full" />
      <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl from-purple-400/10 to-transparent rounded-bl-full" />
      <div className="absolute bottom-0 left-0 w-20 h-20 bg-gradient-to-tr from-yellow-400/10 to-transparent rounded-tr-full" />
      <div className="absolute bottom-0 right-0 w-20 h-20 bg-gradient-to-tl from-green-400/10 to-transparent rounded-tl-full" />
    </div>
  );
}