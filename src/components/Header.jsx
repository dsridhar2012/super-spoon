import { Sparkles, TrendingUp } from 'lucide-react'

const Header = () => (
  <header className="bg-white/90 dark:bg-gray-900/90 backdrop-blur-xl sticky top-0 z-50 border-b border-white/50 dark:border-gray-700/50 shadow-sm">
    <div className="container mx-auto px-4 py-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="p-3 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl shadow-lg">
            <Sparkles className="h-8 w-8 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-black bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
              Super Spoon
            </h1>
            <p className="text-sm text-gray-600 dark:text-gray-400 font-medium">
              Portfolio Dashboard
            </p>
          </div>
        </div>
        <div className="hidden md:flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400">
          <TrendingUp className="h-5 w-5" />
          <span>+2.4% Today</span>
        </div>
      </div>
    </div>
  </header>
)

export default Header
