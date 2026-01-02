export default function GuidePage() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 to-stone-100">
            {/* Hero Section */}
            <div className="relative overflow-hidden bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900">
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute inset-0" style={{
                        backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.15) 1px, transparent 0)',
                        backgroundSize: '20px 20px'
                    }}></div>
                </div>
                <div className="relative max-w-4xl mx-auto px-6 py-20 text-center">
                    <h1 className="text-5xl font-bold text-white mb-4 tracking-tight">
                        Understanding <span className="text-emerald-400">DRIFT</span>
                    </h1>
                    <p className="text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed">
                        A personal discovery graph, shared selectively
                    </p>
                    <div className="mt-8 inline-flex items-center px-4 py-2 bg-emerald-500/10 border border-emerald-500/20 rounded-full text-emerald-300 text-sm">
                        <span className="w-2 h-2 bg-emerald-400 rounded-full mr-2 animate-pulse"></span>
                        Group chat energy, not social network noise
                    </div>
                </div>
            </div>

            <div className="max-w-6xl mx-auto px-6 py-16">
                {/* Core Philosophy Cards */}
                <div className="grid lg:grid-cols-2 gap-8 mb-16">
                    <div className="group relative">
                        <div className="absolute inset-0 bg-gradient-to-r from-red-500/10 to-orange-500/10 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-300"></div>
                        <div className="relative bg-white/80 backdrop-blur-sm border border-red-100 rounded-2xl p-8 hover:shadow-xl transition-all duration-300">
                            <div className="flex items-center mb-6">
                                <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center mr-4">
                                    <span className="text-red-600 text-xl">✕</span>
                                </div>
                                <h2 className="text-2xl font-bold text-slate-900">What DRIFT isn't</h2>
                            </div>
                            <div className="space-y-3">
                                {['A review app', 'A social feed', 'A creator platform', 'A place-ranking engine', 'A hype amplifier'].map((item, i) => (
                                    <div key={i} className="flex items-center text-slate-700 hover:text-red-600 transition-colors">
                                        <span className="w-1.5 h-1.5 bg-red-400 rounded-full mr-3"></span>
                                        {item}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="group relative">
                        <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/10 to-teal-500/10 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-300"></div>
                        <div className="relative bg-white/80 backdrop-blur-sm border border-emerald-100 rounded-2xl p-8 hover:shadow-xl transition-all duration-300">
                            <div className="flex items-center mb-6">
                                <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center mr-4">
                                    <span className="text-emerald-600 text-xl">✓</span>
                                </div>
                                <h2 className="text-2xl font-bold text-slate-900">What DRIFT is</h2>
                            </div>
                            <div className="bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-200 rounded-xl p-6">
                                <p className="text-lg font-semibold text-emerald-800 leading-relaxed">
                                    A personal discovery graph, shared selectively
                                </p>
                                <p className="text-sm text-emerald-700 mt-2 opacity-80">
                                    Like your private notes, but shareable with people who get it
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Group Chat Philosophy */}
                <div className="mb-16">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-bold text-slate-900 mb-4">Group Chat, Not Social Network</h2>
                        <p className="text-slate-600 max-w-2xl mx-auto">The way you naturally share with friends vs. how you perform online</p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-8">
                        <div className="bg-white/60 backdrop-blur-sm border border-slate-200 rounded-2xl p-8">
                            <h3 className="text-lg font-semibold text-slate-800 mb-6 flex items-center">
                                <span className="w-8 h-8 bg-slate-100 rounded-lg flex items-center justify-center mr-3 text-slate-600">💬</span>
                                In group chats, people don't:
                            </h3>
                            <div className="space-y-3">
                                {['perform or show off', 'optimize for engagement', 'write long essays', 'rate everything'].map((item, i) => (
                                    <div key={i} className="flex items-center text-slate-600">
                                        <span className="w-1.5 h-1.5 bg-slate-400 rounded-full mr-3"></span>
                                        {item}
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="bg-gradient-to-br from-emerald-50 to-teal-50 border border-emerald-200 rounded-2xl p-8">
                            <h3 className="text-lg font-semibold text-emerald-800 mb-6 flex items-center">
                                <span className="w-8 h-8 bg-emerald-100 rounded-lg flex items-center justify-center mr-3 text-emerald-600">✨</span>
                                They naturally:
                            </h3>
                            <div className="space-y-3">
                                {['drop quick context', 'trust each other', 'share what worked', 'keep it casual'].map((item, i) => (
                                    <div key={i} className="flex items-center text-emerald-700 font-medium">
                                        <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full mr-3"></span>
                                        {item}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Worldview Section */}
                <div className="mb-16">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-bold text-slate-900 mb-4">The DRIFT Worldview</h2>
                        <p className="text-slate-600">Why most discovery systems fail, and what we believe instead</p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                        <div className="bg-white/60 backdrop-blur-sm border border-blue-100 rounded-xl p-6">
                            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                                <span className="text-blue-600">💡</span>
                            </div>
                            <h3 className="font-semibold text-blue-700 mb-3">DRIFT assumes:</h3>
                            <ul className="text-sm space-y-2 text-slate-600">
                                <li>• Most value is quiet</li>
                                <li>• Good places don't need virality</li>
                                <li>• People share because they care</li>
                                <li>• Over-sharing destroys things</li>
                            </ul>
                        </div>

                        <div className="bg-gradient-to-br from-emerald-50 to-teal-50 border border-emerald-200 rounded-xl p-6">
                            <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center mb-4">
                                <span className="text-emerald-600">🎯</span>
                            </div>
                            <h3 className="font-semibold text-emerald-700 mb-3">So DRIFT focuses on:</h3>
                            <ul className="text-sm space-y-2 text-emerald-700 font-medium">
                                <li>• Preserving signal</li>
                                <li>• Reducing noise</li>
                                <li>• Respecting locality</li>
                                <li>• Encoding taste, not opinions</li>
                            </ul>
                        </div>
                    </div>
                </div>

                {/* Anti-Philosophy */}
                <div className="relative">
                    <div className="absolute inset-0 bg-gradient-to-r from-red-500/5 to-orange-500/5 rounded-2xl"></div>
                    <div className="relative bg-white/40 backdrop-blur-sm border border-red-200 rounded-2xl p-8">
                        <div className="flex items-center mb-6">
                            <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center mr-4">
                                <span className="text-red-600 text-xl font-bold">!</span>
                            </div>
                            <div>
                                <h2 className="text-2xl font-bold text-red-800">Anti-Philosophy</h2>
                                <p className="text-red-600 text-sm">What DRIFT explicitly rejects</p>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                            {[
                                'Star ratings ⭐⭐⭐⭐⭐',
                                '"Best of" lists',
                                'Influencer culture',
                                'Comments sections',
                                'Engagement farming',
                                '"Top 10 cafés in X" energy'
                            ].map((item, i) => (
                                <div key={i} className="flex items-center bg-red-50 border border-red-100 rounded-lg p-3 text-sm text-red-700">
                                    <span className="text-red-500 mr-2 font-bold">✕</span>
                                    {item}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div >
    );
}