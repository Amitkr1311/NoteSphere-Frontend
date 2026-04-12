import { useNavigate } from "react-router-dom";

export default function Landing() {
  const navigate = useNavigate();

  return (
    <div className="bg-surface text-on-surface">
        {/* TopNavBar */}
        <nav className="fixed top-0 w-full z-50 glass-nav shadow-[0_20px_40px_rgba(16,26,119,0.06)]">
        <div className="max-w-7xl mx-auto flex justify-between items-center px-8 h-20">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate("/")}>
        <span className="text-2xl font-bold tracking-tight text-indigo-900 font-headline">The Cognitive Architect</span>
        </div>
        <div className="hidden md:flex items-center space-x-8 font-manrope text-sm font-medium">
        <a className="text-indigo-900 font-bold border-b-2 border-indigo-900 pb-1" href="#features">Features</a>
        <a className="text-slate-600 hover:text-indigo-900 transition-colors" href="#pricing">Pricing</a>
        <button className="text-slate-600 hover:text-indigo-900 transition-colors cursor-pointer" onClick={() => navigate("/signin")}>Login</button>
        <button onClick={() => navigate("/signup")} className="hero-gradient cursor-pointer text-white px-6 py-2.5 rounded-lg font-bold hover:opacity-90 active:scale-95 transition-all">Sign Up</button>
        </div>
        </div>
        </nav>
        {/* Hero Section */}
        <section className="relative pt-32 pb-20 overflow-hidden bg-surface">
        <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="relative z-10">
        <span className="inline-block px-4 py-1.5 mb-6 text-xs font-bold tracking-widest text-primary uppercase bg-secondary-container/20 rounded-full">Intelligent Knowledge Graph</span>
        <h1 className="text-5xl lg:text-7xl font-headline font-extrabold text-indigo-900 leading-[1.1] mb-6">
                            Your Entire Digital Life, Organized by Intelligence.
                        </h1>
        <p className="text-xl text-slate-600 leading-relaxed mb-10 max-w-lg">
                            Capture everything from YouTube, X, LinkedIn, and Medium. Query your knowledge with a powerful AI chat.
                        </p>
        <div className="flex flex-col sm:flex-row gap-4">
        <button onClick={() => navigate("/signup")} className="cursor-pointer hero-gradient text-white px-8 py-4 rounded-lg font-bold text-lg shadow-xl hover:opacity-90 active:scale-95 transition-all">
                                Start Building Your Brain
                            </button>
        <button className="cursor-pointer bg-surface-container-low text-indigo-900 px-8 py-4 rounded-lg font-bold text-lg hover:bg-surface-container-high transition-all">
                                Watch Demo
                            </button>
        </div>
        </div>
        <div className="relative">
        <div className="absolute -top-20 -right-20 w-96 h-96 bg-primary-fixed opacity-20 blur-[100px] rounded-full"></div>
        <div className="relative rounded-xl overflow-hidden shadow-2xl">
        <img alt="Abstract digital data flow" className="w-full h-auto object-cover" data-alt="Abstract 3D digital visualization of luminous data streams and neural nodes flowing through dark space with indigo and violet light" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDTNLWbeNs_UPW447yoAhkwhPpokivzroQ_buPODYhPK_kVgbJL4TR2TFXSIIFdx90tFK9kWGWC8hNhO-GEbI30emBJN-WUtBz8-eGcLKLkNmjJMmzgi_2oaGs97HCMTRKQVBOeHUo9it86uL35BC0D3n4-1VCLQMPyWyRCs1gY73buGUr5b7U8hl6PzakuCJNkWiO_admtGCcxnToZR0SMHSqDip48iv2wd7JlOH8rrs8Zttyt8FCi88yvn-7Ow5tuuELdzvE3VAw"/>
        <div className="absolute inset-0 bg-indigo-900/10 mix-blend-multiply"></div>
        </div>
        </div>
        </div>
        </section>
        {/* Features Section */}
        <section id="features" className="py-24 bg-surface-container-low">
        <div className="max-w-7xl mx-auto px-8">
        <div className="text-center mb-16">
        <h2 className="text-4xl font-headline font-bold text-indigo-900 mb-4">Core Architecture</h2>
        <p className="text-slate-500">Engineered for the modern intellectual.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Feature 1 */}
        <div className="bg-surface-container-lowest p-10 rounded-xl hover:shadow-[0_20px_40px_rgba(16,26,119,0.06)] transition-all group">
        <div className="w-14 h-14 bg-primary-fixed flex items-center justify-center rounded-lg mb-8 group-hover:scale-110 transition-transform">
        <span className="material-symbols-outlined text-primary text-3xl" data-icon="cloud_download">cloud_download</span>
        </div>
        <h3 className="text-2xl font-headline font-bold text-indigo-900 mb-4">Universal Capture</h3>
        <p className="text-slate-600 leading-relaxed">
                                Seamlessly pull insights from X threads, YouTube transcripts, and LinkedIn articles with a single click.
                            </p>
        </div>
        {/* Feature 2 */}
        <div className="bg-surface-container-lowest p-10 rounded-xl hover:shadow-[0_20px_40px_rgba(16,26,119,0.06)] transition-all group">
        <div className="w-14 h-14 bg-primary-fixed flex items-center justify-center rounded-lg mb-8 group-hover:scale-110 transition-transform">
        <span className="material-symbols-outlined text-primary text-3xl" data-icon="auto_awesome">auto_awesome</span>
        </div>
        <h3 className="text-2xl font-headline font-bold text-indigo-900 mb-4">Smart Aggregation</h3>
        <p className="text-slate-600 leading-relaxed">
                                Our neural engine automatically categorizes your captures into themes, tags, and projects without manual input.
                            </p>
        </div>
        {/* Feature 3 */}
        <div className="bg-surface-container-lowest p-10 rounded-xl hover:shadow-[0_20px_40px_rgba(16,26,119,0.06)] transition-all group">
        <div className="w-14 h-14 bg-primary-fixed flex items-center justify-center rounded-lg mb-8 group-hover:scale-110 transition-transform">
        <span className="material-symbols-outlined text-primary text-3xl" data-icon="search_insights">search_insights</span>
        </div>
        <h3 className="text-2xl font-headline font-bold text-indigo-900 mb-4">Contextual Retrieval</h3>
        <p className="text-slate-600 leading-relaxed">
                                Find what you need based on the semantic meaning, not just keywords. Your second brain understands context.
                            </p>
        </div>
        </div>
        </div>
        </section>
        {/* Showcase Section: Universal Feed */}
        <section className="py-24 bg-surface">
        <div className="max-w-7xl mx-auto px-8">
        <div className="mb-12">
        <h2 className="text-4xl font-headline font-bold text-indigo-900 mb-4">The Universal Feed</h2>
        <p className="text-slate-500">A beautiful, curated stream of your collective intelligence.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {/* Large Card */}
        <div className="md:col-span-2 md:row-span-2 bg-surface-container-lowest rounded-xl overflow-hidden group">
        <div className="h-64 relative">
        <img alt="Cybersecurity insights" className="w-full h-full object-cover" data-alt="High-tech glowing digital circuit board pattern with blue neon lights and sophisticated data visualization elements" src="https://lh3.googleusercontent.com/aida-public/AB6AXuClkksGlg2m1goCQWCu1dOa726pzd99061V7ynA2SA6HkOLSIEcj2rKx5GAIXAA3qxzNFMLB37WnimQl0qVtFrqBja6X7ZBuFSsjA1Yemp3BV4Y5go4Jvk8GKTxVErknAgcuXZlmLczL4PHchY9T1PJJQDojWYD11TNzHBQlrDAMlM8EulKH55WgYnHdcCiuJxrLuXKacqBdtRVWe348wToO15gOjVBSLYeRTcyJZvgOSTMrc08PChQkkHW-zLT1BpWm0x3cjEJACQ"/>
        <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-bold text-primary">YOUTUBE</div>
        </div>
        <div className="p-8">
        <h4 className="text-xl font-headline font-bold text-indigo-900 mb-3">The Future of AI Agents in 2024</h4>
        <p className="text-slate-500 text-sm mb-6">Transcribed summary of Andrej Karpathy's latest lecture on autonomous systems.</p>
        <div className="flex gap-2">
        <span className="px-3 py-1 bg-secondary-container/20 text-on-secondary-container text-xs rounded-full">#ArtificialIntelligence</span>
        <span className="px-3 py-1 bg-secondary-container/20 text-on-secondary-container text-xs rounded-full">#Robotics</span>
        </div>
        </div>
        </div>
        {/* Small Card 1 */}
        <div className="bg-surface-container-lowest p-6 rounded-xl group hover:bg-primary transition-colors">
        <div className="flex justify-between items-start mb-6">
        <span className="text-[10px] font-bold text-primary group-hover:text-white">X / TWITTER</span>
        <span className="material-symbols-outlined text-slate-400 group-hover:text-white" data-icon="open_in_new">open_in_new</span>
        </div>
        <p className="text-indigo-900 font-medium mb-4 group-hover:text-white">"Attention is truly all you need. But data is what you want." - Dr. Elizabeth Chen on LLM Scaling.</p>
        <div className="text-[10px] text-slate-400 group-hover:text-white/60">CAPTURED 2H AGO</div>
        </div>
        {/* Small Card 2 */}
        <div className="bg-surface-container-lowest p-6 rounded-xl group">
        <div className="flex justify-between items-start mb-4">
        <span className="text-[10px] font-bold text-primary">LINKEDIN</span>
        <span className="material-symbols-outlined text-slate-400" data-icon="bookmark">bookmark</span>
        </div>
        <h5 className="text-lg font-bold text-indigo-900 mb-2">Systems Thinking in Design</h5>
        <p className="text-slate-500 text-sm">3 key takeaways regarding organizational architecture and user workflows.</p>
        </div>
        {/* Card with Image */}
        <div className="md:col-span-2 bg-surface-container-lowest rounded-xl flex flex-col sm:flex-row overflow-hidden">
        <div className="w-full sm:w-1/3">
        <img alt="Reading focus" className="w-full h-full object-cover" data-alt="Quiet library setting with an open book on a wooden table, soft morning sunlight streaming through a window" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAKqaW0LP0fWunfBNuROgP7s_H2iR4p_xyyxZ5L5QCkLrewaPow6Oq52_26qzLk25Ahhmwo_rR2A17uHGgvu6R0ubQgGT2X5sa_cTOM5v2QNs-dkD_PWiYgl5zcZcP29TfouhFILhD1dNZ5kJfdYFIANvKQ96QwLjiqWCrlYZbKb1fAdEG5stLCkhe7RYe33psfT0zaGbQFlI3f0V18ZLLn0ehqwtJ8FkOuZf7WF3TBd2AtJ146-LHhOIMU3YWwM-yhWZILC-Ydzek"/>
        </div>
        <div className="w-full sm:w-2/3 p-6">
        <span className="text-[10px] font-bold text-primary mb-2 block uppercase tracking-wide">Medium Reading</span>
        <h4 className="text-lg font-bold text-indigo-900 mb-2">The Zen of Information Architecture</h4>
        <p className="text-slate-500 text-xs leading-relaxed">Exploring how minimalist design leads to better retention of complex topics.</p>
        </div>
        </div>
        </div>
        </div>
        </section>
        {/* AI Chat Section */}
        <section className="py-24 bg-surface-container-low overflow-hidden">
        <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="order-2 lg:order-1">
        <div className="bg-surface-container-lowest rounded-xl shadow-2xl border border-outline-variant/10 max-w-lg mx-auto overflow-hidden">
        {/* Chat Header */}
        <div className="bg-indigo-900 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
        <div className="w-2 h-2 bg-green-400 rounded-full"></div>
        <span className="text-white font-bold text-sm">Cognitive Assistant</span>
        </div>
        <span className="material-symbols-outlined text-white/60 text-sm" data-icon="settings">settings</span>
        </div>
        {/* Chat Body */}
        <div className="p-6 h-[400px] flex flex-col gap-6 overflow-y-auto">
        {/* User Message */}
        <div className="self-end bg-primary-fixed text-on-primary-fixed p-4 rounded-xl rounded-tr-none max-w-[80%] text-sm shadow-sm">
                                    What did I learn about AI agents last month?
                                </div>
        {/* Assistant Message */}
        <div className="self-start flex gap-3 max-w-[90%]">
        <div className="w-8 h-8 bg-indigo-900 rounded-full flex-shrink-0 flex items-center justify-center">
        <span className="material-symbols-outlined text-white text-xs" data-icon="psychology">psychology</span>
        </div>
        <div className="bg-surface-container-low p-4 rounded-xl rounded-tl-none text-sm text-on-surface shadow-sm">
                                        Based on your captures from the <strong>Karpathy lecture</strong> and three <strong>X threads</strong>, you learned:
                                        <ul className="mt-2 space-y-2 list-disc list-inside opacity-90">
        <li>Agents are moving from static tools to reasoning engines.</li>
        <li>Memory augmentation (RAG) is the current bottleneck.</li>
        <li>Human-in-the-loop remains critical for edge-case safety.</li>
        </ul>
        </div>
        </div>
        </div>
        {/* Chat Input */}
        <div className="p-4 bg-surface border-t border-outline-variant/10">
        <div className="bg-surface-container-high rounded-full px-5 py-3 flex items-center gap-3">
        <input className="bg-transparent border-none focus:ring-0 text-sm w-full outline-hidden" placeholder="Ask your brain anything..." type="text"/>
        <span className="material-symbols-outlined text-primary cursor-pointer" data-icon="send">send</span>
        </div>
        </div>
        </div>
        </div>
        <div className="order-1 lg:order-2">
        <h2 className="text-4xl lg:text-5xl font-headline font-bold text-indigo-900 mb-6">Dialogue with your Digital Soul.</h2>
        <p className="text-lg text-slate-600 leading-relaxed mb-8">
                            Stop searching and start asking. The Cognitive Architect treats your captured data as a unified knowledge base, allowing you to synthesize ideas through natural conversation.
                        </p>
        <ul className="space-y-4">
        <li className="flex items-center gap-3 text-indigo-900 font-medium">
        <span className="material-symbols-outlined text-primary" data-icon="check_circle" data-weight="fill">check_circle</span>
                                Semantic Memory Retrieval
                            </li>
        <li className="flex items-center gap-3 text-indigo-900 font-medium">
        <span className="material-symbols-outlined text-primary" data-icon="check_circle" data-weight="fill">check_circle</span>
                                Cross-Platform Synthesis
                            </li>
        <li className="flex items-center gap-3 text-indigo-900 font-medium">
        <span className="material-symbols-outlined text-primary" data-icon="check_circle" data-weight="fill">check_circle</span>
                                Instant Bibliography Generation
                            </li>
        </ul>
        </div>
        </div>
        </section>
        {/* Final CTA */}
        <section id="pricing" className="py-24 bg-indigo-900 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-white/5 blur-[120px] rounded-full translate-x-1/2 -translate-y-1/2"></div>
        <div className="max-w-7xl mx-auto px-8 text-center relative z-10">
        <h2 className="text-4xl lg:text-6xl font-headline font-extrabold text-white mb-8">Ready to remember everything?</h2>
        <p className="text-indigo-100 text-xl mb-12 max-w-2xl mx-auto opacity-80">
                        Join 50,000+ thinkers building their second brains with The Cognitive Architect.
                    </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <button onClick={() => navigate("/signup")} className="cursor-pointer bg-white text-indigo-900 px-10 py-5 rounded-lg font-extrabold text-xl hover:bg-indigo-50 transition-all shadow-2xl active:scale-95">
                            Create Your Account
                        </button>
        </div>
        </div>
        </section>
        {/* Footer */}
        <footer className="bg-slate-50 py-12">
        <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        <div>
        <span className="font-headline font-bold text-indigo-900 text-xl">The Cognitive Architect</span>
        <p className="mt-4 font-inter text-xs tracking-wide text-slate-500 max-w-sm">
                            © {new Date().getFullYear()} The Cognitive Architect. Engineered for Organic Sophistication. Built for the curious, the organized, and the visionaries.
                        </p>
        </div>
        <div className="flex flex-wrap gap-x-8 gap-y-4 md:justify-end">
        <a className="font-inter text-xs tracking-wide text-slate-500 hover:text-indigo-700 transition-colors" href="#">Privacy Policy</a>
        <a className="font-inter text-xs tracking-wide text-slate-500 hover:text-indigo-700 transition-colors" href="#">Terms of Service</a>
        <a className="font-inter text-xs tracking-wide text-slate-500 hover:text-indigo-700 transition-colors" href="#">Security</a>
        <a className="font-inter text-xs tracking-wide text-slate-500 hover:text-indigo-700 transition-colors" href="#">Status</a>
        <a className="font-inter text-xs tracking-wide text-slate-500 hover:text-indigo-700 transition-colors" href="#">Twitter</a>
        <a className="font-inter text-xs tracking-wide text-slate-500 hover:text-indigo-700 transition-colors" href="#">LinkedIn</a>
        </div>
        </div>
        </footer>
    </div>
  );
}
