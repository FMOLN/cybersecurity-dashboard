import { useState } from "react"

const platforms = [
  {
    id: "telegram",
    name: "Telegram",
    icon: "✈️",
    border: "border-cyan-800",
    badge: "bg-cyan-900 text-cyan-300",
    bar: "bg-cyan-500",
    tabActive: "bg-cyan-500 text-black",
    tabInactive: "bg-gray-800 text-cyan-400 hover:text-cyan-300",
    items: [
      { id: 1, label: "Enable Two-Factor Authentication (2FA)", link: "https://telegram.org/blog/sessions-and-2-step-verification", linkLabel: "How to enable →" },
      { id: 2, label: "Set a strong account passcode", link: "https://telegram.org/faq#q-how-do-i-set-up-2-step-verification", linkLabel: "Guide →" },
      { id: 3, label: "Review and terminate unknown active sessions", link: "https://telegram.org/blog/sessions-and-2-step-verification", linkLabel: "Check sessions →" },
      { id: 4, label: "Disable link previews in Secret Chats", link: "https://telegram.org/faq#secret-chats", linkLabel: "Learn more →" },
      { id: 5, label: "Enable auto-delete for sensitive chats", link: "https://telegram.org/blog/auto-delete-forwarding", linkLabel: "Set up →" },
      { id: 6, label: "Lock app with device passcode or biometrics", link: "https://telegram.org/faq", linkLabel: "How to →" },
      { id: 7, label: "Control who can see your phone number", link: "https://telegram.org/blog/privacy-discussions-web-bots", linkLabel: "Privacy settings →" },
    ]
  },
  {
    id: "instagram",
    name: "Instagram",
    icon: "📸",
    border: "border-pink-800",
    badge: "bg-pink-900 text-pink-300",
    bar: "bg-pink-500",
    tabActive: "bg-pink-500 text-black",
    tabInactive: "bg-gray-800 text-pink-400 hover:text-pink-300",
    items: [
      { id: 1, label: "Enable Two-Factor Authentication (2FA)", link: "https://help.instagram.com/566810106808145", linkLabel: "Enable now →" },
      { id: 2, label: "Review apps with access to your account", link: "https://help.instagram.com/1144624522593085", linkLabel: "Check apps →" },
      { id: 3, label: "Check your login activity for unknown devices", link: "https://help.instagram.com/2761108904184008", linkLabel: "View activity →" },
      { id: 4, label: "Set up login alerts for new devices", link: "https://help.instagram.com/566810106808145", linkLabel: "Set up →" },
      { id: 5, label: "Make your account private", link: "https://help.instagram.com/448523408565555", linkLabel: "Privacy guide →" },
      { id: 6, label: "Remove old or suspicious connected apps", link: "https://help.instagram.com/1144624522593085", linkLabel: "Manage apps →" },
      { id: 7, label: "Use a strong unique password", link: "https://help.instagram.com/", linkLabel: "Password tips →" },
    ]
  },
  {
    id: "tiktok",
    name: "TikTok",
    icon: "🎵",
    border: "border-red-800",
    badge: "bg-red-900 text-red-300",
    bar: "bg-red-500",
    tabActive: "bg-red-500 text-black",
    tabInactive: "bg-gray-800 text-red-400 hover:text-red-300",
    items: [
      { id: 1, label: "Enable Two-Factor Authentication (2FA)", link: "https://support.tiktok.com/en/account-and-privacy/account-security/setting-up-2-step-verification", linkLabel: "Enable now →" },
      { id: 2, label: "Review devices logged into your account", link: "https://support.tiktok.com/en/account-and-privacy/account-security/managing-your-devices", linkLabel: "Check devices →" },
      { id: 3, label: "Set your account to private", link: "https://support.tiktok.com/en/account-and-privacy/account-privacy-settings/privacy-controls", linkLabel: "Go private →" },
      { id: 4, label: "Review who can send you direct messages", link: "https://support.tiktok.com/en/account-and-privacy/account-privacy-settings/privacy-controls", linkLabel: "DM settings →" },
      { id: 5, label: "Turn off personalised ads and data sharing", link: "https://support.tiktok.com/en/account-and-privacy/personalized-ads-and-data/personalization-and-data", linkLabel: "Ad settings →" },
      { id: 6, label: "Disable sync of contacts and Facebook friends", link: "https://support.tiktok.com/en/account-and-privacy/account-privacy-settings/privacy-controls", linkLabel: "Sync settings →" },
      { id: 7, label: "Review third party app permissions", link: "https://support.tiktok.com/en/account-and-privacy/account-security/connected-apps", linkLabel: "Check permissions →" },
    ]
  },
  {
    id: "twitter",
    name: "X (Twitter)",
    icon: "𝕏",
    border: "border-slate-600",
    badge: "bg-slate-800 text-slate-300",
    bar: "bg-slate-400",
    tabActive: "bg-slate-400 text-black",
    tabInactive: "bg-gray-800 text-slate-400 hover:text-slate-300",
    items: [
      { id: 1, label: "Enable Two-Factor Authentication (2FA)", link: "https://help.twitter.com/en/managing-your-account/two-factor-authentication", linkLabel: "Enable now →" },
      { id: 2, label: "Review apps connected to your account", link: "https://help.twitter.com/en/managing-your-account/connect-or-revoke-access-to-third-party-apps", linkLabel: "Check apps →" },
      { id: 3, label: "Check active sessions and devices", link: "https://help.twitter.com/en/managing-your-account/connect-or-revoke-access-to-third-party-apps", linkLabel: "View sessions →" },
      { id: 4, label: "Protect your posts (make account private)", link: "https://help.twitter.com/en/safety-and-security/public-and-protected-tweets", linkLabel: "Protect posts →" },
      { id: 5, label: "Disable precise location sharing", link: "https://help.twitter.com/en/safety-and-security/twitter-location-services-for-mobile", linkLabel: "Location settings →" },
      { id: 6, label: "Turn off data sharing with X partners", link: "https://help.twitter.com/en/safety-and-security/data-through-partnerships", linkLabel: "Data settings →" },
      { id: 7, label: "Use a strong unique password", link: "https://help.twitter.com/en/managing-your-account/how-to-reset-your-password", linkLabel: "Password guide →" },
    ]
  }
]

