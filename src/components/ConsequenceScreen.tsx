import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Home,
  TrendingUp,
  Bitcoin,
  DollarSign,
  Send,
  X,
  User,
  Map,
  Shield,
  Compass,
  Sparkles,
  Trophy,
  Battery,
  Settings,
  ArrowUp,
  ArrowDown,
  CheckCircle
} from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from './ui/dropdown-menu';
import backgroundImage from 'figma:asset/23c972859c61051e50eb5cd2c373b7e8f8a80ed8.png';

interface ConsequenceScreenProps {
  selectedChoice: string;
  onContinue: () => void;
}

// Mock consequences based on choice
const getConsequenceData = (choice: string) => {
  switch (choice) {
    case 'rent-immediately':
      return {
        mainOutcome: {
          title: 'Eastern Suburb Rental Success!',
          description: 'After half year, your house rents rise modestly as international demand returns',
          cashGain: 20000,
          realEstateChange: 50000,
          icon: '🏠'
        },
        secondaryOutcomes: [
          {
            title: 'City apartments still weak in 2021',
            description: 'Inner-city apartment values drop 5%',
            change: -5,
            type: 'negative',
            icon: '🏢'
          },
          {
            title: 'Regional properties boom as demand surges',
            description: 'Portfolio gains from regional exposure',
            change: 30000,
            type: 'positive',
            icon: '🌾'
          }
        ],
        mapAnimation: 'house-sparkle',
        timeProgression: 180 // 6 months
      };
    case 'hold-and-buy':
      return {
        mainOutcome: {
          title: 'Strategic Inner-City Investment!',
          description: 'Purchased prime apartment near university for strong rental yield',
          cashLoss: -180000,
          realEstateChange: 200000,
          icon: '🏢'
        },
        secondaryOutcomes: [
          {
            title: 'Eastern suburb rental market heats up',
            description: 'Your existing property increases in value',
            change: 25000,
            type: 'positive',
            icon: '🏠'
          },
          {
            title: 'Student accommodation shortage drives rents up',
            description: 'Your new apartment commands premium rent',
            change: 35000,
            type: 'positive',
            icon: '🎓'
          }
        ],
        mapAnimation: 'city-glow',
        timeProgression: 1 // Immediate decision
      };
    case 'regional-investment':
      return {
        mainOutcome: {
          title: 'Regional Property Goldmine!',
          description: 'Diversified into growing regional market with excellent yields',
          cashLoss: -120000,
          realEstateChange: 150000,
          icon: '🌾'
        },
        secondaryOutcomes: [
          {
            title: 'Remote work trend continues',
            description: 'Regional demand exceeds expectations',
            change: 40000,
            type: 'positive',
            icon: '💻'
          },
          {
            title: 'City markets show mixed results',
            description: 'Some volatility in urban property values',
            change: -10000,
            type: 'negative',
            icon: '🏙️'
          }
        ],
        mapAnimation: 'regional-glow',
        timeProgression: 1 // Immediate decision
      };
    default:
      return getConsequenceData('rent-immediately');
  }
};

