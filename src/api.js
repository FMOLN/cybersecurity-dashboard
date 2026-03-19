const GOOGLE_API_KEY = import.meta.env.VITE_GOOGLE_API_KEY

// 🔗 Scan a URL with Google Safe Browsing
export async function scanURL(url) {
  const response = await fetch(
    `https://safebrowsing.googleapis.com/v4/threatMatches:find?key=${GOOGLE_API_KEY}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        client: { clientId: "cybershield", clientVersion: "1.0" },
        threatInfo: {
          threatTypes: [
            "MALWARE",
            "SOCIAL_ENGINEERING",
            "UNWANTED_SOFTWARE",
            "POTENTIALLY_HARMFUL_APPLICATION"
          ],
          platformTypes: ["ANY_PLATFORM"],
          threatEntryTypes: ["URL"],
          threatEntries: [{ url }]
        }
      })
    }
  )
  const data = await response.json()
  return {
    isSafe: !data.matches || data.matches.length === 0,
    threats: data.matches || []
  }
}

// 📧 Check an email with XposedOrNot (free, no key needed, CORS friendly)
export async function checkEmail(email) {
  const response = await fetch(
    `https://api.xposedornot.com/v1/check-email/${encodeURIComponent(email)}`
  )

  // 404 means no breaches found — that's good!
  if (response.status === 404) {
    return { found: 0, sources: [] }
  }

  if (!response.ok) {
    throw new Error(`API error: ${response.status}`)
  }

  const data = await response.json()
  console.log("XposedOrNot raw response:", data)
  
  return {
    found: data.breaches_details?.length || 0,
    sources: data.breaches_details || []
  }
}