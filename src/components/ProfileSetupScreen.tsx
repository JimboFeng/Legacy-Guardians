import { useState } from 'react';
import { Button } from './ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Shield, Compass, Map, Sparkles } from 'lucide-react';
import backgroundImage from 'figma:asset/2196a834628994a1fd58cdb3970359930a99f915.png';

interface ProfileSetupScreenProps {
  onProfileComplete: () => void;
}

export default function ProfileSetupScreen({ onProfileComplete }: ProfileSetupScreenProps) {
  const [gender, setGender] = useState<string>('');
  const [yearLevel, setYearLevel] = useState<string>('');

  const handleProfileComplete = () => {
    if (gender && yearLevel) {
      console.log('Profile setup:', { gender, yearLevel });
      onProfileComplete();
    }
  };

  const isFormValid = gender && yearLevel;

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Background Image - Same as PlayerSetupScreen */}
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

      {/* Speech Bubble - Same position and shape as PlayerSetupScreen */}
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
            
            <div className="space-y-6">
              <p className="text-gray-800 text-lg leading-relaxed font-medium mb-6">
                I like your confidence. Now tell me...
              </p>
              
              {/* Profile Selection */}
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
                <div className="flex flex-wrap items-center justify-center gap-3 text-lg text-gray-800">
                  <span>I'm a</span>
                  
                  {/* Gender Selection */}
                  <Select value={gender} onValueChange={setGender}>
                    <SelectTrigger className="w-20 h-10 bg-white/80 border-2 border-gray-300 text-gray-800 rounded-xl backdrop-blur-sm hover:bg-white/90 transition-all">
                      <SelectValue placeholder="..." />
                    </SelectTrigger>
                    <SelectContent className="bg-white/95 backdrop-blur-xl border border-gray-300 rounded-xl">
                      <SelectItem value="boy" className="text-gray-800 hover:bg-gray-100 focus:bg-gray-100">boy</SelectItem>
                      <SelectItem value="girl" className="text-gray-800 hover:bg-gray-100 focus:bg-gray-100">girl</SelectItem>
                    </SelectContent>
                  </Select>
                  
                  <span>in year</span>
                  
                  {/* Year Level Selection */}
                  <Select value={yearLevel} onValueChange={setYearLevel}>
                    <SelectTrigger className="w-16 h-10 bg-white/80 border-2 border-gray-300 text-gray-800 rounded-xl backdrop-blur-sm hover:bg-white/90 transition-all">
                      <SelectValue placeholder="..." />
                    </SelectTrigger>
                    <SelectContent className="bg-white/95 backdrop-blur-xl border border-gray-300 rounded-xl">
                      <SelectItem value="7" className="text-gray-800 hover:bg-gray-100 focus:bg-gray-100">7</SelectItem>
                      <SelectItem value="8" className="text-gray-800 hover:bg-gray-100 focus:bg-gray-100">8</SelectItem>
                      <SelectItem value="9" className="text-gray-800 hover:bg-gray-100 focus:bg-gray-100">9</SelectItem>
                      <SelectItem value="10" className="text-gray-800 hover:bg-gray-100 focus:bg-gray-100">10</SelectItem>
                      <SelectItem value="11" className="text-gray-800 hover:bg-gray-100 focus:bg-gray-100">11</SelectItem>
                      <SelectItem value="12" className="text-gray-800 hover:bg-gray-100 focus:bg-gray-100">12</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Continue Button - Positioned at bottom */}
      <div className="absolute bottom-20 left-0 right-0 z-40">
        <div className="flex justify-center px-8">
          <Button
            onClick={handleProfileComplete}
            disabled={!isFormValid}
            className={`px-16 py-6 text-xl rounded-2xl font-bold transition-all duration-300 transform hover:scale-105 shadow-2xl ${
              isFormValid
                ? 'bg-gradient-to-r from-green-500 via-emerald-600 to-cyan-600 hover:from-green-400 hover:via-emerald-500 hover:to-cyan-500 text-white shadow-green-500/50 border-2 border-green-400/50'
                : 'bg-gray-600/80 text-gray-400 cursor-not-allowed shadow-gray-500/30'
            }`}
          >
            Continue Adventure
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