export default function ConsequenceScreen({ selectedChoice, onContinue }: ConsequenceScreenProps) {
  const [showCoachTip, setShowCoachTip] = useState(false);
  const [showChatBox, setShowChatBox] = useState(false);
  const [chatMessage, setChatMessage] = useState('');
  const [chatHistory, setChatHistory] = useState<Array<{sender: 'player' | 'coach', message: string}>>([]);
  const [showConsequence, setShowConsequence] = useState(false);
  const [animateCounters, setAnimateCounters] = useState(false);
  const [showParticles, setShowParticles] = useState(false);

  const consequenceData = getConsequenceData(selectedChoice);

  // Updated asset values based on consequence
  const baseAssets = [
    { name: 'Real Estate', value: 1350000, icon: Home, color: 'text-cyan-400' },
    { name: 'Stocks', value: 30000, icon: TrendingUp, color: 'text-blue-400' },
    { name: 'Crypto', value: 200000, icon: Bitcoin, color: 'text-yellow-400' },
    { name: 'Cash', value: 420000, icon: DollarSign, color: 'text-green-400' }
  ];

  const updatedAssets = baseAssets.map(asset => {
    if (asset.name === 'Real Estate' && consequenceData.mainOutcome.realEstateChange) {
      return { ...asset, value: asset.value + consequenceData.mainOutcome.realEstateChange, changed: true };
    }
    if (asset.name === 'Cash') {
      const cashChange = consequenceData.mainOutcome.cashGain || consequenceData.mainOutcome.cashLoss || 0;
      return { ...asset, value: asset.value + cashChange, changed: cashChange !== 0 };
    }
    return { ...asset, changed: false };
  });

  const newTotalValue = updatedAssets.reduce((sum, asset) => sum + asset.value, 0);
  const oldTotalValue = baseAssets.reduce((sum, asset) => sum + asset.value, 0);
  const portfolioChange = newTotalValue - oldTotalValue;

  const dailyGain = 15240 + (portfolioChange > 0 ? Math.floor(portfolioChange * 0.1) : 0);
  const achievements = 4; // Gained an achievement
  // Calculate days based on choice - Choice 1 takes 180 days, others take 1 day
  const daysPast = 7 + consequenceData.timeProgression;
  const realFund = 500;

  useEffect(() => {
    // Trigger consequence reveal animation
    const timer = setTimeout(() => {
      setShowConsequence(true);
    }, 1000);

    // Trigger counter animations
    const counterTimer = setTimeout(() => {
      setAnimateCounters(true);
      setShowParticles(true);
    }, 2000);

    return () => {
      clearTimeout(timer);
      clearTimeout(counterTimer);
    };
  }, []);

  const handleSendMessage = () => {
    if (chatMessage.trim()) {
      setChatHistory(prev => [...prev, { sender: 'player', message: chatMessage }]);
      
      setTimeout(() => {
        const responses = [
          "Great decision! This choice shows good understanding of market timing.",
          "Remember, real estate is a long-term game. This outcome reflects your strategic thinking.",
          "Market cycles are unpredictable, but you're learning to read the signs well.",
          "Each decision teaches us something new about investment psychology."
        ];
        const randomResponse = responses[Math.floor(Math.random() * responses.length)];
        setChatHistory(prev => [...prev, { sender: 'coach', message: randomResponse }]);
      }, 1000);
      
      setChatMessage('');
    }
  };

  // Particle component for coin animations
  const GoldCoinParticle = ({ delay = 0 }: { delay?: number }) => (
    <motion.div
      initial={{ opacity: 0, scale: 0, y: 50 }}
      animate={{ 
        opacity: [0, 1, 1, 0], 
        scale: [0, 1, 1, 0], 
        y: [50, -20, -40, -60],
        x: [0, Math.random() * 40 - 20, Math.random() * 60 - 30, Math.random() * 80 - 40]
      }}
      transition={{ 
        duration: 2,
        delay,
        ease: "easeOut"
      }}
      className="absolute text-yellow-400 text-sm pointer-events-none"
    >
      💰
    </motion.div>
  );

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('${backgroundImage}')`
        }}
      />
      
      {/* Overlay for better contrast */}
      <div className="absolute inset-0 bg-black/30" />

      {/* Top Navigation Bar with Animated Counters */}
      <div className="relative z-20 flex items-start justify-between p-4 bg-black/20 backdrop-blur-sm">
        {/* Left Section: Logo + Portfolio Stats */}
        <div className="flex items-start space-x-8">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="relative">
              <Shield className="w-6 h-6 text-yellow-400 drop-shadow-lg filter blur-[1px] absolute" />
              <Shield className="w-6 h-6 text-yellow-400 relative z-10" />
              <Compass className="w-3 h-3 text-cyan-400 absolute -top-1 -right-1 z-20 drop-shadow-sm" />
              <Map className="w-2 h-2 text-orange-400 absolute bottom-0 left-0 z-20 drop-shadow-sm" />
              <Sparkles className="w-2 h-2 text-white absolute -top-1 left-1 z-30 animate-pulse" />
            </div>
            <div>
              <h1 className="text-lg font-bold bg-gradient-to-r from-yellow-300 via-orange-300 to-yellow-400 bg-clip-text text-transparent drop-shadow-lg">
                Legacy Guardians
              </h1>
              <p className="text-xs text-cyan-300 opacity-80 drop-shadow-sm">Learn, Invest, Conquer</p>
            </div>
          </div>

          {/* Portfolio Stats with Animations */}
          <div className="flex items-center space-x-6">
            {/* Total Portfolio - Animated */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="relative text-center bg-black/40 backdrop-blur-sm rounded-lg px-3 py-2 border border-white/20"
            >
              <motion.div 
                className="bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent text-lg font-bold drop-shadow-sm"
                animate={animateCounters ? {
                  scale: [1, 1.2, 1],
                  textShadow: [
                    '0 0 0px rgba(255, 215, 0, 0)',
                    '0 0 20px rgba(255, 215, 0, 0.8)',
                    '0 0 0px rgba(255, 215, 0, 0)'
                  ]
                } : {}}
                transition={{ duration: 1, delay: 0.5 }}
              >
                ${(newTotalValue / 1000000).toFixed(2)}M
              </motion.div>
              <div className="text-white/70 text-xs">Total Portfolio</div>
              
              {/* Gold coin particles */}
              {showParticles && portfolioChange > 0 && (
                <div className="absolute inset-0 pointer-events-none">
                  {[...Array(5)].map((_, i) => (
                    <GoldCoinParticle key={i} delay={i * 0.2} />
                  ))}
                </div>
              )}
            </motion.div>

            {/* Daily Gain - Animated */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="relative text-center bg-black/40 backdrop-blur-sm rounded-lg px-3 py-2 border border-white/20"
            >
              <motion.div 
                className="text-green-400 text-lg font-bold drop-shadow-sm"
                animate={animateCounters ? {
                  scale: [1, 1.2, 1],
                  color: ['#4ade80', '#22c55e', '#4ade80']
                } : {}}
                transition={{ duration: 1, delay: 0.7 }}
              >
                +${dailyGain.toLocaleString()}
              </motion.div>
              <div className="text-white/70 text-xs">Daily Gain</div>
              
              {showParticles && (
                <div className="absolute inset-0 pointer-events-none">
                  {[...Array(3)].map((_, i) => (
                    <GoldCoinParticle key={i} delay={0.5 + i * 0.3} />
                  ))}
                </div>
              )}
            </motion.div>

            {/* Achievements - Animated */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="relative text-center bg-black/40 backdrop-blur-sm rounded-lg px-3 py-2 border border-white/20"
            >
              <motion.div 
                className="text-purple-400 text-lg font-bold drop-shadow-sm"
                animate={animateCounters ? {
                  scale: [1, 1.3, 1],
                  rotate: [0, 10, -10, 0]
                } : {}}
                transition={{ duration: 1, delay: 0.9 }}
              >
                {achievements}
              </motion.div>
              <div className="text-white/70 text-xs">Achievements</div>
              
              {showParticles && (
                <motion.div
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1.2 }}
                  className="absolute -top-2 -right-2 text-yellow-400"
                >
                  ✨
                </motion.div>
              )}
            </motion.div>

            {/* Days Past - Conditional animation based on time progression */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-center bg-black/40 backdrop-blur-sm rounded-lg px-3 py-2 border border-white/20"
            >
              <motion.div 
                className="text-cyan-400 text-lg font-bold drop-shadow-sm"
                animate={animateCounters ? {
                  scale: consequenceData.timeProgression > 1 ? [1, 1.2, 1] : [1, 1.1, 1],
                  color: ['#22d3ee', '#06b6d4', '#22d3ee']
                } : {}}
                transition={{ duration: 1, delay: 1.1 }}
              >
                {daysPast}
              </motion.div>
              <div className="text-white/70 text-xs">Days Past</div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-center bg-black/40 backdrop-blur-sm rounded-lg px-3 py-2 border border-white/20"
            >
              <div className="text-orange-400 text-lg font-bold drop-shadow-sm">${realFund}</div>
              <div className="text-white/70 text-xs">Real Fund</div>
            </motion.div>
          </div>
        </div>

        {/* Right Section: Map, Investment Coach, and Avatar */}
        <div className="flex items-center space-x-4">
          {/* Map Icon */}
          <motion.div
            whileHover={{ scale: 1.1 }}
            className="p-3 bg-black/40 backdrop-blur-sm rounded-full border border-white/20 cursor-pointer shadow-lg"
          >
            <Map className="w-5 h-5 text-cyan-400" />
          </motion.div>

          {/* Investment Coach Icon */}
          <div className="relative">
            <motion.div
              whileHover={{ scale: 1.1 }}
              className="relative p-3 bg-black/40 backdrop-blur-sm rounded-full border border-white/20 cursor-pointer shadow-lg"
              onHoverStart={() => setShowCoachTip(true)}
              onHoverEnd={() => setShowCoachTip(false)}
              onClick={() => setShowChatBox(!showChatBox)}
            >
              <span className="text-lg">🏴‍☠️</span>

              {/* Hover Tip */}
              <AnimatePresence>
                {showCoachTip && !showChatBox && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8, y: 10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.8, y: 10 }}
                    className="absolute top-full right-0 mt-2 z-50"
                  >
                    <div 
                      className="bg-black/95 backdrop-blur-xl rounded-lg p-3 border border-white/30 shadow-xl max-w-xs"
                      style={{
                        boxShadow: '0 0 20px rgba(255, 215, 0, 0.3)',
                      }}
                    >
                      <div className="text-white text-sm drop-shadow-sm">
                        Well done! Every decision teaches us about market timing and risk management.
                      </div>
                    </div>
                    <div className="absolute top-0 right-4 transform -translate-y-1/2 w-0 h-0 border-l-4 border-r-4 border-b-4 border-transparent border-b-black/95" />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>

            {/* Slide-down Chat Box */}
            <AnimatePresence>
              {showChatBox && (
                <motion.div
                  initial={{ opacity: 0, y: -20, scale: 0.8 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -20, scale: 0.8 }}
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  className="absolute top-full right-0 mt-2 z-50 w-80"
                >
                  <div 
                    className="bg-amber-50 rounded-lg border-4 border-amber-600 shadow-2xl p-4"
                    style={{
                      background: 'linear-gradient(145deg, #fef3c7, #fde68a)',
                      boxShadow: '0 0 30px rgba(217, 119, 6, 0.4)',
                    }}
                  >
                    <div className="flex items-center justify-between mb-3 border-b border-amber-600 pb-2">
                      <div className="flex items-center space-x-2">
                        <span className="text-lg">🏴‍☠️</span>
                        <h3 className="text-amber-900 font-bold">Treasure Guide</h3>
                      </div>
                      <Button
                        onClick={() => setShowChatBox(false)}
                        variant="ghost"
                        size="sm"
                        className="text-amber-600 hover:text-amber-800 h-6 w-6 p-0"
                      >
                        <X className="w-3 h-3" />
                      </Button>
                    </div>
                    
                    <div className="space-y-2 mb-3 max-h-48 overflow-y-auto">
                      {chatHistory.length === 0 ? (
                        <div className="text-amber-700 text-sm italic text-center py-2">
                          How did this outcome make you feel? Ask me about your next steps...
                        </div>
                      ) : (
                        chatHistory.map((chat, index) => (
                          <div key={index} className={`text-xs p-2 rounded ${
                            chat.sender === 'player' 
                              ? 'bg-blue-100 text-blue-800 ml-4' 
                              : 'bg-amber-200 text-amber-800 mr-4'
                          }`}>
                            <div className="font-medium text-xs mb-1">
                              {chat.sender === 'player' ? 'You' : 'Guide'}
                            </div>
                            {chat.message}
                          </div>
                        ))
                      )}
                    </div>
                    
                    <div className="flex space-x-2">
                      <Input
                        value={chatMessage}
                        onChange={(e) => setChatMessage(e.target.value)}
                        placeholder="Ask your guide..."
                        className="bg-white border-amber-300 text-amber-800 text-sm h-8"
                        onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                      />
                      <Button
                        onClick={handleSendMessage}
                        size="sm"
                        className="bg-amber-500 hover:bg-amber-600 text-white h-8 px-2"
                      >
                        <Send className="w-3 h-3" />
                      </Button>
                    </div>

                    <div className="absolute -top-1 left-4 w-3 h-3 bg-amber-800 rounded-full shadow-md" />
                    <div className="absolute -top-1 right-4 w-3 h-3 bg-amber-800 rounded-full shadow-md" />
                  </div>
                  
                  <div className="absolute top-0 right-6 transform -translate-y-1/2 w-0 h-0 border-l-4 border-r-4 border-b-4 border-transparent border-b-amber-600" />
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Avatar with Dropdown */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <motion.div
                whileHover={{ scale: 1.1 }}
                className="p-3 bg-black/40 backdrop-blur-sm rounded-full border border-white/20 cursor-pointer shadow-lg"
              >
                <User className="w-5 h-5 text-purple-400" />
              </motion.div>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="bg-black/90 backdrop-blur-xl border border-white/20 text-white">
              <DropdownMenuItem className="hover:bg-white/10 focus:bg-white/10">
                <Trophy className="w-4 h-4 mr-2 text-yellow-400" />
                Badges
              </DropdownMenuItem>
              <DropdownMenuItem className="hover:bg-white/10 focus:bg-white/10">
                <Battery className="w-4 h-4 mr-2 text-green-400" />
                Recharge Balance
              </DropdownMenuItem>
              <DropdownMenuItem className="hover:bg-white/10 focus:bg-white/10">
                <Settings className="w-4 h-4 mr-2 text-gray-400" />
                Settings
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      {/* Left Side Asset Balances with Animations */}
      <div className="absolute left-4 top-1/2 transform -translate-y-1/2 z-20 space-y-3">
        {updatedAssets.map((asset, index) => {
          const IconComponent = asset.icon;
          return (
            <motion.div
              key={asset.name}
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`relative flex items-center space-x-3 bg-black/50 backdrop-blur-sm rounded-xl px-4 py-3 border border-white/20 shadow-lg min-w-max ${
                asset.changed ? 'ring-2 ring-yellow-400/50' : ''
              }`}
            >
              <IconComponent className={`w-5 h-5 ${asset.color}`} />
              <div>
                <motion.div 
                  className="text-white text-sm font-bold drop-shadow-sm"
                  animate={asset.changed && animateCounters ? {
                    scale: [1, 1.2, 1],
                    color: asset.value > baseAssets[index].value ? ['#ffffff', '#22c55e', '#ffffff'] : ['#ffffff', '#ef4444', '#ffffff']
                  } : {}}
                  transition={{ duration: 1, delay: 1 + index * 0.2 }}
                >
                  ${(asset.value / 1000).toFixed(0)}K
                </motion.div>
                <div className="text-white/60 text-xs">{asset.name}</div>
              </div>
              
              {/* Change indicator */}
              {asset.changed && animateCounters && (
                <motion.div
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1 + index * 0.2 }}
                  className="absolute -top-2 -right-2"
                >
                  {asset.value > baseAssets[index].value ? (
                    <ArrowUp className="w-4 h-4 text-green-400" />
                  ) : (
                    <ArrowDown className="w-4 h-4 text-red-400" />
                  )}
                </motion.div>
              )}

              {/* Sparkle animation for changed assets */}
              {asset.changed && showParticles && (
                <div className="absolute inset-0 pointer-events-none">
                  {[...Array(3)].map((_, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ 
                        opacity: [0, 1, 0], 
                        scale: [0, 1, 0],
                        rotate: [0, 180, 360]
                      }}
                      transition={{ 
                        duration: 2,
                        delay: 1.5 + i * 0.3,
                        repeat: 2
                      }}
                      className="absolute text-yellow-400 text-xs"
                      style={{
                        top: `${Math.random() * 100}%`,
                        left: `${Math.random() * 100}%`
                      }}
                    >
                      ✨
                    </motion.div>
                  ))}
                </div>
              )}
            </motion.div>
          );
        })}
      </div>

      {/* Center Content - Main Consequence */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-[70vh] px-4">
        <AnimatePresence>
          {showConsequence && (
            <>
              {/* Main Consequence Parchment - Different style from challenge */}
              <motion.div
                initial={{ opacity: 0, y: 100, scale: 0.8, rotateX: -90 }}
                animate={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
                transition={{ 
                  type: "spring",
                  stiffness: 100,
                  damping: 20,
                  delay: 0.5
                }}
                className="relative mb-8"
              >
                <div 
                  className="bg-green-50 p-8 rounded-2xl border-4 border-green-600 shadow-2xl transform -rotate-1 max-w-2xl"
                  style={{
                    boxShadow: '0 0 40px rgba(34, 197, 94, 0.3)',
                    background: 'linear-gradient(135deg, #ecfdf5, #d1fae5)',
                  }}
                >
                  {/* Success pins instead of wooden pegs */}
                  <div className="absolute -top-3 left-8 w-6 h-6 bg-green-700 rounded-full shadow-lg flex items-center justify-center">
                    <CheckCircle className="w-3 h-3 text-green-100" />
                  </div>
                  <div className="absolute -top-3 right-8 w-6 h-6 bg-green-700 rounded-full shadow-lg flex items-center justify-center">
                    <CheckCircle className="w-3 h-3 text-green-100" />
                  </div>
                  
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1 }}
                    className="text-center"
                  >
                    <h2 className="text-3xl font-bold text-green-900 mb-2 flex items-center justify-center space-x-2">
                      <span className="text-2xl">{consequenceData.mainOutcome.icon}</span>
                      <span>{consequenceData.mainOutcome.title}</span>
                    </h2>
                    <p className="text-xl text-green-800 mb-4">
                      {consequenceData.mainOutcome.description}
                    </p>
                    
                    {/* Financial impact */}
                    <div className="flex justify-center space-x-6 text-lg font-bold">
                      {consequenceData.mainOutcome.cashGain && (
                        <div className="text-green-700">
                          Cash: +${consequenceData.mainOutcome.cashGain.toLocaleString()}
                        </div>
                      )}
                      {consequenceData.mainOutcome.cashLoss && (
                        <div className="text-blue-700">
                          Cash: ${consequenceData.mainOutcome.cashLoss.toLocaleString()}
                        </div>
                      )}
                      {consequenceData.mainOutcome.realEstateChange && (
                        <div className="text-cyan-700">
                          Property: +${consequenceData.mainOutcome.realEstateChange.toLocaleString()}
                        </div>
                      )}
                    </div>
                  </motion.div>
                </div>
              </motion.div>

              {/* Secondary Outcomes */}
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.5 }}
                className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl w-full mb-8"
              >
                {consequenceData.secondaryOutcomes.map((outcome, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 2 + index * 0.3 }}
                    className="relative"
                  >
                    <div 
                      className={`bg-black/60 backdrop-blur-sm p-4 rounded-lg border-2 shadow-lg ${
                        outcome.type === 'positive' 
                          ? 'border-green-400/50 bg-green-500/10' 
                          : 'border-red-400/50 bg-red-500/10'
                      }`}
                    >
                      <div className="flex items-start space-x-3">
                        <span className="text-2xl">{outcome.icon}</span>
                        <div className="flex-1">
                          <h3 className={`font-bold mb-1 ${
                            outcome.type === 'positive' ? 'text-green-300' : 'text-red-300'
                          }`}>
                            {outcome.title}
                          </h3>
                          <p className="text-white/80 text-sm mb-2">
                            {outcome.description}
                          </p>
                          <div className={`text-sm font-bold ${
                            outcome.type === 'positive' ? 'text-green-400' : 'text-red-400'
                          }`}>
                            {outcome.type === 'positive' ? '+' : ''}${outcome.change.toLocaleString()}
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>

              {/* Continue Button */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 3 }}
                className="text-center"
              >
                <Button
                  onClick={onContinue}
                  className="bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 text-white px-8 py-3 text-lg font-bold rounded-lg shadow-lg border-2 border-yellow-400"
                >
                  Continue Your Journey
                </Button>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}