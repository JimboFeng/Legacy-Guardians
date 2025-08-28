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
  CheckCircle,
  Lock,
  Users
} from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from './ui/dropdown-menu';
import backgroundImage from 'figma:asset/27563a78b1b2271ab95b3cdf5f652bb7aeb8a6eb.png';

interface ConsequenceScreen2Props {
  challenge1Choice: string;
  challenge2Choice: string;
  onContinue: () => void;
  onGoBack: () => void;
}

// Consequence data for Event 2 choices
const getEvent2ConsequenceData = (choice: string) => {
  const isLongTerm = choice !== 'buy-suburban-property';
  
  switch (choice) {
    case 'raise-rent-aggressive':
      return {
        mainOutcome: {
          title: 'Aggressive Rent Increase Success!',
          description: `${isLongTerm ? 'After 6 months: ' : ''}Your rental income spikes as you capitalize on the tight market`,
          cashGain: 25000,
          realEstateChange: 0,
          icon: '💰',
          timeFrame: isLongTerm ? 'After 6 months' : 'Immediate'
        },
        secondaryOutcomes: [
          {
            title: 'Moderate rent strategy gains steady income',
            description: 'Conservative approach shows stable returns',
            change: 15000,
            type: 'positive',
            icon: '🏠'
          },
          {
            title: 'Suburban property market continues to rise',
            description: 'New investment opportunities remain strong',
            change: 80000,
            type: 'positive',
            icon: '🌆'
          }
        ],
        timeProgression: 180 // 6 months for rent strategy
      };
    case 'moderate-rent':
      return {
        mainOutcome: {
          title: 'Stable Tenant Strategy Pays Off!',
          description: `${isLongTerm ? 'After 6 months: ' : ''}Your moderate approach attracts quality long-term tenants`,
          cashGain: 15000,
          realEstateChange: 10000,
          icon: '🏠',
          timeFrame: isLongTerm ? 'After 6 months' : 'Immediate'
        },
        secondaryOutcomes: [
          {
            title: 'Aggressive rent increases show short-term gains',
            description: 'Higher rents bring immediate income boost',
            change: 25000,
            type: 'positive',
            icon: '💰'
          },
          {
            title: 'Suburban expansion opportunity remains',
            description: 'Portfolio growth potential in suburban markets',
            change: 80000,
            type: 'positive',
            icon: '🏘️'
          }
        ],
        timeProgression: 180 // 6 months for rent strategy
      };
    case 'buy-suburban-property':
      return {
        mainOutcome: {
          title: 'Suburban Property Investment Goldmine!',
          description: 'Your new suburban property rises with demand and generates strong rental income',
          cashLoss: -200000,
          realEstateChange: 280000,
          icon: '🏘️',
          timeFrame: 'Immediate'
        },
        secondaryOutcomes: [
          {
            title: 'Existing rental income strategies',
            description: 'Both aggressive and moderate rent approaches show gains',
            change: 20000,
            type: 'positive',
            icon: '📈'
          },
          {
            title: 'Suburban market momentum continues',
            description: 'Your timing captures the market upswing perfectly',
            change: 40000,
            type: 'positive',
            icon: '🌟'
          }
        ],
        timeProgression: 1 // Immediate property acquisition
      };
    default:
      return getEvent2ConsequenceData('moderate-rent');
  }
};

