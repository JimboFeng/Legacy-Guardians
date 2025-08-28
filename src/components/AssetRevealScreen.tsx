import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Shield, Compass, Map, Sparkles, ArrowRight } from 'lucide-react';
import backgroundImage from 'figma:asset/2196a834628994a1fd58cdb3970359930a99f915.png';

interface AssetRevealScreenProps {
  onContinue: () => void;
}

export default function AssetRevealScreen({ onContinue }: AssetRevealScreenProps) {
  const [revealStage, setRevealStage] = useState(0);

  const assets = [
    {
      title: 'Real Estate',
      value: '$1.35M',
      color: 'from-cyan-400 to-teal-500',
      image: 'https://images.unsplash.com/photo-1627141234469-24711efb373c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBob3VzZSUyMHJlYWwlMjBlc3RhdGV8ZW58MXx8fHwxNzU2MjcxMzkxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    },
    {
      title: 'Stocks',
      value: '$30K',
      color: 'from-blue-600 to-indigo-700',
      image: 'https://images.unsplash.com/photo-1560221328-12fe60f83ab8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdG9jayUyMG1hcmtldCUyMGNoYXJ0cyUyMHRyYWRpbmd8ZW58MXx8fHwxNzU2MjcxNDUxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    },
    {
      title: 'Crypto',
      value: '$200K',
      color: 'from-yellow-500 to-orange-600',
      image: 'https://images.unsplash.com/photo-1623227466041-9d25d62adf86?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiaXRjb2luJTIwY3J5cHRvY3VycmVuY3klMjBnb2xkZW58ZW58MXx8fHwxNzU2MjcxNDUyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    },
    {
      title: 'Cash',
      value: '$420K',
      color: 'from-green-500 to-emerald-600',
      image: 'https://images.unsplash.com/photo-1579635826963-39a2042c3a52?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXNoJTIwbW9uZXklMjBiYW5rbm90ZXMlMjBhdXN0cmFsaWFufGVufDF8fHx8MTc1NjI3MTQ1Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setRevealStage(prev => {
        if (prev < assets.length) {
          return prev + 1;
        }
        clearInterval(timer);
        return prev;
      });
    }, 800);

    return () => clearInterval(timer);
  }, [assets.length]);

  const totalValue = 1350000 + 30000 + 200000 + 420000; // $2,000,000

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Background Image - Made darker and blurry */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat filter blur-sm"
        style={{
          backgroundImage: `url('${backgroundImage}')`
        }}
      />

      {/* Darker overlay for better text contrast */}
      <div className="absolute inset-0 bg-black/70" />

      {/* Top Left Logo - Same as other screens */}
      <div className="absolute top-6 left-6 z-50">
        <div className="flex items-center space-x-3">
          <div className="relative">
            <Shield className="w-4 h-4 text-yellow-400 drop-shadow-lg filter blur-[1px] absolute" />
            <Shield className="w-4 h-4 text-yellow-400 relative z-10" />
            <Compass className="w-2 h-2 text-cyan-400 absolute -top-0.5 -right-0.5 z-20 drop-shadow-sm" />
            <Map className="w-1 h-1 text-orange-400 absolute bottom-0 left-0 z-20 drop-shadow-sm" />
            <Sparkles className="w-1 h-1 text-white absolute -top-1 left-1 z-30 animate-pulse" />
          </div>

          <div className="flex flex-col">
            <h1 className="text-base font-bold bg-gradient-to-r from-yellow-300 via-orange-300 to-yellow-400 bg-clip-text text-transparent drop-shadow-lg">
              Legacy Guardians
            </h1>
            <p className="text-xs text-cyan-300 opacity-80 drop-shadow-sm">Learn, Invest, Conquer</p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 min-h-screen flex flex-col">
        {/* Header */}
        <div className="text-center pt-20 pb-8">
          <motion.div
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl font-bold text-white mb-4 drop-shadow-2xl">
              Your <span className="bg-gradient-to-r from-yellow-300 to-orange-400 bg-clip-text text-transparent">Legacy Portfolio</span>
            </h1>
            <p className="text-xl text-cyan-300 drop-shadow-lg">
              Behold your inherited treasure worth <span className="font-bold text-yellow-300">${(totalValue / 1000000).toFixed(1)}M</span>
            </p>
          </motion.div>
        </div>

        {/* Asset Columns */}
        <div className="flex-1 flex items-center justify-center px-8">
          <div className="grid grid-cols-4 gap-4 w-full max-w-6xl h-96">
            {assets.map((asset, index) => (
              <motion.div
                key={asset.title}
                initial={{ y: '100%', opacity: 0 }}
                animate={{ 
                  y: revealStage > index ? 0 : '100%',
                  opacity: revealStage > index ? 1 : 0
                }}
                transition={{ 
                  duration: 0.6,
                  ease: "easeOut",
                  delay: 0.1
                }}
                className="relative overflow-hidden rounded-2xl shadow-2xl border-2 border-white/20"
              >
                {/* Background Image - Individual image for each card */}
                <div 
                  className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                  style={{
                    backgroundImage: `url('${asset.image}')`
                  }}
                />
                
                {/* Gradient Overlay */}
                <div className={`absolute inset-0 bg-gradient-to-t ${asset.color} opacity-80`} />
                
                {/* Content */}
                <div className="relative z-10 h-full flex flex-col justify-between p-6 text-white">
                  {/* Top section */}
                  <div>
                    <h3 className="text-xl font-bold mb-2 drop-shadow-lg">{asset.title}</h3>
                  </div>
                  
                  {/* Bottom section */}
                  <div>
                    <p className="text-3xl font-bold drop-shadow-lg">{asset.value}</p>
                  </div>
                </div>

                {/* Animated border glow */}
                <motion.div
                  className="absolute inset-0 rounded-2xl border-2 border-white/50"
                  animate={{
                    boxShadow: [
                      "0 0 0px rgba(255,255,255,0.3)",
                      "0 0 20px rgba(255,255,255,0.6)",
                      "0 0 0px rgba(255,255,255,0.3)"
                    ]
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    delay: index * 0.5
                  }}
                />
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom Section - Moved button further down */}
        <div className="pb-8">
          {/* Continue Button - Moved further down */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ 
              opacity: revealStage >= assets.length ? 1 : 0,
              scale: revealStage >= assets.length ? 1 : 0.8
            }}
            transition={{ duration: 0.5, delay: 1 }}
            className="flex justify-center"
          >
            <Button
              onClick={onContinue}
              className="px-16 py-6 text-xl rounded-2xl font-bold bg-gradient-to-r from-purple-500 via-pink-600 to-red-600 hover:from-purple-400 hover:via-pink-500 hover:to-red-500 text-white transition-all duration-300 transform hover:scale-105 shadow-2xl shadow-purple-500/50 border-2 border-purple-400/50"
            >
              Start Managing My Legacy
              <ArrowRight className="w-6 h-6 ml-3" />
            </Button>
          </motion.div>
        </div>
      </div>

      {/* Floating particles for extra magic */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {Array.from({ length: 20 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-yellow-400 rounded-full opacity-60"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [-10, -30, -10],
              opacity: [0.3, 0.8, 0.3],
              scale: [0.5, 1, 0.5]
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2
            }}
          />
        ))}
      </div>

      {/* Corner accents */}
      <div className="absolute top-0 left-0 w-20 h-20 bg-gradient-to-br from-cyan-400/20 to-transparent rounded-br-full" />
      <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl from-purple-400/20 to-transparent rounded-bl-full" />
      <div className="absolute bottom-0 left-0 w-20 h-20 bg-gradient-to-tr from-yellow-400/20 to-transparent rounded-tr-full" />
      <div className="absolute bottom-0 right-0 w-20 h-20 bg-gradient-to-tl from-green-400/20 to-transparent rounded-tl-full" />
    </div>
  );
}