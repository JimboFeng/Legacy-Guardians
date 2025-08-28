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
import backgroundImage from 'figma:asset/23c972859c61051e50eb5cd2c373b7e8f8a80ed8.png';

interface RentalMarketChallengeProps {
  onGoBack: () => void;
  onComplete: (choice: string) => void;
}

export default function RentalMarketChallenge({ onGoBack, onComplete }: RentalMarketChallengeProps) {
  const [showCoachTip, setShowCoachTip] = useState(false);
  const [showChatBox, setShowChatBox] = useState(false);
  const [chatMessage, setChatMessage] = useState('');
  const [chatHistory, setChatHistory] = useState<Array<{sender: 'player' | 'coach', message: string}>>([]);
  const [selectedChoice, setSelectedChoice] = useState<string | null>(null);

  // Asset balances from Dashboard
  const assets = [
    { name: 'Real Estate', value: '$1.35M', icon: Home, color: 'text-cyan-400' },
    { name: 'Stocks', value: '$30K', icon: TrendingUp, color: 'text-blue-400' },
    { name: 'Crypto', value: '$200K', icon: Bitcoin, color: 'text-yellow-400' },
    { name: 'Cash', value: '$420K', icon: DollarSign, color: 'text-green-400' }
  ];

  const choices = [
    {
      id: 'rent-immediately',
      title: 'Rent out your Eastern Suburb house immediately',
      description: 'List your property now to capture returning international demand',
      consequence: 'Quick rental income but may lock in current market rates'
    },
    {
      id: 'hold-and-buy',
      title: 'Hold cash and wait — maybe buy an inner-city apartment for rentals',
      description: 'Keep current property, buy additional inner-city rental for students',
      consequence: 'Higher potential returns but requires more capital investment'
    },
    {
      id: 'regional-investment',
      title: 'Invest in a regional property (cheaper, growing rental demand)',
      description: 'Diversify with affordable regional property seeing rental growth',
      consequence: 'Lower entry cost but potentially different tenant market'
    }
  ];

  const totalValue = 1350000 + 30000 + 200000 + 420000;
  const dailyGain = 15240;
  const achievements = 3;
  const daysPast = 7;
  const realFund = 500;

  const handleSendMessage = () => {
    if (chatMessage.trim()) {
      setChatHistory(prev => [...prev, { sender: 'player', message: chatMessage }]);
      
      // Simulate AI coach response
      setTimeout(() => {
        const responses = [
          "Consider where international students typically want to live - proximity to universities and transport.",
          "Think about the timeline - will demand return gradually or all at once?",
          "Regional properties can offer better yields, but research the local job market first.",
          "Inner-city apartments near universities might see the strongest rental demand recovery.",
          "Short-term gains from immediate rental vs. long-term stability from waiting for the right tenant - what's your priority?",
          "Consider the market cycle - are we at the bottom or still declining?"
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
      <div className="absolute inset-0 bg-black/20" />

      {/* Top Navigation Bar - Same as Dashboard but without Back button */}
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
          {/* Map Icon - Updated to navigate back */}
          <motion.div
            whileHover={{ scale: 1.1 }}
            className="p-3 bg-black/40 backdrop-blur-sm rounded-full border border-white/20 cursor-pointer shadow-lg"
            onClick={onGoBack}
          >
            <Map className="w-5 h-5 text-cyan-400" />
          </motion.div>

          {/* Investment Coach Icon with Enhanced Functionality */}
          <div className="relative">
            <motion.div
              whileHover={{ scale: 1.1 }}
              className="relative p-3 bg-black/40 backdrop-blur-sm rounded-full border border-white/20 cursor-pointer shadow-lg"
              onHoverStart={() => setShowCoachTip(true)}
              onHoverEnd={() => setShowCoachTip(false)}
              onClick={() => setShowChatBox(!showChatBox)}
            >
              <span className="text-lg">🏴‍☠️</span>

              {/* Enhanced Hover Tip */}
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
                        Think about short-term gains vs. long-term tenant stability.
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
                    {/* Parchment Header */}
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
                    
                    {/* Chat History */}
                    <div className="space-y-2 mb-3 max-h-48 overflow-y-auto">
                      {chatHistory.length === 0 ? (
                        <div className="text-amber-700 text-sm italic text-center py-2">
                          Ask me anything about this investment decision...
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
                    
                    {/* Input Area */}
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

                    {/* Parchment corner decorations */}
                    <div className="absolute -top-1 left-4 w-3 h-3 bg-amber-800 rounded-full shadow-md" />
                    <div className="absolute -top-1 right-4 w-3 h-3 bg-amber-800 rounded-full shadow-md" />
                  </div>
                  
                  {/* Chat bubble tail pointing up */}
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

      {/* Left Side Asset Balances - Same as Dashboard */}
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
        {/* News Parchment Scroll */}
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: 0.3 }}
          className="relative mb-8"
        >
          <div 
            className="bg-amber-50 p-8 rounded-lg border-4 border-amber-600 shadow-2xl transform rotate-1 max-w-2xl"
            style={{
              boxShadow: '0 0 30px rgba(217, 119, 6, 0.4)',
              background: 'linear-gradient(45deg, #fef3c7, #fde68a)',
            }}
          >
            {/* Wooden pegs */}
            <div className="absolute -top-2 left-8 w-4 h-4 bg-amber-800 rounded-full shadow-md" />
            <div className="absolute -top-2 right-8 w-4 h-4 bg-amber-800 rounded-full shadow-md" />
            
            <motion.h2 
              className="text-2xl font-bold text-amber-900 text-center mb-2"
              animate={{ 
                textShadow: [
                  '0 0 0px rgba(217, 119, 6, 0)',
                  '0 0 10px rgba(217, 119, 6, 0.5)',
                  '0 0 0px rgba(217, 119, 6, 0)'
                ]
              }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              🌏 BREAKING NEWS 🌏
            </motion.h2>
            <p className="text-xl text-amber-800 text-center font-medium">
              Borders are reopening. International students and workers are expected to return.
            </p>
          </div>
        </motion.div>

        {/* Choice Cards - Horizontally Centered */}
        <div className="flex justify-center w-full max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 w-full">
            {choices.map((choice, index) => (
              <motion.div
                key={choice.id}
                initial={{ opacity: 0, y: 100 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + index * 0.2 }}
                whileHover={{ 
                  scale: 1.02,
                  y: -5,
                  boxShadow: '0 15px 30px rgba(0, 0, 0, 0.2)'
                }}
                className={`relative cursor-pointer ${selectedChoice === choice.id ? 'opacity-50 pointer-events-none' : ''}`}
                onClick={() => handleChoiceSelect(choice.id)}
              >
                <div 
                  className="bg-amber-100 p-6 rounded-lg border-2 border-amber-700 shadow-xl transition-all duration-300 h-full"
                  style={{
                    background: 'linear-gradient(145deg, #92400e, #b45309)',
                    color: '#fef3c7'
                  }}
                >
                  {/* Wooden texture overlay */}
                  <div className="absolute inset-0 bg-gradient-to-br from-amber-600/20 to-amber-800/40 rounded-lg" />
                  
                  <div className="relative z-10 h-full flex flex-col">
                    <h3 className="text-lg font-bold mb-3 text-amber-100">
                      {choice.title}
                    </h3>
                    <p className="text-amber-200 text-sm mb-4 flex-grow">
                      {choice.description}
                    </p>
                    <div className="text-xs text-amber-300 italic border-t border-amber-600 pt-3 mt-auto">
                      💡 {choice.consequence}
                    </div>
                  </div>
                </div>

                {selectedChoice === choice.id && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="absolute inset-0 flex items-center justify-center bg-green-500/20 rounded-lg border-2 border-green-400"
                  >
                    <div className="bg-green-500 text-white px-4 py-2 rounded-lg font-bold">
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