export default function ConsequenceScreen2({ challenge1Choice, challenge2Choice, onContinue, onGoBack }: ConsequenceScreen2Props) {
  const [showCoachTip, setShowCoachTip] = useState(false);
  const [showChatBox, setShowChatBox] = useState(false);
  const [chatMessage, setChatMessage] = useState('');
  const [chatHistory, setChatHistory] = useState<Array<{sender: 'player' | 'coach', message: string}>>([]);
  const [showConsequence, setShowConsequence] = useState(false);
  const [animateCounters, setAnimateCounters] = useState(false);
  const [showParticles, setShowParticles] = useState(false);

  const consequenceData = getEvent2ConsequenceData(challenge2Choice);

  // Get base assets from Challenge 1 consequences
  const getBaseAssetsFromChallenge1 = (choice: string) => {
    switch (choice) {
      case 'purchase-now':
        return [
          { name: 'Real Estate', value: 1650000, icon: Home, color: 'text-cyan-400' },
          { name: 'Stocks', value: 30000, icon: TrendingUp, color: 'text-blue-400' },
          { name: 'Crypto', value: 200000, icon: Bitcoin, color: 'text-yellow-400' },
          { name: 'Cash', value: 220000, icon: DollarSign, color: 'text-green-400' }
        ];
      case 'rental-strategy':
        return [
          { name: 'Real Estate', value: 1400000, icon: Home, color: 'text-cyan-400' },
          { name: 'Stocks', value: 30000, icon: TrendingUp, color: 'text-blue-400' },
          { name: 'Crypto', value: 200000, icon: Bitcoin, color: 'text-yellow-400' },
          { name: 'Cash', value: 465000, icon: DollarSign, color: 'text-green-400' }
        ];
      case 'wait-and-see':
      default:
        return [
          { name: 'Real Estate', value: 1350000, icon: Home, color: 'text-cyan-400' },
          { name: 'Stocks', value: 30000, icon: TrendingUp, color: 'text-blue-400' },
          { name: 'Crypto', value: 200000, icon: Bitcoin, color: 'text-yellow-400' },
          { name: 'Cash', value: 420000, icon: DollarSign, color: 'text-green-400' }
        ];
    }
  };

  const baseAssets = getBaseAssetsFromChallenge1(challenge1Choice);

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

  const dailyGain = Math.floor(newTotalValue * 0.008) + (portfolioChange > 0 ? Math.floor(portfolioChange * 0.02) : 0);
  const achievements = 5; // Gained another achievement
  const baseDays = challenge1Choice === 'purchase-now' ? 1 : 180;
  const daysPast = baseDays + consequenceData.timeProgression;
  const realFund = 500;

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowConsequence(true);
    }, 1000);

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
          "Excellent decision! You're learning to balance short-term gains with long-term stability.",
          "Rental markets are cyclical - your choice shows good understanding of market timing.",
          "Building a diverse property portfolio is key to sustainable wealth creation.",
          "Remember, every investment decision teaches us about risk and reward balance."
        ];
        const randomResponse = responses[Math.floor(Math.random() * responses.length)];
        setChatHistory(prev => [...prev, { sender: 'coach', message: randomResponse }]);
      }, 1000);
      
      setChatMessage('');
    }
  };

  // Enhanced particle component for Event 2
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

  const GreenArrowParticle = ({ delay = 0 }: { delay?: number }) => (
    <motion.div
      initial={{ opacity: 0, scale: 0, y: 30 }}
      animate={{ 
        opacity: [0, 1, 1, 0], 
        scale: [0, 1.2, 1, 0], 
        y: [30, -10, -30, -50],
      }}
      transition={{ 
        duration: 1.5,
        delay,
        ease: "easeOut"
      }}
      className="absolute text-green-400 text-lg pointer-events-none"
    >
      ↗️
    </motion.div>
  );

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Background Image - Same as Challenge1Event2 */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('${backgroundImage}')`
        }}
      />
      
      <div className="absolute inset-0 bg-black/30" />

      {/* Top Navigation Bar - Same as Challenge1Event2 */}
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

          {/* Portfolio Stats with Enhanced Animations */}
          <div className="flex items-center space-x-6">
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
              
              {showParticles && portfolioChange > 0 && (
                <div className="absolute inset-0 pointer-events-none">
                  {[...Array(4)].map((_, i) => (
                    <GoldCoinParticle key={i} delay={i * 0.2} />
                  ))}
                  {[...Array(2)].map((_, i) => (
                    <GreenArrowParticle key={i} delay={0.5 + i * 0.3} />
                  ))}
                </div>
              )}
            </motion.div>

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

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-center bg-black/40 backdrop-blur-sm rounded-lg px-3 py-2 border border-white/20"
            >
              <motion.div 
                className="text-cyan-400 text-lg font-bold drop-shadow-sm"
                animate={animateCounters ? {
                  scale: [1, 1.1, 1],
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
          <motion.div
            whileHover={{ scale: 1.1 }}
            className="p-3 bg-black/40 backdrop-blur-sm rounded-full border border-white/20 cursor-pointer shadow-lg"
            onClick={onGoBack}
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
                        Great choice! You're building a solid foundation for long-term wealth creation.
                      </div>
                    </div>
                    <div className="absolute top-0 right-4 transform -translate-y-1/2 w-0 h-0 border-l-4 border-r-4 border-b-4 border-transparent border-b-black/95" />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>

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
                          Ask me about your investment strategy and next steps...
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

      {/* Left Side Asset Balances - Same as Challenge1Event2 */}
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

      {/* Center Content - Main Consequence with Silver Trim */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-[70vh] px-4">
        <AnimatePresence>
          {showConsequence && (
            <>
              {/* Main Consequence Parchment - Silver trim for progression */}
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
                  className="bg-purple-50 p-8 rounded-2xl border-4 border-purple-600 shadow-2xl transform rotate-1 max-w-2xl"
                  style={{
                    boxShadow: '0 0 40px rgba(147, 51, 234, 0.3)',
                    background: 'linear-gradient(135deg, #faf5ff, #ede9fe)',
                  }}
                >
                  {/* Silver pins for progression */}
                  <div className="absolute -top-3 left-8 w-6 h-6 bg-gray-600 rounded-full shadow-lg flex items-center justify-center border-2 border-gray-300">
                    <CheckCircle className="w-3 h-3 text-gray-200" />
                  </div>
                  <div className="absolute -top-3 right-8 w-6 h-6 bg-gray-600 rounded-full shadow-lg flex items-center justify-center border-2 border-gray-300">
                    <CheckCircle className="w-3 h-3 text-gray-200" />
                  </div>
                  
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1 }}
                    className="text-center"
                  >
                    <h2 className="text-3xl font-bold text-purple-900 mb-2 flex items-center justify-center space-x-2">
                      <span className="text-2xl">{consequenceData.mainOutcome.icon}</span>
                      <span>{consequenceData.mainOutcome.title}</span>
                    </h2>
                    <p className="text-xl text-purple-800 mb-4">
                      {consequenceData.mainOutcome.description}
                    </p>
                    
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
                            +${outcome.change.toLocaleString()}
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
                  className="bg-gradient-to-r from-purple-500 to-indigo-500 hover:from-purple-600 hover:to-indigo-600 text-white px-8 py-3 text-lg font-bold rounded-lg shadow-lg border-2 border-purple-400"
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