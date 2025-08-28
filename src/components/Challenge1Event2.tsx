import { useState } from 'react';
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
  Settings
} from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from './ui/dropdown-menu';
import backgroundImage from 'figma:asset/27563a78b1b2271ab95b3cdf5f652bb7aeb8a6eb.png';

interface Challenge1Event2Props {
  challenge1Choice: string;
  onGoBack: () => void;
  onComplete: (choice: string) => void;
}

export default function Challenge1Event2({ challenge1Choice, onGoBack, onComplete }: Challenge1Event2Props) {
  const [showCoachTip, setShowCoachTip] = useState(false);
  const [showChatBox, setShowChatBox] = useState(false);
  const [chatMessage, setChatMessage] = useState('');
  const [chatHistory, setChatHistory] = useState<Array<{sender: 'player' | 'coach', message: string}>>([]);
  const [selectedChoice, setSelectedChoice] = useState<string | null>(null);

  // Get asset values based on Challenge 1 choice consequences
  const getAssetsFromChallenge1 = (choice: string) => {
    switch (choice) {
      case 'purchase-now':
        return [
          { name: 'Real Estate', value: '$1.65M', icon: Home, color: 'text-cyan-400' },
          { name: 'Stocks', value: '$30K', icon: TrendingUp, color: 'text-blue-400' },
          { name: 'Crypto', value: '$200K', icon: Bitcoin, color: 'text-yellow-400' },
          { name: 'Cash', value: '$220K', icon: DollarSign, color: 'text-green-400' }
        ];
      case 'rental-strategy':
        return [
          { name: 'Real Estate', value: '$1.40M', icon: Home, color: 'text-cyan-400' },
          { name: 'Stocks', value: '$30K', icon: TrendingUp, color: 'text-blue-400' },
          { name: 'Crypto', value: '$200K', icon: Bitcoin, color: 'text-yellow-400' },
          { name: 'Cash', value: '$465K', icon: DollarSign, color: 'text-green-400' }
        ];
      case 'wait-and-see':
      default:
        return [
          { name: 'Real Estate', value: '$1.35M', icon: Home, color: 'text-cyan-400' },
          { name: 'Stocks', value: '$30K', icon: TrendingUp, color: 'text-blue-400' },
          { name: 'Crypto', value: '$200K', icon: Bitcoin, color: 'text-yellow-400' },
          { name: 'Cash', value: '$420K', icon: DollarSign, color: 'text-green-400' }
        ];
    }
  };

  const assets = getAssetsFromChallenge1(challenge1Choice);

  const choices = [
    {
      id: 'raise-rent-aggressive',
      title: 'Raise rent on your house aggressively',
      description: 'Take advantage of the tight rental market to maximize immediate income',
      consequence: 'Quick rental income boost, but tenant turnover later → +$25K now, future instability'
    },
    {
      id: 'moderate-rent',
      title: 'Keep rent moderate to attract stable tenants',
      description: 'Prioritize tenant retention and steady income over maximum profits',
      consequence: 'Stable long-term renters → +$15K steady gain, portfolio stable'
    },
    {
      id: 'buy-suburban-property',
      title: 'Use cash to buy another suburban property for rental income',
      description: 'Expand your portfolio while demand is high in suburban markets',
      consequence: 'Suburban property rises with demand → portfolio +$80K, new rental income stream'
    }
  ];

  const totalValue = assets.reduce((sum, asset) => {
    return sum + parseFloat(asset.value.replace(/[$MK]/g, '')) * (asset.value.includes('M') ? 1000000 : 1000);
  }, 0);
  const dailyGain = Math.floor(totalValue * 0.008); // 0.8% daily gain based on portfolio
  const achievements = 4;
  const daysPast = challenge1Choice === 'purchase-now' ? 1 : 180; // Immediate for purchase, 6 months for others
  const realFund = 500;

  const handleSendMessage = () => {
    if (chatMessage.trim()) {
      setChatHistory(prev => [...prev, { sender: 'player', message: chatMessage }]);
      
      // Simulate AI coach response
      setTimeout(() => {
        const responses = [
          "High rents can drive good tenants away - consider the long-term relationship value.",
          "Tenant turnover costs money: advertising, cleaning, vacancy periods, and screening.",
          "Stable tenants often take better care of properties and cause fewer headaches.",
          "Market conditions change - aggressive pricing today might backfire tomorrow.",
          "Consider your local rental market competition and tenant demographics.",
          "Cash flow is important, but sustainable growth protects your investment long-term."
        ];
        const randomResponse = responses[Math.floor(Math.random() * responses.length)];
        setChatHistory(prev => [...prev, { sender: 'coach', message: randomResponse }]);
      }, 1000);
      
      setChatMessage('');
    }
  };

  const handleChoiceSelect = (choiceId: string) => {
    setSelectedChoice(choiceId);
    // Simulate processing the choice
    setTimeout(() => {
      onComplete(choiceId);
    }, 2000);
  };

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
      <div className="absolute inset-0 bg-black/25" />

      {/* Top Navigation Bar - Same as Consequence screen */}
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

          {/* Portfolio Stats */}
          <div className="flex items-center space-x-6">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center bg-black/40 backdrop-blur-sm rounded-lg px-3 py-2 border border-white/20"
            >
              <div className="bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent text-lg font-bold drop-shadow-sm">
                ${(totalValue / 1000000).toFixed(2)}M
              </div>
              <div className="text-white/70 text-xs">Total Portfolio</div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-center bg-black/40 backdrop-blur-sm rounded-lg px-3 py-2 border border-white/20"
            >
              <div className="text-green-400 text-lg font-bold drop-shadow-sm">+${dailyGain.toLocaleString()}</div>
              <div className="text-white/70 text-xs">Daily Gain</div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-center bg-black/40 backdrop-blur-sm rounded-lg px-3 py-2 border border-white/20"
            >
              <div className="text-purple-400 text-lg font-bold drop-shadow-sm">{achievements}</div>
              <div className="text-white/70 text-xs">Achievements</div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-center bg-black/40 backdrop-blur-sm rounded-lg px-3 py-2 border border-white/20"
            >
              <div className="text-cyan-400 text-lg font-bold drop-shadow-sm">{daysPast}</div>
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
                        Rents are high, but short-term profits can mean long-term risks if tenants leave.
                      </div>
                    </div>
                    <div className="absolute top-0 right-4 transform -translate-y-1/2 w-0 h-0 border-l-4 border-r-4 border-b-4 border-transparent border-b-black/95" />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>

            {/* Slide-down Parchment Chat Box */}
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
                          Ask me about rental market strategies and tenant relationships...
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

      {/* Left Side Asset Balances */}
      <div className="absolute left-4 top-1/2 transform -translate-y-1/2 z-20 space-y-3">
        {assets.map((asset, index) => {
          const IconComponent = asset.icon;
          return (
            <motion.div
              key={asset.name}
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="flex items-center space-x-3 bg-black/50 backdrop-blur-sm rounded-xl px-4 py-3 border border-white/20 shadow-lg min-w-max"
            >
              <IconComponent className={`w-5 h-5 ${asset.color}`} />
              <div>
                <div className="text-white text-sm font-bold drop-shadow-sm">{asset.value}</div>
                <div className="text-white/60 text-xs">{asset.name}</div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Center Content */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-[70vh] px-4">
        {/* News Alert - Rental Market Crisis */}
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: 0.3 }}
          className="relative mb-8"
        >
          <div 
            className="bg-red-50 p-8 rounded-xl border-4 border-red-600 shadow-2xl transform rotate-1 max-w-2xl"
            style={{
              boxShadow: '0 0 35px rgba(220, 38, 38, 0.4)',
              background: 'linear-gradient(135deg, #fef2f2, #fee2e2)',
            }}
          >
            {/* Alert pins */}
            <div className="absolute -top-3 left-8 w-5 h-5 bg-red-800 rounded-full shadow-lg transform rotate-12" />
            <div className="absolute -top-3 right-8 w-5 h-5 bg-red-800 rounded-full shadow-lg transform -rotate-12" />
            
            <motion.h2 
              className="text-2xl font-bold text-red-900 text-center mb-2"
              animate={{ 
                textShadow: [
                  '0 0 0px rgba(220, 38, 38, 0)',
                  '0 0 15px rgba(220, 38, 38, 0.6)',
                  '0 0 0px rgba(220, 38, 38, 0)'
                ]
              }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              📢 BREAKING NEWS 📢
            </motion.h2>
            <p className="text-xl text-red-800 text-center font-medium">
              Rental vacancies hit record lows. Renters compete fiercely, pushing up prices.
            </p>
          </div>
        </motion.div>

        {/* Choice Cards - Enhanced Visual Accessibility */}
        <div className="flex justify-center w-full max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 w-full">
            {choices.map((choice, index) => (
              <motion.div
                key={choice.id}
                initial={{ opacity: 0, y: 100 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + index * 0.2 }}
                whileHover={{ 
                  scale: 1.05,
                  y: -8,
                  boxShadow: '0 20px 40px rgba(0, 0, 0, 0.3)'
                }}
                className={`relative cursor-pointer ${selectedChoice === choice.id ? 'opacity-50 pointer-events-none' : ''}`}
                onClick={() => handleChoiceSelect(choice.id)}
              >
                <div 
                  className="p-6 rounded-xl border-3 shadow-2xl transition-all duration-300 h-full overflow-hidden relative"
                  style={{
                    background: 'linear-gradient(145deg, #1f2937, #374151)',
                    color: '#f9fafb',
                    border: '3px solid rgba(59, 130, 246, 0.6)',
                    boxShadow: '0 10px 25px rgba(0, 0, 0, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.1)'
                  }}
                >
                  {/* Enhanced visual indicators */}
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-400 via-purple-500 to-cyan-400" />
                  
                  {/* Choice letter indicator */}
                  <div className="absolute -top-3 -left-3 w-8 h-8 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center text-black font-bold text-sm shadow-lg">
                    {String.fromCharCode(65 + index)}
                  </div>
                  
                  <div className="relative z-10 h-full flex flex-col">
                    <h3 className="text-lg font-bold mb-4 text-blue-300 leading-tight">
                      {choice.title}
                    </h3>
                    <p className="text-gray-200 text-sm mb-4 flex-grow leading-relaxed">
                      {choice.description}
                    </p>
                    <div className="text-xs text-yellow-300 italic border-t border-gray-600 pt-4 mt-auto bg-black/20 rounded p-3 -mx-2">
                      💡 {choice.consequence}
                    </div>
                  </div>

                  {/* Hover glow effect */}
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-xl opacity-0 hover:opacity-100 transition-opacity duration-300" />
                </div>

                {selectedChoice === choice.id && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="absolute inset-0 flex items-center justify-center bg-green-500/20 rounded-xl border-3 border-green-400"
                  >
                    <div className="bg-green-500 text-white px-6 py-3 rounded-lg font-bold text-lg shadow-lg">
                      ✓ Choice Selected!
                    </div>
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>
        </div>

        {/* Progress indicator */}
        {selectedChoice && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-8 text-center"
          >
            <div className="bg-black/50 backdrop-blur-sm rounded-lg px-6 py-3 border border-white/30">
              <div className="text-white font-medium">Processing your decision...</div>
              <div className="flex justify-center mt-2">
                <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-yellow-400" />
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}