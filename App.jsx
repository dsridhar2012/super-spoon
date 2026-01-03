import { useEffect, useState } from 'react'
import Header from './components/Header'
import NavBar from './components/NavBar'
import PortfolioInput from './components/PortfolioInput'
import StockCard from './components/StockCard'
import MarketSidebar from './components/MarketSidebar'
import NewsSection from './components/NewsSection'
import Footer from './components/Footer'
import DarkModeToggle from './components/DarkModeToggle'
import { useSelector, useDispatch } from 'react-redux'
import { fetchMockStockData } from './hooks/useStockData'
import { addPortfolioStock } from './store/portfolioSlice'
import { encryptData, decryptData } from './utils/crypto'
import { getPerformanceColor } from './utils/colors'

function App() {
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const portfolio = useSelector(state => state.portfolio.stocks)
  const dispatch = useDispatch()

  useEffect(() => {
    // Load encrypted portfolio from localStorage
    const saved = localStorage.getItem('encryptedPortfolio')
    if (saved) {
      try {
        const decrypted = decryptData(saved)
        decrypted.forEach(stock => dispatch(addPortfolioStock(stock)))
      } catch (e) {
        console.error('Failed to decrypt portfolio:', e)
      }
    }

    // Fetch mock market data
    fetchMockStockData().finally(() => setLoading(false))
  }, [dispatch])

  useEffect(() => {
    // Auto-save portfolio (encrypted)
    if (portfolio.length > 0) {
      const encrypted = encryptData(portfolio)
      localStorage.setItem('encryptedPortfolio', encrypted)
    }
  }, [portfolio])

  const filteredPortfolio = portfolio.filter(stock =>
    stock.name.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const sortedPortfolio = [...filteredPortfolio].sort((a, b) => b.performance - a.performance)

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-indigo-500"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 transition-all duration-300">
      <Header />
      <DarkModeToggle />

      <div className="container mx-auto px-4 py-8 max-w-7xl">
        <NavBar />

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Main Portfolio Section */}
          <div className="lg:col-span-3 space-y-8">
            <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl rounded-2xl p-8 shadow-xl border border-white/50 dark:border-gray-700/50">
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <h2 className="text-3xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent flex-1">
                  My Portfolio
                </h2>
                <input
                  type="text"
                  placeholder="Search stocks..."
                  className="flex-1 px-4 py-2 rounded-xl border-2 border-gray-200 dark:border-gray-600 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 dark:focus:ring-indigo-800 bg-white/50 dark:bg-gray-900/50 backdrop-blur-sm transition-all duration-200"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>

              <PortfolioInput />

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
                {sortedPortfolio.map((stock, index) => (
                  <StockCard
                    key={stock.id}
                    stock={stock}
                    rank={index + 1}
                    totalStocks={sortedPortfolio.length}
                  />
                ))}
              </div>
            </div>

            <NewsSection />
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <MarketSidebar />
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}

export default App
