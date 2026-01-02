export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12">
        <div className="text-center">
          <h1 className="text-5xl md:text-7xl font-light text-gray-900 mb-4 tracking-tight">
            DRIFT
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 mb-12 font-light">
            through the world
          </p>

          <div className="max-w-2xl mx-auto mb-12">
            <p className="text-lg text-gray-700 leading-relaxed">
              Notes from people who've been there. No performance, no followers, no noise.
              Just the small truths that make solo travel better.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-gray-900 text-white px-8 py-3 rounded-md text-base font-medium hover:bg-gray-800 transition-colors">
              Start exploring
            </button>
            <button className="border border-gray-300 text-gray-700 px-8 py-3 rounded-md text-base font-medium hover:bg-gray-100 transition-colors">
              Learn more
            </button>
          </div>
        </div>
      </div>

      {/* What's the move section */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-2xl font-light text-gray-900 mb-4">What's the move?</h2>
          <p className="text-gray-600">Live tips from travelers right now</p>
        </div>

        {/* Sample tips */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-lg border border-gray-200 hover:shadow-sm transition-shadow">
            <div className="flex items-start justify-between mb-3">
              <div>
                <h3 className="font-medium text-gray-900">Coconut Ice Cream Stall</h3>
                <p className="text-sm text-gray-500">Ubud, Bali</p>
              </div>
              <span className="text-xs text-gray-400">2h ago</span>
            </div>
            <p className="text-gray-700 text-sm mb-3">
              Get the coconut ice cream for 45k IDR. Best around 4-6pm when it's fresh.
            </p>
            <div className="flex items-center text-xs text-gray-500">
              <span>Posted by someone who spent 3 months in Bali</span>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg border border-gray-200 hover:shadow-sm transition-shadow">
            <div className="flex items-start justify-between mb-3">
              <div>
                <h3 className="font-medium text-gray-900">All-You-Can-Eat Buffet</h3>
                <p className="text-sm text-gray-500">Vila Madalena, São Paulo</p>
              </div>
              <span className="text-xs text-gray-400">1d ago</span>
            </div>
            <p className="text-gray-700 text-sm mb-3">
              $6 USD buffet with amazing Brazilian food. Go hungry, it's worth it.
            </p>
            <div className="flex items-center text-xs text-gray-500">
              <span>Posted by someone who lived in South America</span>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg border border-gray-200 hover:shadow-sm transition-shadow">
            <div className="flex items-start justify-between mb-3">
              <div>
                <h3 className="font-medium text-gray-900">Quiet Café</h3>
                <p className="text-sm text-gray-500">Lisbon, Portugal</p>
              </div>
              <span className="text-xs text-gray-400">3d ago</span>
            </div>
            <p className="text-gray-700 text-sm mb-3">
              Perfect for remote work. Strong wifi, good coffee, not touristy.
            </p>
            <div className="flex items-center text-xs text-gray-500">
              <span>Confirmed by 3 people</span>
            </div>
          </div>
        </div>
      </div>

      {/* How it works */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-2xl font-light text-gray-900 mb-4">How DRIFT works</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
              </svg>
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">Leave a tip</h3>
            <p className="text-gray-600 text-sm">
              Share a quick note about a place. No photos required, no performance needed.
            </p>
          </div>

          <div className="text-center">
            <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">Tips age gracefully</h3>
            <p className="text-gray-600 text-sm">
              See when tips were posted. Others can update them when things change.
            </p>
          </div>

          <div className="text-center">
            <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">Find what's real</h3>
            <p className="text-gray-600 text-sm">
              Discover places through the eyes of people who travel like you do.
            </p>
          </div>
        </div>
      </div>

      {/* Footer CTA */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <h2 className="text-2xl font-light text-gray-900 mb-4">
          For people who drift through the world
        </h2>
        <p className="text-gray-600 mb-8">
          No followers. No feeds. Just notes from the road.
        </p>
        <button className="bg-gray-900 text-white px-8 py-3 rounded-md text-base font-medium hover:bg-gray-800 transition-colors">
          Start exploring
        </button>
      </div>
    </main>
  );
}