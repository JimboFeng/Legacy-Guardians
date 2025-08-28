import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Shield, 
  Compass, 
  Map, 
  Sparkles, 
  User, 
  Home, 
  TrendingUp, 
  Bitcoin,
  DollarSign,
  Award,
  Calendar,
  Trophy,
  Battery,
  Settings,
  Building,
  TrendingDown,
  Banknote,
  AlertTriangle,
  ShieldAlert,
  Zap,
  BarChart3,
  Target,
  Cpu,
  Rocket,
  CheckCircle,
  Layers,
  Skull,
  Scale,
  MessageCircle,
  Copy,
  Share,
  MapPin,
  Calendar as CalendarIcon,
  Car,
  Bed,
  Bath
} from 'lucide-react';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from './ui/dropdown-menu';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import treasureMapImage from 'figma:asset/211007a05e2e16c3d563c8a71cb6383bfc6b0901.png';
import propertyImage from 'figma:asset/ab215ef080dfe03a9d3c4b1b2e65edb3a929cd00.png';

interface DashboardProps {
  onNavigateToChallenge?: (challenge: string) => void;
}

export default function Dashboard({ onNavigateToChallenge }: DashboardProps = {}) {
  const [hoveredStop, setHoveredStop] = useState<string | null>(null);
  const [showAICoach, setShowAICoach] = useState(false);
  const [showNavAICoach, setShowNavAICoach] = useState(false);
  const [showDailyGainPopup, setShowDailyGainPopup] = useState(false);
  const [showAchievementsPopup, setShowAchievementsPopup] = useState(false);
  const [showRealFundPopup, setShowRealFundPopup] = useState(false);
  const [showPropertyProfile, setShowPropertyProfile] = useState(false);
  const [rechargeAmount, setRechargeAmount] = useState('');
  const [shareableLink, setShareableLink] = useState('');

  // Asset balances from previous screen
  const assets = [
    { name: 'Real Estate', value: '$1.35M', icon: Home, color: 'text-cyan-400' },
    { name: 'Stocks', value: '$30K', icon: TrendingUp, color: 'text-blue-400' },
    { name: 'Crypto', value: '$200K', icon: Bitcoin, color: 'text-yellow-400' },
    { name: 'Cash', value: '$420K', icon: DollarSign, color: 'text-green-400' }
  ];

  // Asset breakdown for Daily Gain popup
  const assetBreakdown = [
    { name: 'Real Estate', gain: '+$12,500', percentage: '+0.93%', color: 'text-green-400' },
    { name: 'Stocks', gain: '+$1,240', percentage: '+4.13%', color: 'text-green-400' },
    { name: 'Crypto', gain: '+$2,800', percentage: '+1.40%', color: 'text-green-400' },
    { name: 'Cash', gain: '-$1,300', percentage: '-0.31%', color: 'text-red-400' }
  ];

  // Badges for Achievements popup
  const badges = [
    { name: 'First Investment', description: 'Made your first investment decision', earned: true, icon: '🏆' },
    { name: 'Portfolio Builder', description: 'Diversified across 3+ asset types', earned: true, icon: '📊' },
    { name: 'Risk Taker', description: 'Invested in high-risk assets', earned: true, icon: '🎯' },
    { name: 'Crypto Pioneer', description: 'Made first cryptocurrency investment', earned: false, icon: '⚡' },
    { name: 'Property Mogul', description: 'Own real estate worth $1M+', earned: false, icon: '🏠' },
    { name: 'Market Master', description: 'Complete all learning modules', earned: false, icon: '🎓' }
  ];

  // Learning stops with repositioned stops 9-14
  const learningStops = [
    // Property Investment (🏡) - First 4 stops remain the same
    { 
      title: 'Housing Crisis', 
      category: 'Property Investment',
      position: { x: '18%', y: '28%' }, // Near tree house, within island
      color: 'from-cyan-400 to-teal-500',
      icon: Building,
      status: 'available'
    },
    { 
      title: 'Price Growth', 
      category: 'Property Investment',
      position: { x: '15%', y: '42%' }, // Following path down
      color: 'from-cyan-400 to-teal-500',
      icon: TrendingUp,
      status: 'locked'
    },
    { 
      title: 'Rental Market', 
      category: 'Property Investment',
      position: { x: '20%', y: '58%' }, // Continuing along path
      color: 'from-cyan-400 to-teal-500',
      icon: Banknote,
      status: 'locked'
    },
    { 
      title: 'Market Downturn', 
      category: 'Property Investment',
      position: { x: '28%', y: '72%' }, // Moving toward bottom
      color: 'from-cyan-400 to-teal-500',
      icon: TrendingDown,
      status: 'locked'
    },
    { 
      title: 'COVID Shifts', 
      category: 'Property Investment',
      position: { x: '32%', y: '68%' }, // Moved up from 85% to 68%
      color: 'from-cyan-400 to-teal-500',
      icon: ShieldAlert,
      status: 'locked'
    },

    // Share Market Investment (📊) - Stops 6-8 remain the same
    { 
      title: 'Stock Surge', 
      category: 'Share Market Investment',
      position: { x: '38%', y: '58%' }, // Moved up from 75% to 58%
      color: 'from-blue-500 to-indigo-600',
      icon: Zap,
      status: 'locked'
    },
    { 
      title: 'Market Crash', 
      category: 'Share Market Investment',
      position: { x: '45%', y: '48%' }, // Moved up from 65% to 48%
      color: 'from-blue-500 to-indigo-600',
      icon: AlertTriangle,
      status: 'locked'
    },
    { 
      title: 'Short Squeeze', 
      category: 'Share Market Investment',
      position: { x: '52%', y: '38%' }, // Moved up from 55% to 38% - above grey fly
      color: 'from-blue-500 to-indigo-600',
      icon: Target,
      status: 'locked'
    },
    { 
      title: 'Tech Slump', 
      category: 'Share Market Investment',
      position: { x: '56%', y: '25%' }, // Stop 9 - Right above grey fly, repositioned
      color: 'from-blue-500 to-indigo-600',
      icon: Cpu,
      status: 'locked'
    },
    { 
      title: 'AI Rally', 
      category: 'Share Market Investment',
      position: { x: '62%', y: '35%' }, // Stop 10 - Evenly spaced from stop 9
      color: 'from-blue-500 to-indigo-600',
      icon: Rocket,
      status: 'locked'
    },

    // Crypto Investment (💻) - Stops 11-14 evenly spaced
    { 
      title: 'Bitcoin Approval', 
      category: 'Crypto Investment',
      position: { x: '68%', y: '45%' }, // Stop 11 - Evenly spaced
      color: 'from-yellow-500 to-orange-600',
      icon: CheckCircle,
      status: 'locked'
    },
    { 
      title: 'Ethereum Merge', 
      category: 'Crypto Investment',
      position: { x: '74%', y: '55%' }, // Stop 12 - Evenly spaced
      color: 'from-yellow-500 to-orange-600',
      icon: Layers,
      status: 'locked'
    },
    { 
      title: 'Exchange Collapse', 
      category: 'Crypto Investment',
      position: { x: '78%', y: '65%' }, // Stop 13 - Evenly spaced
      color: 'from-yellow-500 to-orange-600',
      icon: Skull,
      status: 'locked'
    },
    { 
      title: 'Regulation Issues', 
      category: 'Crypto Investment',
      position: { x: '82%', y: '70%' }, // Stop 14 - Final stop, evenly spaced
      color: 'from-yellow-500 to-orange-600',
      icon: Scale,
      status: 'locked'
    }
  ];

  const totalValue = 1350000 + 30000 + 200000 + 420000;
  const dailyGain = 15240;
  const achievements = 3;
  const daysPast = 7;
  const realFund = 500; // Changed from totalCashCharged

  const generateShareableLink = () => {
    if (rechargeAmount) {
      const link = `https://legacyguardians.com/recharge?amount=${rechargeAmount}&user=alex&token=${Math.random().toString(36).substring(7)}`;
      setShareableLink(link);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(shareableLink);
  };

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Full Screen Treasure Map Background */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('${treasureMapImage}')`
        }}
      />

      {/* Top Navigation Bar - Now with Portfolio Stats */}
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

          {/* Portfolio Stats - Now includes hover popups */}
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

            {/* Daily Gain with Hover Popup */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="relative text-center bg-black/40 backdrop-blur-sm rounded-lg px-3 py-2 border border-white/20 cursor-pointer"
              onHoverStart={() => setShowDailyGainPopup(true)}
              onHoverEnd={() => setShowDailyGainPopup(false)}
            >
              <div className="text-green-400 text-lg font-bold drop-shadow-sm">+${dailyGain.toLocaleString()}</div>
              <div className="text-white/70 text-xs">Daily Gain</div>

              {/* Daily Gain Popup */}
              <AnimatePresence>
                {showDailyGainPopup && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.8 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.8 }}
                    className="absolute top-full left-1/2 transform -translate-x-1/2 mt-2 z-50"
                  >
                    <Card className="bg-black/95 backdrop-blur-xl border-white/30 text-white min-w-max">
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm text-white">Asset Breakdown</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-2">
                        {assetBreakdown.map((asset, index) => (
                          <div key={asset.name} className="flex justify-between items-center space-x-4">
                            <span className="text-xs text-white/70">{asset.name}</span>
                            <div className="flex space-x-2">
                              <span className={`text-xs font-bold ${asset.color}`}>{asset.gain}</span>
                              <span className={`text-xs ${asset.color}`}>{asset.percentage}</span>
                            </div>
                          </div>
                        ))}
                      </CardContent>
                    </Card>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>

            {/* Achievements with Hover Popup */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="relative text-center bg-black/40 backdrop-blur-sm rounded-lg px-3 py-2 border border-white/20 cursor-pointer"
              onHoverStart={() => setShowAchievementsPopup(true)}
              onHoverEnd={() => setShowAchievementsPopup(false)}
            >
              <div className="text-purple-400 text-lg font-bold drop-shadow-sm">{achievements}</div>
              <div className="text-white/70 text-xs">Achievements</div>

              {/* Achievements Popup */}
              <AnimatePresence>
                {showAchievementsPopup && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.8 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.8 }}
                    className="absolute top-full left-1/2 transform -translate-x-1/2 mt-2 z-50"
                  >
                    <Card className="bg-black/95 backdrop-blur-xl border-white/30 text-white w-80">
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm text-white">Your Badges</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-2 max-h-60 overflow-y-auto">
                        {badges.map((badge, index) => (
                          <div key={badge.name} className={`flex items-center space-x-3 p-2 rounded-lg ${badge.earned ? 'bg-green-500/20' : 'bg-gray-500/20'}`}>
                            <span className="text-lg">{badge.icon}</span>
                            <div className="flex-1">
                              <div className={`text-xs font-bold ${badge.earned ? 'text-green-400' : 'text-gray-400'}`}>
                                {badge.name}
                              </div>
                              <div className="text-xs text-white/60">{badge.description}</div>
                            </div>
                            {badge.earned && <Badge className="bg-green-500 text-white text-xs">Earned</Badge>}
                          </div>
                        ))}
                      </CardContent>
                    </Card>
                  </motion.div>
                )}
              </AnimatePresence>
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

            {/* Real Fund with Hover Popup */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="relative text-center bg-black/40 backdrop-blur-sm rounded-lg px-3 py-2 border border-white/20 cursor-pointer"
              onHoverStart={() => setShowRealFundPopup(true)}
              onHoverEnd={() => setShowRealFundPopup(false)}
            >
              <div className="text-orange-400 text-lg font-bold drop-shadow-sm">${realFund}</div>
              <div className="text-white/70 text-xs">Real Fund</div>

              {/* Real Fund Popup */}
              <AnimatePresence>
                {showRealFundPopup && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.8 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.8 }}
                    className="absolute top-full left-1/2 transform -translate-x-1/2 mt-2 z-50"
                  >
                    <Card className="bg-black/95 backdrop-blur-xl border-white/30 text-white w-80">
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm text-white">Recharge Account</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-2">
                          <label className="text-xs text-white/70">Amount to Recharge ($)</label>
                          <Input
                            type="number"
                            placeholder="Enter amount"
                            value={rechargeAmount}
                            onChange={(e) => setRechargeAmount(e.target.value)}
                            className="bg-white/10 border-white/30 text-white placeholder-white/50"
                          />
                        </div>
                        <Button 
                          onClick={generateShareableLink}
                          className="w-full bg-orange-500 hover:bg-orange-600 text-white"
                          disabled={!rechargeAmount}
                        >
                          <Share className="w-4 h-4 mr-2" />
                          Generate Link
                        </Button>
                        {shareableLink && (
                          <div className="space-y-2">
                            <div className="text-xs text-white/70">Shareable Link:</div>
                            <div className="flex space-x-2">
                              <Input
                                value={shareableLink}
                                readOnly
                                className="bg-white/10 border-white/30 text-white text-xs"
                              />
                              <Button 
                                onClick={copyToClipboard}
                                size="sm"
                                className="bg-cyan-500 hover:bg-cyan-600"
                              >
                                <Copy className="w-3 h-3" />
                              </Button>
                            </div>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  </motion.div>
                )}
              </AnimatePresence>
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

          {/* Investment Coach Icon - Simple pirate face with hover popup */}
          <motion.div
            whileHover={{ scale: 1.1 }}
            className="relative p-3 bg-black/40 backdrop-blur-sm rounded-full border border-white/20 cursor-pointer shadow-lg"
            onHoverStart={() => setShowNavAICoach(true)}
            onHoverEnd={() => setShowNavAICoach(false)}
          >
            {/* Simple Pirate Face - No animations or green dot */}
            <span className="text-lg">🏴‍☠️</span>

            {/* Chat Box for navigation coach */}
            {showNavAICoach && (
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.8 }}
                animate={{ opacity: 1, y: -10, scale: 1 }}
                className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-full mb-2"
              >
                <div className="bg-black/95 backdrop-blur-xl rounded-lg p-3 border border-white/30 shadow-xl max-w-xs whitespace-nowrap">
                  <div className="text-white text-sm drop-shadow-sm">Hi Alex, I'm your AI investment coach! You can ask me anything about investment for FREE! Yay!</div>
                </div>
                {/* Tooltip arrow */}
                <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-black/95" />
              </motion.div>
            )}
          </motion.div>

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

      {/* Left Side Asset Balances - Vertical Layout */}
      <div className="absolute left-4 top-1/2 transform -translate-y-1/2 z-20 space-y-3">
        {assets.map((asset, index) => {
          const IconComponent = asset.icon;
          return (
            <motion.div
              key={asset.name}
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`flex items-center space-x-3 bg-black/50 backdrop-blur-sm rounded-xl px-4 py-3 border border-white/20 shadow-lg min-w-max ${asset.name === 'Real Estate' ? 'cursor-pointer' : ''}`}
              onHoverStart={() => asset.name === 'Real Estate' && setShowPropertyProfile(true)}
              onHoverEnd={() => asset.name === 'Real Estate' && setShowPropertyProfile(false)}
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

      {/* Property Profile Card - Center Screen */}
      <AnimatePresence>
        {showPropertyProfile && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 50 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm"
          >
            <Card className="bg-black/95 backdrop-blur-xl border-white/30 text-white w-96 max-w-[90vw]">
              <CardHeader>
                <CardTitle className="text-lg text-white">Property Profile</CardTitle>
                <div className="text-xl font-bold text-green-400">Market Value: $1,350,000</div>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* House Image - Updated to use new property image */}
                <div className="w-full h-48 bg-gray-800 rounded-lg overflow-hidden">
                  <img 
                    src={propertyImage} 
                    alt="Property View" 
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Property Details */}
                <div className="space-y-3">
                  <div className="flex items-center space-x-2 text-sm">
                    <MapPin className="w-4 h-4 text-cyan-400" />
                    <span className="text-white/80">Melbourne, VIC 3000</span>
                  </div>

                  <div className="flex items-center space-x-4 text-sm">
                    <div className="flex items-center space-x-1">
                      <Bed className="w-4 h-4 text-blue-400" />
                      <span className="text-white/80">2 bed</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Bath className="w-4 h-4 text-blue-400" />
                      <span className="text-white/80">2 bath</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Car className="w-4 h-4 text-blue-400" />
                      <span className="text-white/80">1 car</span>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2 text-sm">
                    <CalendarIcon className="w-4 h-4 text-yellow-400" />
                    <span className="text-white/80">Built in 2019</span>
                  </div>

                  <div className="bg-white/10 rounded-lg p-3 space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-white/70">Purchased at:</span>
                      <span className="text-white font-bold">$1,000,000</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-white/70">Mortgage left:</span>
                      <span className="text-orange-400 font-bold">$750,000</span>
                    </div>
                    <div className="flex justify-between text-sm border-t border-white/20 pt-2">
                      <span className="text-white/70">Equity:</span>
                      <span className="text-green-400 font-bold">$600,000</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      {/* AI Investment Coach - Pirate Icon in Bottom Right */}
      <motion.div
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1, type: "spring", stiffness: 100 }}
        className="fixed bottom-6 right-6 z-30"
        onHoverStart={() => setShowAICoach(true)}
        onHoverEnd={() => setShowAICoach(false)}
      >
        {/* Pirate AI Coach Icon */}
        <motion.div
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          className="w-16 h-16 bg-gradient-to-br from-amber-600 to-orange-700 rounded-full flex items-center justify-center cursor-pointer shadow-2xl border-4 border-white/30 backdrop-blur-sm"
        >
          {/* Pirate Face Emoji */}
          <span className="text-3xl">🏴‍☠️</span>
          
          {/* Pulsing effect */}
          <motion.div
            animate={{
              scale: [1, 1.3, 1],
              opacity: [0.5, 0, 0.5]
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute inset-0 rounded-full bg-gradient-to-br from-amber-600 to-orange-700"
          />
          
          {/* Message indicator */}
          <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full flex items-center justify-center border-2 border-white">
            <MessageCircle className="w-2 h-2 text-white" />
          </div>
        </motion.div>

        {/* Chat Box */}
        {showAICoach && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.8 }}
            animate={{ opacity: 1, y: -10, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.8 }}
            className="absolute bottom-full right-0 mb-4"
          >
            <div className="bg-black/95 backdrop-blur-xl rounded-2xl p-4 border border-white/30 shadow-2xl max-w-xs">
              <div className="text-white text-sm drop-shadow-sm">
                Hi Alex, I'm your AI investment coach! You can ask me anything about investment for FREE! Yay!
              </div>
              {/* Chat bubble tail */}
              <div className="absolute top-full right-6 w-0 h-0 border-l-6 border-r-6 border-t-6 border-transparent border-t-black/95" />
            </div>
          </motion.div>
        )}
      </motion.div>

      {/* Learning Stops Positioned Along the Treasure Map Path - Half Size */}
      <div className="absolute inset-0 z-10">
        {learningStops.map((stop, index) => {
          const IconComponent = stop.icon;
          return (
            <motion.div
              key={`${stop.category}-${stop.title}`}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ 
                delay: index * 0.1,
                type: "spring",
                stiffness: 100,
                damping: 10
              }}
              style={{
                position: 'absolute',
                left: stop.position.x,
                top: stop.position.y,
                transform: 'translate(-50%, -50%)'
              }}
              className="cursor-pointer"
              onHoverStart={() => setHoveredStop(stop.title)}
              onHoverEnd={() => setHoveredStop(null)}
              onClick={() => {
                if (stop.title === 'Rental Market' && onNavigateToChallenge) {
                  onNavigateToChallenge('rental-market');
                }
              }}
            >
              {/* Stop Marker - Half the original size (10x10 instead of 20x20) */}
              <motion.div
                whileHover={{ scale: 1.4 }}
                whileTap={{ scale: 0.9 }}
                className={`
                  relative w-10 h-10 rounded-full flex items-center justify-center
                  ${stop.status === 'available' 
                    ? `bg-gradient-to-br ${stop.color} shadow-xl border-2 border-white/60` 
                    : 'bg-gray-700/90 shadow-lg border-2 border-gray-500/60'
                  }
                  backdrop-blur-sm transition-all duration-300
                `}
              >
                {/* Icon instead of emoji */}
                <IconComponent className={`w-5 h-5 ${stop.status === 'available' ? 'text-white' : 'text-gray-300'} drop-shadow-sm`} />
                
                {/* Pulsing effect for available stops */}
                {stop.status === 'available' && (
                  <motion.div
                    animate={{
                      scale: [1, 1.6, 1],
                      opacity: [0.5, 0, 0.5]
                    }}
                    transition={{
                      duration: 2.5,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                    className={`absolute inset-0 rounded-full bg-gradient-to-br ${stop.color}`}
                  />
                )}

                {/* Stop number indicator - smaller */}
                <div className="absolute -top-1 -left-1 w-4 h-4 bg-black/80 rounded-full flex items-center justify-center border border-white shadow-sm">
                  <span className="text-white text-xs font-bold">{index + 1}</span>
                </div>
              </motion.div>

              {/* Simple Hover Tooltip - Name Only */}
              {hoveredStop === stop.title && (
                <motion.div
                  initial={{ opacity: 0, y: 5, scale: 0.8 }}
                  animate={{ opacity: 1, y: -10, scale: 1 }}
                  className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-full"
                >
                  <div className="bg-black/95 backdrop-blur-xl rounded-lg px-3 py-2 border border-white/30 shadow-xl whitespace-nowrap">
                    <div className="text-white font-medium text-sm drop-shadow-sm">{stop.title}</div>
                  </div>
                  {/* Tooltip arrow */}
                  <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-black/95" />
                </motion.div>
              )}
            </motion.div>
          );
        })}

        {/* Connecting path visualization - Updated to follow new repositioned stops */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 100 100" preserveAspectRatio="none">
          <motion.path
            d="M 18 28 Q 15 42 20 58 Q 28 72 32 68 Q 38 58 45 48 Q 52 38 56 25 Q 62 35 68 45 Q 74 55 78 65 Q 82 70 82 70"
            stroke="rgba(255, 255, 255, 0.2)"
            strokeWidth="0.15"
            fill="none"
            strokeDasharray="0.8,0.4"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 4, ease: "easeInOut" }}
          />
        </svg>
      </div>
    </div>
  );
}