function PlatformChecklist({ platform }) {
  const [checked, setChecked] = useState([])

  const toggle = (id) => {
    setChecked(prev =>
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    )
  }

  const score = checked.length
  const total = platform.items.length
  const percent = Math.round((score / total) * 100)

  return (
    <div className={`bg-gray-900 border ${platform.border} rounded-2xl p-6`}>
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <span className={`text-xs font-semibold px-3 py-1 rounded-full ${platform.badge}`}>
            {score}/{total} Secured
          </span>
          {percent === 100 && (
            <span className="text-xs font-semibold px-3 py-1 rounded-full bg-green-900 text-green-300 animate-pulse">
              🎉 Fully Secured!
            </span>
          )}
        </div>
        <span className="text-gray-400 text-sm">{percent}%</span>
      </div>

      <div className="w-full bg-gray-800 rounded-full h-2 mb-6">
        <div
          className={`h-2 rounded-full transition-all duration-500 ${platform.bar}`}
          style={{ width: `${percent}%` }}
        />
      </div>

      <div className="space-y-3">
        {platform.items.map(item => (
          <div
            key={item.id}
            onClick={() => toggle(item.id)}
            className={`flex items-start gap-3 p-3 rounded-xl cursor-pointer transition-all duration-200 bg-gray-800 hover:bg-gray-700 ${
              checked.includes(item.id) ? "opacity-60" : ""
            }`}
          >
            <div className={`w-5 h-5 mt-0.5 rounded flex-shrink-0 border-2 flex items-center justify-center transition-all duration-200 ${
              checked.includes(item.id)
                ? `${platform.bar} border-transparent`
                : "border-gray-600"
            }`}>
              {checked.includes(item.id) && (
                <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                </svg>
              )}
            </div>
            <div className="flex-1">
              <p className={`text-sm ${checked.includes(item.id) ? "line-through text-gray-500" : "text-gray-200"}`}>
                {item.label}
              </p>
              <a
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                onClick={e => e.stopPropagation()}
                className="text-xs text-gray-500 hover:text-cyan-400 transition-colors duration-200 mt-0.5 inline-block"
              >
                {item.linkLabel}
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function Checklists() {
  const [activeTab, setActiveTab] = useState("telegram")
  const [isOpen, setIsOpen] = useState(false)

  const active = platforms.find(p => p.id === activeTab)

  return (
    <div className="max-w-5xl mx-auto px-6 mt-10 mb-16">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full bg-gray-900 border border-gray-700 hover:border-gray-500 rounded-2xl p-5 flex items-center justify-between transition-all duration-300"
      >
        <div className="flex items-center gap-3">
          <span className="text-2xl">📋</span>
          <div className="text-left">
            <p className="text-white font-bold text-lg">Security Hardening Guides</p>
            <p className="text-gray-400 text-sm">Interactive checklists to lock down your social accounts</p>
          </div>
        </div>
        <span className={`text-gray-400 text-xl transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}>
          ▼
        </span>
      </button>

      {isOpen && (
        <div className="mt-4">
          <div className="flex gap-2 mb-6 flex-wrap">
            {platforms.map(platform => (
              <button
                key={platform.id}
                onClick={() => setActiveTab(platform.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl font-semibold text-sm transition-all duration-200 ${
                  activeTab === platform.id ? platform.tabActive : platform.tabInactive
                }`}
              >
                <span>{platform.icon}</span>
                {platform.name}
              </button>
            ))}
          </div>
          {active && <PlatformChecklist key={activeTab} platform={active} />}
        </div>
      )}
    </div>
  )
}