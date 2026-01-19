import { Code, Layers, Zap, BookOpen, ArrowRight, Github, Linkedin, Mail, Sparkles } from 'lucide-react'

export default function Page() {
  return (
    <main>
      {/* Header Navigation */}
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-xl border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center text-white font-bold text-lg">Z</div>
              <span className="font-bold text-lg text-slate-900">Zachary</span>
            </div>
            <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
              <a href="#projects" className="text-slate-600 hover:text-slate-900 transition">Projects</a>
              <a href="#growth" className="text-slate-600 hover:text-slate-900 transition">Learning</a>
              <a href="#" className="text-slate-600 hover:text-slate-900 transition">Resume</a>
            </nav>
          </div>
          <div className="flex items-center gap-4">
            <a href="#" aria-label="GitHub" className="text-slate-600 hover:text-slate-900 transition"><Github className="w-5 h-5" /></a>
            <a href="#" aria-label="LinkedIn" className="text-slate-600 hover:text-slate-900 transition"><Linkedin className="w-5 h-5" /></a>
            <a href="mailto:zachary@example.com" className="hidden sm:inline-flex px-4 py-2 rounded-lg bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 transition">
              Get In Touch
            </a>
          </div>
        </div>
      </header>

      {/* Hero Section - Modern Gradient */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-700 pt-20 pb-32">
        {/* Animated background blobs */}
        <div className="absolute top-0 left-0 w-96 h-96 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" style={{animationDelay: '2s'}}></div>
        
        <div className="relative max-w-7xl mx-auto px-6 text-center">
          <div className="mb-8 inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full">
            <Sparkles className="w-4 h-4 text-white" />
            <span className="text-sm text-white font-semibold">Frontend Developer & UX Designer</span>
          </div>
          
          <div className="mb-12">
            {/* Profile Image Circle */}
            <div className="flex justify-center mb-8">
              <div className="w-32 h-32 rounded-full border-4 border-white overflow-hidden shadow-2xl bg-white/20 flex items-center justify-center">
                <img 
                  src="/images/profile.jpg" 
                  alt="Zachary Jon C. Alaba" 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            
            <h1 className="text-6xl sm:text-7xl font-bold text-white mb-6 leading-tight">Zachary Jon C. Alaba</h1>
            <p className="text-xl sm:text-2xl text-blue-100 max-w-2xl mx-auto mb-10 leading-relaxed font-light">I craft intuitive, human-centric user experiences by bridging the gap between clean code and thoughtful UX design.</p>
          </div>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <a href="#projects" className="inline-flex items-center gap-2 px-8 py-4 bg-white text-blue-600 rounded-lg font-bold shadow-2xl hover:shadow-3xl hover:scale-105 transition transform">
              View My Work
              <ArrowRight className="w-5 h-5" />
            </a>
            <a href="#growth" className="inline-flex items-center gap-2 px-8 py-4 border-2 border-white text-white rounded-lg font-bold hover:bg-white/10 transition">
              Currently Learning
            </a>
          </div>
          
          <div className="flex flex-wrap justify-center gap-3">
            <span className="px-4 py-2 bg-white/20 text-white rounded-full text-sm font-semibold backdrop-blur">React</span>
            <span className="px-4 py-2 bg-white/20 text-white rounded-full text-sm font-semibold backdrop-blur">Next.js</span>
            <span className="px-4 py-2 bg-white/20 text-white rounded-full text-sm font-semibold backdrop-blur">Tailwind CSS</span>
            <span className="px-4 py-2 bg-white/20 text-white rounded-full text-sm font-semibold backdrop-blur">UX Research</span>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="max-w-7xl mx-auto px-6 py-24">
        <div className="mb-16">
          <h2 className="text-5xl font-bold text-slate-900 mb-3">Featured Projects</h2>
          <p className="text-xl text-slate-600">My journey from foundations to future aspirations</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Project 1 */}
          <div className="group relative bg-white rounded-2xl border-2 border-slate-200 p-8 shadow-lg hover:shadow-2xl hover:border-blue-400 transition duration-300">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition"></div>
            <div className="relative">
              <div className="flex items-start justify-between mb-6">
                <div className="p-4 rounded-xl bg-gradient-to-br from-blue-100 to-blue-200 group-hover:scale-110 transition">
                  <Code className="w-7 h-7 text-blue-600" />
                </div>
                <span className="text-xs font-bold text-blue-600 bg-blue-100 px-3 py-1 rounded-full">FOUNDATION</span>
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-3">The Foundation</h3>
              <p className="text-slate-600 mb-6 leading-relaxed">Master HTML, CSS & JavaScript fundamentals. Building accessible, semantic, and performant interfaces from the ground up.</p>
              <div className="flex flex-wrap gap-2 mb-6">
                <span className="text-xs px-3 py-1 bg-slate-100 text-slate-700 rounded-full font-semibold">HTML5</span>
                <span className="text-xs px-3 py-1 bg-slate-100 text-slate-700 rounded-full font-semibold">CSS3</span>
                <span className="text-xs px-3 py-1 bg-slate-100 text-slate-700 rounded-full font-semibold">JavaScript</span>
              </div>
              <a href="#" className="text-blue-600 font-bold text-sm hover:text-blue-700 flex items-center gap-2 group-hover:gap-3 transition">
                Explore <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Project 2 */}
          <div className="group relative bg-white rounded-2xl border-2 border-slate-200 p-8 shadow-lg hover:shadow-2xl hover:border-purple-400 transition duration-300">
            <div className="absolute inset-0 bg-gradient-to-br from-purple-50 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition"></div>
            <div className="relative">
              <div className="flex items-start justify-between mb-6">
                <div className="p-4 rounded-xl bg-gradient-to-br from-purple-100 to-purple-200 group-hover:scale-110 transition">
                  <Layers className="w-7 h-7 text-purple-600" />
                </div>
                <span className="text-xs font-bold text-purple-600 bg-purple-100 px-3 py-1 rounded-full">ADVANCED</span>
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-3">The Deep Dive</h3>
              <p className="text-slate-600 mb-6 leading-relaxed">React, API integration, and state management. Building scalable, production-ready client-side architectures.</p>
              <div className="flex flex-wrap gap-2 mb-6">
                <span className="text-xs px-3 py-1 bg-slate-100 text-slate-700 rounded-full font-semibold">React</span>
                <span className="text-xs px-3 py-1 bg-slate-100 text-slate-700 rounded-full font-semibold">APIs</span>
                <span className="text-xs px-3 py-1 bg-slate-100 text-slate-700 rounded-full font-semibold">State</span>
              </div>
              <a href="#" className="text-purple-600 font-bold text-sm hover:text-purple-700 flex items-center gap-2 group-hover:gap-3 transition">
                Explore <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Project 3 */}
          <div className="group relative bg-white rounded-2xl border-2 border-slate-200 p-8 shadow-lg hover:shadow-2xl hover:border-amber-400 transition duration-300">
            <div className="absolute inset-0 bg-gradient-to-br from-amber-50 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition"></div>
            <div className="relative">
              <div className="flex items-start justify-between mb-6">
                <div className="p-4 rounded-xl bg-gradient-to-br from-amber-100 to-amber-200 group-hover:scale-110 transition">
                  <Zap className="w-7 h-7 text-amber-600" />
                </div>
                <span className="text-xs font-bold text-amber-600 bg-amber-100 px-3 py-1 rounded-full">FUTURE</span>
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-3">The Future</h3>
              <p className="text-slate-600 mb-6 leading-relaxed">Python automation and AI integration. Augmenting UX workflows with intelligent tooling and automation.</p>
              <div className="flex flex-wrap gap-2 mb-6">
                <span className="text-xs px-3 py-1 bg-slate-100 text-slate-700 rounded-full font-semibold">Python</span>
                <span className="text-xs px-3 py-1 bg-slate-100 text-slate-700 rounded-full font-semibold">AI/ML</span>
                <span className="text-xs px-3 py-1 bg-slate-100 text-slate-700 rounded-full font-semibold">Automation</span>
              </div>
              <a href="#" className="text-amber-600 font-bold text-sm hover:text-amber-700 flex items-center gap-2 group-hover:gap-3 transition">
                Explore <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Learning Section */}
      <section id="growth" className="bg-gradient-to-r from-slate-50 to-slate-100 py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-16">
            <h2 className="text-5xl font-bold text-slate-900 mb-3">Currently Learning</h2>
            <p className="text-xl text-slate-600">Continuous growth through focused learning and practical projects</p>
          </div>
          
          <div className="bg-white rounded-2xl border-2 border-slate-200 p-10 shadow-xl">
            <div className="flex gap-6 mb-8">
              <div className="flex-shrink-0 p-4 rounded-xl bg-gradient-to-br from-blue-100 to-blue-200">
                <BookOpen className="w-7 h-7 text-blue-600" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-slate-900 mb-2">Growth Mindset</h3>
                <p className="text-slate-600 text-lg">I believe in continuous improvement and practical application of knowledge. My current focus areas:</p>
              </div>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className="p-6 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl border-2 border-blue-200">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-5 h-5 rounded-full bg-blue-600"></div>
                  <h4 className="font-bold text-slate-900">Python</h4>
                </div>
                <p className="text-sm text-slate-700">Automation and scripting for efficiency</p>
              </div>
              <div className="p-6 bg-gradient-to-br from-indigo-50 to-indigo-100 rounded-xl border-2 border-indigo-200">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-5 h-5 rounded-full bg-indigo-600"></div>
                  <h4 className="font-bold text-slate-900">Next.js</h4>
                </div>
                <p className="text-sm text-slate-700">Full-stack React framework mastery</p>
              </div>
              <div className="p-6 bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl border-2 border-purple-200">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-5 h-5 rounded-full bg-purple-600"></div>
                  <h4 className="font-bold text-slate-900">UX Research</h4>
                </div>
                <p className="text-sm text-slate-700">User-centered design principles</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-6 py-24 text-center">
        <h2 className="text-5xl font-bold text-slate-900 mb-4">Let's Build Something Together</h2>
        <p className="text-xl text-slate-600 mb-10 max-w-2xl mx-auto">Available for freelance work, collaborations, and interesting projects that push the boundaries of user experience.</p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <a href="mailto:zachary@example.com" className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg font-bold shadow-xl hover:shadow-2xl hover:scale-105 transition transform">
            Get In Touch
            <Mail className="w-5 h-5" />
          </a>
          <a href="#" className="inline-flex items-center justify-center gap-2 px-8 py-4 border-2 border-slate-300 text-slate-700 rounded-lg font-bold hover:bg-slate-50 transition">
            View Resume
            <ArrowRight className="w-5 h-5" />
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t-2 border-slate-200 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-400 to-indigo-600 flex items-center justify-center text-white font-bold">Z</div>
                <span className="font-bold text-lg">Zachary Alaba</span>
              </div>
              <p className="text-slate-300">Frontend Developer & UX Designer crafting beautiful, intuitive interfaces.</p>
            </div>
            <div>
              <h4 className="font-bold mb-4 text-lg">Quick Links</h4>
              <ul className="space-y-2 text-slate-300">
                <li><a href="#projects" className="hover:text-white transition">Projects</a></li>
                <li><a href="#growth" className="hover:text-white transition">Learning</a></li>
                <li><a href="#" className="hover:text-white transition">Resume</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4 text-lg">Connect</h4>
              <div className="flex gap-4">
                <a href="#" className="text-slate-300 hover:text-white transition"><Github className="w-6 h-6" /></a>
                <a href="#" className="text-slate-300 hover:text-white transition"><Linkedin className="w-6 h-6" /></a>
                <a href="mailto:zachary@example.com" className="text-slate-300 hover:text-white transition"><Mail className="w-6 h-6" /></a>
              </div>
            </div>
          </div>
          <div className="border-t border-slate-700 pt-8 text-center text-slate-400">
            <p>© {new Date().getFullYear()} Zachary Jon C. Alaba. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </main>
  )
}
