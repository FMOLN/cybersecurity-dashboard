import { useState } from "react"
import { scanURL, checkEmail } from "./api"
import Checklists from "./Checklists"
import TypeWriter from "./TypeWriter"
import ParticleBackground from "./ParticleBackground"

function detectType(input) {
  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input)) return "email"
  if (/^(https?:\/\/)/.test(input)) return "url"
  if (/^@?[a-zA-Z0-9_]{2,}$/.test(input)) return "username"
  return "unknown"
}

function IdentityGuard({ email }) {
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const runCheck = async () => {
    setLoading(true)
    setError(null)
    try {
      const data = await checkEmail(email)
      setResult(data)
    } catch (err) {
      setError("Failed to check email. Please try again.")
    }
    setLoading(false)
  }

  return (
    <div className="w-full max-w-2xl mx-auto mt-10">
      <div className="bg-gray-900 border border-cyan-800 rounded-2xl p-8">
        <div className="flex items-center gap-3 mb-6">
          <span className="text-3xl">🛡️</span>
          <div>
            <h2 className="text-white font-bold text-xl">Identity Guard</h2>
            <p className="text-gray-400 text-sm">Checking breach history for <span className="text-cyan-400">{email}</span></p>
          </div>
        </div>
        {!result && !loading && (
          <button onClick={runCheck} className="w-full bg-cyan-500 hover:bg-cyan-400 text-black font-semibold py-3 rounded-xl transition-all duration-200">
            🔍 Check for Breaches
          </button>
        )}
        {loading && (
          <div className="flex flex-col items-center justify-center py-8 gap-4">
            <div className="w-10 h-10 border-4 border-cyan-500 border-t-transparent rounded-full animate-spin"></div>
            <p className="text-cyan-400 animate-pulse">Scanning breach databases...</p>
          </div>
        )}
        {error && (
          <div className="bg-red-900 border border-red-700 rounded-xl p-4 text-red-300 text-sm">⚠️ {error}</div>
        )}
        {result && (
          <div className="space-y-4">
            <div className={`rounded-xl p-4 flex items-center gap-3 ${result.found > 0 ? "bg-red-900 border border-red-700" : "bg-green-900 border border-green-700"}`}>
              <span className="text-2xl">{result.found > 0 ? "🚨" : "✅"}</span>
              <div>
                <p className={`font-bold ${result.found > 0 ? "text-red-300" : "text-green-300"}`}>
                  {result.found > 0 ? `Found in ${result.found} breach${result.found > 1 ? "es" : ""}!` : "No breaches found!"}
                </p>
                <p className="text-gray-400 text-sm">
                  {result.found > 0 ? "We recommend changing your password immediately." : "This email looks clean across our database."}
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-800 rounded-xl p-4 text-center">
                <p className={`text-3xl font-bold ${result.found > 0 ? "text-red-400" : "text-green-400"}`}>{result.found}</p>
                <p className="text-gray-400 text-xs mt-1">Breaches Found</p>
              </div>
              <div className="bg-gray-800 rounded-xl p-4 text-center">
                <p className={`text-3xl font-bold ${result.found > 0 ? "text-orange-400" : "text-green-400"}`}>
                  {result.found > 0 ? "HIGH" : "LOW"}
                </p>
                <p className="text-gray-400 text-xs mt-1">Risk Level</p>
              </div>
            </div>
            {result.sources && result.sources.length > 0 && (
              <div className="bg-gray-800 rounded-xl p-4">
                <p className="text-white font-semibold mb-3">Breach Sources:</p>
                <div className="space-y-2">
                  {result.sources.map((source, i) => (
                    <div key={i} className="flex items-center gap-2 text-sm">
                      <span className="text-red-400">•</span>
                      <span className="text-gray-300">{source.name || source}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

function LinkShield({ url }) {
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const runScan = async () => {
    setLoading(true)
    setError(null)
    try {
      const data = await scanURL(url)
      setResult(data)
    } catch (err) {
      setError("Failed to scan URL. Please try again.")
    }
    setLoading(false)
  }

  return (
    <div className="w-full max-w-2xl mx-auto mt-10">
      <div className="bg-gray-900 border border-purple-800 rounded-2xl p-8">
        <div className="flex items-center gap-3 mb-6">
          <span className="text-3xl">🔗</span>
          <div>
            <h2 className="text-white font-bold text-xl">Link Shield</h2>
            <p className="text-gray-400 text-sm break-all">Scanning <span className="text-purple-400">{url}</span></p>
          </div>
        </div>
        {!result && !loading && (
          <button onClick={runScan} className="w-full bg-purple-500 hover:bg-purple-400 text-black font-semibold py-3 rounded-xl transition-all duration-200">
            🔍 Scan This Link
          </button>
        )}
        {loading && (
          <div className="flex flex-col items-center justify-center py-8 gap-4">
            <div className="w-10 h-10 border-4 border-purple-500 border-t-transparent rounded-full animate-spin"></div>
            <p className="text-purple-400 animate-pulse">Scanning for threats...</p>
          </div>
        )}
        {error && (
          <div className="bg-red-900 border border-red-700 rounded-xl p-4 text-red-300 text-sm">⚠️ {error}</div>
        )}
        {result && (
          <div className="space-y-4">
            <div className={`rounded-xl p-4 flex items-center gap-3 ${!result.isSafe ? "bg-red-900 border border-red-700" : "bg-green-900 border border-green-700"}`}>
              <span className="text-2xl">{!result.isSafe ? "🚨" : "✅"}</span>
              <div>
                <p className={`font-bold ${!result.isSafe ? "text-red-300" : "text-green-300"}`}>
                  {!result.isSafe ? "Threat Detected!" : "Link Looks Safe!"}
                </p>
                <p className="text-gray-400 text-sm">
                  {!result.isSafe ? "Do not visit this URL. It has been flagged by Google." : "No threats found by Google Safe Browsing."}
                </p>
              </div>
            </div>
            {result.threats && result.threats.length > 0 && (
              <div className="bg-gray-800 rounded-xl p-4">
                <p className="text-white font-semibold mb-3">Threat Details:</p>
                <div className="space-y-2">
                  {result.threats.map((threat, i) => (
                    <div key={i} className="flex items-center gap-2 text-sm">
                      <span className="text-red-400">•</span>
                      <span className="text-gray-300">{threat.threatType}</span>
                      <span className="text-gray-500">on</span>
                      <span className="text-gray-300">{threat.platformType}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-800 rounded-xl p-4 text-center">
                <p className={`text-3xl font-bold ${!result.isSafe ? "text-red-400" : "text-green-400"}`}>
                  {result.threats.length}
                </p>
                <p className="text-gray-400 text-xs mt-1">Threats Found</p>
              </div>
              <div className="bg-gray-800 rounded-xl p-4 text-center">
                <p className={`text-3xl font-bold ${!result.isSafe ? "text-red-400" : "text-green-400"}`}>
                  {!result.isSafe ? "UNSAFE" : "SAFE"}
                </p>
                <p className="text-gray-400 text-xs mt-1">Verdict</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

function App() {
  const [query, setQuery] = useState("")
  const [scanned, setScanned] = useState(null)
  const [inputType, setInputType] = useState(null)

  const handleScan = () => {
    if (!query.trim()) return
    const type = detectType(query.trim())
    setInputType(type)
    setScanned(query.trim())
  }

  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleScan()
  }

  const handleReset = () => {
    setQuery("")
    setScanned(null)
    setInputType(null)
  }

  const scrollToChecklists = () => {
    document.getElementById("checklists-section")?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <div className="min-h-screen bg-gray-950 text-white relative">
  <ParticleBackground />
  <div className="relative" style={{ zIndex: 1 }}></div>

      {/* Navbar */}
      <nav className="border-b border-gray-800 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3 cursor-pointer" onClick={handleReset}>
          <div className="w-8 h-8 bg-cyan-500 rounded-lg flex items-center justify-center text-black font-bold text-sm">CS</div>
          <span className="text-lg font-bold text-white">CyberShield</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
          <span className="text-green-400 text-sm">All Systems Online</span>
        </div>
      </nav>

      {/* Hero */}
      <div className="flex flex-col items-center justify-center px-6 pt-20 pb-10">
        <div className="mb-2 text-cyan-500 text-sm font-semibold tracking-widest uppercase">
          Personal Security Center
        </div>
        <h1 className="text-4xl md:text-5xl font-bold text-white text-center mb-4">
         <TypeWriter text="What do you want to protect?" speed={60} />
        </h1>
        <p className="text-gray-400 text-center max-w-md mb-10">
          Enter an email or URL. We'll run a full security check in seconds.
        </p>

        {/* Search Bar */}
        <div className="w-full max-w-2xl flex items-center gap-3 bg-gray-900 border border-gray-700 rounded-2xl px-5 py-4 focus-within:border-cyan-500 transition-all duration-300">
          <span className="text-gray-400 text-xl">🔍</span>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="e.g. user@email.com or https://suspicious-link.com"
            className="flex-1 bg-transparent text-white placeholder-gray-500 outline-none text-base"
          />
          <button onClick={handleScan} className="bg-cyan-500 hover:bg-cyan-400 text-black font-semibold px-5 py-2 rounded-xl transition-all duration-200">
            Scan
          </button>
        </div>

        {/* Type Hint */}
        {query.length > 0 && !scanned && (
          <div className="mt-4 flex items-center gap-2 text-sm">
            <span className="text-gray-500">Detected:</span>
            {detectType(query) === "email" && (
              <span className="bg-cyan-900 text-cyan-300 px-3 py-1 rounded-full font-medium">📧 Email Address → Identity Guard</span>
            )}
            {detectType(query) === "url" && (
              <span className="bg-purple-900 text-purple-300 px-3 py-1 rounded-full font-medium">🔗 URL Detected → Link Shield</span>
            )}
            {detectType(query) === "username" && (
              <span className="bg-yellow-900 text-yellow-300 px-3 py-1 rounded-full font-medium">⚠️ Username lookup not supported yet</span>
            )}
            {detectType(query) === "unknown" && (
              <span className="bg-red-900 text-red-300 px-3 py-1 rounded-full font-medium">⚠️ Unknown format — try an email or URL</span>
            )}
          </div>
        )}
      </div>

      {/* Results + Cards */}
      <div className="px-6 pb-16">
        {!scanned && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto mt-6">
            <div
              onClick={() => { setQuery("user@email.com"); window.scrollTo({ top: 0, behavior: "smooth" }) }}
              className="bg-gray-900 border border-gray-800 rounded-2xl p-6 hover:border-cyan-500 hover:shadow-lg hover:shadow-cyan-500/20 transition-all duration-300 cursor-pointer"
            >
              <div className="text-3xl mb-4">🛡️</div>
              <h3 className="text-white font-bold text-lg mb-2">Identity Guard</h3>
              <p className="text-gray-400 text-sm">Check if your email has been exposed in known data breaches.</p>
            </div>
            <div
              onClick={() => { setQuery("https://"); window.scrollTo({ top: 0, behavior: "smooth" }) }}
              className="bg-gray-900 border border-gray-800 rounded-2xl p-6 hover:border-purple-500 hover:shadow-lg hover:shadow-purple-500/20 transition-all duration-300 cursor-pointer"
            >
              <div className="text-3xl mb-4">🔗</div>
              <h3 className="text-white font-bold text-lg mb-2">Link Shield</h3>
              <p className="text-gray-400 text-sm">Scan suspicious URLs for phishing, malware, and hidden redirects.</p>
            </div>
            <div
              onClick={scrollToChecklists}
              className="bg-gray-900 border border-gray-800 rounded-2xl p-6 hover:border-green-500 hover:shadow-lg hover:shadow-green-500/20 transition-all duration-300 cursor-pointer"
            >
              <div className="text-3xl mb-4">📋</div>
              <h3 className="text-white font-bold text-lg mb-2">Hardening Guides</h3>
              <p className="text-gray-400 text-sm">Step-by-step checklists to lock down Telegram, Instagram, TikTok and X.</p>
            </div>
          </div>
        )}

        {scanned && inputType === "email" && <IdentityGuard email={scanned} />}
        {scanned && inputType === "url" && <LinkShield url={scanned} />}
        {scanned && inputType === "username" && (
          <div className="w-full max-w-2xl mx-auto mt-10 bg-gray-900 border border-gray-700 rounded-2xl p-8 text-center">
            <span className="text-4xl">🚧</span>
            <h2 className="text-white font-bold text-xl mt-4 mb-2">Username Lookup Coming Soon</h2>
            <p className="text-gray-400 text-sm">Currently CyberShield supports email breach checks and URL scanning. Username lookup is coming in the next update.</p>
            <p className="text-gray-500 text-xs mt-4">Try scanning an email or a URL instead 👆</p>
          </div>
        )}

        {scanned && (
          <div className="flex justify-center mt-8">
            <button onClick={handleReset} className="text-gray-500 hover:text-white text-sm underline transition-all duration-200">
              ← Run another scan
            </button>
          </div>
        )}
      </div>

      {/* Checklists */}
      <div id="checklists-section">
        <Checklists />
      </div>

      {/* Footer */}
      <div className="text-center pb-10 mt-6 space-y-2">
        <p className="text-gray-600 text-sm">🔒 No data is ever stored. Your privacy is the product.</p>
        <p className="text-gray-700 text-xs">
          Built & designed by <span className="text-cyan-500 font-semibold tracking-wide">FMOLN</span> · CyberShield 2026
        </p>
      </div>

    </div>
  )
}

export default App