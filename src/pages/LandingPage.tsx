import { Wand2, Star, Heart, ThumbsUp, ArrowRight, Github, FileSpreadsheet } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const LandingPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 selection:bg-primary-200">
      
      {/* Navigation */}
      <nav className="fixed w-full bg-white/80 backdrop-blur-md border-b border-gray-200/50 z-50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="bg-primary-500 p-1.5 rounded-lg shadow-sm">
              <FileSpreadsheet className="text-white w-5 h-5" />
            </div>
            <span className="text-xl font-bold tracking-tight text-gray-900">SheetsFlow <span className="text-primary-600">AI</span></span>
          </div>
          <div className="hidden md:flex items-center space-x-8 text-sm font-medium text-gray-600">
            <a href="#features" className="hover:text-primary-600 transition-colors">Features</a>
            <a href="#how-it-works" className="hover:text-primary-600 transition-colors">How it Works</a>
            <a href="#pricing" className="hover:text-primary-600 transition-colors">Pricing</a>
          </div>
          <div className="flex items-center space-x-4">
            <a href="https://github.com" target="_blank" rel="noreferrer" className="text-gray-400 hover:text-gray-900 transition-colors hidden sm:block">
              <Github className="w-5 h-5" />
            </a>
            <button 
              onClick={() => navigate('/dashboard')}
              className="px-5 py-2 text-sm font-medium text-white bg-gray-900 hover:bg-gray-800 rounded-full transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
            >
              Sign In
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        {/* Decorative background elements */}
        <div className="absolute top-1/4 -left-10 w-72 h-72 bg-primary-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
        <div className="absolute top-1/3 -right-10 w-72 h-72 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-1/2 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000"></div>

        <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-primary-50 border border-primary-100/50 text-primary-600 text-sm font-medium mb-8 shadow-sm">
            <Wand2 className="w-4 h-4" />
            <span>Powered by Llama 3 AI</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-gray-900 mb-6 drop-shadow-sm leading-tight">
            Spreadsheets that <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-purple-600">
               think for themselves.
            </span>
          </h1>
          
          <p className="text-lg md:text-xl text-gray-600 mb-10 max-w-2xl mx-auto font-medium leading-relaxed">
            Drop in your raw text, PDFs, or photos. Our AI auto-magically spins up formatted tables, predicts formulas, and cleans your data instantly.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <button 
              onClick={() => navigate('/dashboard')}
              className="w-full sm:w-auto px-8 py-3.5 text-base font-semibold text-white bg-primary-600 hover:bg-primary-700 rounded-full shadow-lg shadow-primary-500/30 transition-all flex items-center justify-center group"
            >
              Start for free
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="w-full sm:w-auto px-8 py-3.5 text-base font-semibold text-gray-700 bg-white border border-gray-200 hover:border-gray-300 hover:bg-gray-50 rounded-full shadow-sm transition-all flex items-center justify-center">
              Watch Demo
            </button>
          </div>
        </div>

        {/* Dashboard Preview Image */}
        <div className="mt-20 max-w-6xl mx-auto px-6 relative z-10">
          <div className="rounded-2xl border border-gray-200/50 bg-white/50 backdrop-blur-xl shadow-2xl overflow-hidden transform perspective-1000 rotateX-2">
            <img 
              src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=2000&q=80" 
              alt="Dashboard Preview" 
              className="w-full object-cover object-top h-[400px] md:h-[600px] opacity-90 rounded-t-xl"
            />
            {/* Overlay gradient to blend bottom */}
            <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-slate-50 to-transparent pointer-events-none"></div>
          </div>
        </div>
      </section>

      {/* Feature Section */}
      <section id="features" className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Everything you need. <br className="sm:hidden" />Nothing you don't.</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">A familiar interface upgraded with state-of-the-art AI extraction and processing capabilities.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-8 rounded-2xl bg-gray-50 border border-gray-100 hover:shadow-lg transition-shadow duration-300 group">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Star className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Familiar Grid Environment</h3>
              <p className="text-gray-600 font-medium leading-relaxed">
                Experience a powerful, multi-tabbed spreadsheet grid that feels exactly like Google Sheets. No learning curve required.
              </p>
            </div>

            <div className="p-8 rounded-2xl bg-gray-50 border border-gray-100 hover:shadow-lg transition-shadow duration-300 group">
              <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Heart className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Multi-Modal Ingestion</h3>
              <p className="text-gray-600 font-medium leading-relaxed">
                Drag and drop PDFs, Word Docs, or snap photos of receipts. Our AI instantly parses unstructured data into clean rows and columns.
              </p>
            </div>

            <div className="p-8 rounded-2xl bg-gray-50 border border-gray-100 hover:shadow-lg transition-shadow duration-300 group">
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <ThumbsUp className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Data Guard Protection</h3>
              <p className="text-gray-600 font-medium leading-relaxed">
                Visually track exactly what the AI generated versus what your team manually edited to prevent costly data entry errors.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How it Works Section */}
      <section id="how-it-works" className="py-24 bg-slate-50 relative border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">How it works</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Three simple steps to transform your raw data into structured insights.</p>
          </div>

          <div className="flex flex-col md:flex-row justify-center items-start space-y-12 md:space-y-0 md:space-x-12 relative">
            {/* Connecting Line */}
            <div className="hidden md:block absolute top-12 left-[15%] right-[15%] h-0.5 bg-gray-200 z-0"></div>

            {/* Step 1 */}
            <div className="flex flex-col items-center text-center max-w-sm relative z-10 w-full">
              <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center text-2xl font-bold text-primary-600 shadow-md border-4 border-slate-50 mb-6">
                1
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Upload Data</h3>
              <p className="text-gray-600">
                Drag and drop your PDF, Word document, or image file directly into the Magic Modal.
              </p>
            </div>

            {/* Step 2 */}
            <div className="flex flex-col items-center text-center max-w-sm relative z-10 w-full">
              <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center text-2xl font-bold text-primary-600 shadow-md border-4 border-slate-50 mb-6">
                2
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">AI Analysis</h3>
              <p className="text-gray-600">
                Our Llama 3 powered engine auto-magically extracts and structures tabular data seamlessly.
              </p>
            </div>

            {/* Step 3 */}
            <div className="flex flex-col items-center text-center max-w-sm relative z-10 w-full">
              <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center text-2xl font-bold text-primary-600 shadow-md border-4 border-slate-50 mb-6">
                3
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Edit & Share</h3>
              <p className="text-gray-600">
                Review the generated spreadsheet, make quick adjustments, and securely collaborate with your team.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-slate-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-primary-900/20"></div>
        <div className="max-w-4xl mx-auto px-6 relative z-10 text-center">
          <h2 className="text-3xl md:text-5xl font-bold mb-6 tracking-tight text-white">Ready to automate your workflows?</h2>
          <p className="text-lg text-slate-300 mb-10 max-w-2xl mx-auto">
            Join thousands of professionals saving hours of manual data entry every week with SheetsFlow AI.
          </p>
          <button 
            onClick={() => navigate('/dashboard')}
            className="px-8 py-4 text-lg font-bold text-gray-900 bg-white hover:bg-gray-50 rounded-full shadow-xl transition-all hover:scale-105"
          >
            Create Your First Sheet
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 py-12">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500 font-medium">
          <div className="flex items-center space-x-2 mb-4 md:mb-0">
            <FileSpreadsheet className="w-5 h-5 text-gray-400" />
            <span className="font-semibold text-gray-900">SheetsFlow <span className="text-primary-500">AI</span></span>
            <span className="ml-2">© 2026 Space Inc.</span>
          </div>
          <div className="flex space-x-6">
            <a href="#" className="hover:text-gray-900 transition-colors">Privacy</a>
            <a href="#" className="hover:text-gray-900 transition-colors">Terms</a>
            <a href="#" className="hover:text-gray-900 transition-colors">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
