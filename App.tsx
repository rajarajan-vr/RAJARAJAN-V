
import React, { useEffect, useState } from 'react';
import Layout from './components/Layout';
import LegalAssistant from './components/LegalAssistant';
import { ICONS, MOCK_BLOGS } from './constants';
import { LegalArea } from './types';

const Home: React.FC = () => (
  <div className="space-y-24 pb-20">
    {/* Hero Section */}
    <section className="relative h-[80vh] flex items-center overflow-hidden bg-slate-900">
      <div className="absolute inset-0 opacity-20">
        <img 
          src="https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&q=80&w=2000" 
          alt="Courtroom background" 
          className="w-full h-full object-cover"
        />
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-2xl">
          <div className="inline-block bg-slate-500/30 backdrop-blur px-3 py-1 rounded text-slate-200 text-xs font-bold uppercase tracking-[0.2em] mb-6">
            Advocate & International Jurist
          </div>
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-[1.1]">
            Bridging Domestic Procedural Law & Global Frameworks
          </h1>
          <p className="text-xl text-slate-300 mb-10 font-light leading-relaxed">
            From the trial courts of the domestic judiciary to the complex arena of Public International Law. Specialized LLM candidate focusing on justice across borders.
          </p>
          <div className="flex flex-wrap gap-4">
            <a href="#/practice" className="bg-white text-slate-900 px-8 py-4 rounded-full font-bold hover:bg-slate-100 transition-all uppercase text-sm tracking-widest shadow-xl">
              Explore Practice
            </a>
            <a href="#/contact" className="border border-white/30 text-white px-8 py-4 rounded-full font-bold hover:bg-white/10 transition-all uppercase text-sm tracking-widest">
              Get in Touch
            </a>
          </div>
        </div>
      </div>
    </section>

    {/* Expertise & AI Section */}
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
        <div className="space-y-8">
          <div>
            <h2 className="text-4xl font-bold mb-4">A Unique Dual Perspective</h2>
            <div className="h-1 w-20 bg-slate-900 mb-8"></div>
            <p className="text-lg text-slate-600 leading-relaxed italic">
              "Understanding how the gavel falls in a local courtroom is the first step toward understanding how nations negotiate justice."
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="p-6 bg-white border border-slate-200 rounded-xl shadow-sm hover:shadow-md transition-shadow">
              <div className="text-slate-900 mb-4"><ICONS.Gavel /></div>
              <h3 className="font-bold mb-2">Trial Experience</h3>
              <p className="text-sm text-slate-500">1 year of intensive practice in Criminal and Civil courts, mastering procedural nuances.</p>
            </div>
            <div className="p-6 bg-white border border-slate-200 rounded-xl shadow-sm hover:shadow-md transition-shadow">
              <div className="text-slate-900 mb-4"><ICONS.Globe /></div>
              <h3 className="font-bold mb-2">International Law</h3>
              <p className="text-sm text-slate-500">Currently pursuing LLM specializing in Private and Public International legal frameworks.</p>
            </div>
          </div>

          <div className="p-8 bg-slate-50 border-l-4 border-slate-900">
             <h4 className="font-bold mb-2">Academic & Practical Focus</h4>
             <ul className="space-y-2 text-slate-600 text-sm">
                <li className="flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 bg-slate-900 rounded-full"></span>
                  <span>Domestic Judiciary Systems & Procedural Ethics</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 bg-slate-900 rounded-full"></span>
                  <span>Cross-border Dispute Resolution</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 bg-slate-900 rounded-full"></span>
                  <span>Human Rights & Diplomatic Law</span>
                </li>
             </ul>
          </div>
        </div>

        <div className="lg:sticky lg:top-24">
          <LegalAssistant />
        </div>
      </div>
    </section>

    {/* Blog Teaser */}
    <section className="bg-white py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-12">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-2 block">Insights & Updates</span>
            <h2 className="text-4xl font-bold">Latest Legal Writing</h2>
          </div>
          <a href="#/blog" className="text-slate-900 font-bold border-b-2 border-slate-900 pb-1 hover:text-slate-500 hover:border-slate-500 transition-all">View All Posts</a>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {MOCK_BLOGS.map(blog => (
            <div key={blog.id} className="group cursor-pointer">
              <div className="aspect-[16/10] bg-slate-100 rounded-lg mb-6 overflow-hidden">
                 <img src={`https://picsum.photos/seed/${blog.id}/800/500`} alt={blog.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <span className="text-[10px] font-bold uppercase tracking-tighter text-slate-400 mb-2 block">{blog.category} • {blog.date}</span>
              <h3 className="text-xl font-bold mb-3 group-hover:text-slate-600 transition-colors leading-snug">{blog.title}</h3>
              <p className="text-slate-500 text-sm line-clamp-2 leading-relaxed">{blog.excerpt}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  </div>
);

const About: React.FC = () => (
  <div className="max-w-4xl mx-auto px-4 py-20 space-y-16">
    <div className="text-center space-y-4">
      <h1 className="text-5xl font-bold">About Rajarajan</h1>
      <p className="text-xl text-slate-500 font-light">The journey from domestic litigation to global legal advocacy.</p>
    </div>
    
    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
      <div className="rounded-2xl overflow-hidden shadow-2xl">
        <img src="https://picsum.photos/seed/legal/800/1000" alt="Rajarajan Professional Portrait" className="w-full object-cover" />
      </div>
      <div className="space-y-6 text-slate-600 leading-relaxed">
        <p>
          Born with a passion for justice and a keen eye for procedural integrity, my legal career began at the grass-roots level. After obtaining my LLB, I spent a year immersed in the fast-paced environment of domestic trial courts.
        </p>
        <p>
          Managing both Criminal and Civil cases allowed me to master the intricacies of procedural laws and witness firsthand how domestic judiciary systems operate in real-time. 
        </p>
        <p>
          However, the interconnectedness of our modern world drove me toward a broader horizon. I am currently pursuing my LLM in International Law, aiming to represent clients and organizations in Public and Private International Law forums.
        </p>
        <div className="pt-4 flex space-x-4">
          <div className="text-center">
            <div className="text-3xl font-bold text-slate-900">1+</div>
            <div className="text-[10px] uppercase tracking-widest text-slate-400">Years Trial Practice</div>
          </div>
          <div className="text-center border-l border-slate-200 pl-4">
            <div className="text-3xl font-bold text-slate-900">LLM</div>
            <div className="text-[10px] uppercase tracking-widest text-slate-400">International Law</div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

const Blog: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  
  const filteredBlogs = MOCK_BLOGS.filter(blog => 
    blog.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    blog.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
    blog.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="max-w-5xl mx-auto px-4 py-20">
      <div className="mb-16 text-center">
        <h1 className="text-5xl font-bold mb-4">Legal Ledger</h1>
        <p className="text-slate-500 mb-10">A collection of notes, observations, and research in law.</p>
        
        {/* Blog Search Bar */}
        <div className="max-w-xl mx-auto relative group">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-slate-900 transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
          </div>
          <input 
            type="text" 
            placeholder="Search articles by title, content or category..." 
            className="w-full bg-white border border-slate-200 rounded-full py-4 pl-12 pr-6 shadow-sm focus:shadow-md focus:border-slate-900 outline-none transition-all text-sm"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          {searchQuery && (
            <button 
              onClick={() => setSearchQuery('')}
              className="absolute inset-y-0 right-0 pr-4 flex items-center text-slate-400 hover:text-slate-900"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
            </button>
          )}
        </div>
      </div>

      <div className="space-y-12">
        {filteredBlogs.length > 0 ? (
          filteredBlogs.map(blog => (
            <article key={blog.id} className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-12 border-b border-slate-100 last:border-0 group animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="md:col-span-1">
                <p className="text-sm text-slate-400 font-medium">{blog.date}</p>
                <p className="text-xs font-bold text-slate-900 uppercase tracking-widest mt-1">{blog.category}</p>
              </div>
              <div className="md:col-span-3 space-y-4">
                <h2 className="text-3xl font-bold group-hover:text-slate-600 transition-colors">{blog.title}</h2>
                <p className="text-slate-600 leading-relaxed">{blog.excerpt}</p>
                <button className="text-sm font-bold text-slate-900 flex items-center space-x-2 group-hover:translate-x-1 transition-transform">
                  <span>Read Full Article</span>
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
                </button>
              </div>
            </article>
          ))
        ) : (
          <div className="text-center py-20 text-slate-400">
            <p className="text-xl">No articles found matching "{searchQuery}"</p>
            <button onClick={() => setSearchQuery('')} className="mt-4 text-slate-900 underline font-bold">Clear search</button>
          </div>
        )}
      </div>
    </div>
  );
};

const Contact: React.FC = () => (
  <div className="max-w-7xl mx-auto px-4 py-20">
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
      <div className="space-y-8">
        <h1 className="text-5xl font-bold">Initiate a Conversation</h1>
        <p className="text-xl text-slate-500 font-light">Ready to discuss international legal strategy or domestic procedural inquiries.</p>
        
        <div className="space-y-6">
          <div className="flex items-start space-x-4">
             <div className="p-3 bg-slate-100 rounded-lg"><ICONS.Globe /></div>
             <div>
               <h4 className="font-bold">Location</h4>
               <p className="text-slate-500 text-sm">Available for domestic representation and international consultation.</p>
             </div>
          </div>
          <div className="flex items-start space-x-4">
             <div className="p-3 bg-slate-100 rounded-lg"><ICONS.Message /></div>
             <div>
               <h4 className="font-bold">Email</h4>
               <p className="text-slate-500 text-sm">contact@rajarajan.law (Sample)</p>
             </div>
          </div>
        </div>
      </div>

      <div className="bg-white p-8 rounded-2xl shadow-xl border border-slate-100">
        <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase text-slate-400">Full Name</label>
              <input type="text" className="w-full bg-slate-50 border border-slate-200 rounded-lg p-3 outline-none focus:ring-2 focus:ring-slate-900 transition-all" placeholder="John Doe" />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase text-slate-400">Email Address</label>
              <input type="email" className="w-full bg-slate-50 border border-slate-200 rounded-lg p-3 outline-none focus:ring-2 focus:ring-slate-900 transition-all" placeholder="john@example.com" />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase text-slate-400">Subject</label>
            <input type="text" className="w-full bg-slate-50 border border-slate-200 rounded-lg p-3 outline-none focus:ring-2 focus:ring-slate-900 transition-all" placeholder="Legal Consultation Inquiry" />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase text-slate-400">Message</label>
            <textarea rows={5} className="w-full bg-slate-50 border border-slate-200 rounded-lg p-3 outline-none focus:ring-2 focus:ring-slate-900 transition-all" placeholder="Describe your legal matter..."></textarea>
          </div>
          <button className="w-full bg-slate-900 text-white font-bold py-4 rounded-lg hover:bg-slate-800 transition-all uppercase tracking-widest text-sm shadow-lg">
            Send Inquiry
          </button>
        </form>
      </div>
    </div>
  </div>
);

const App: React.FC = () => {
  const [currentPath, setCurrentPath] = useState(window.location.hash || '#/');

  useEffect(() => {
    const handleHashChange = () => setCurrentPath(window.location.hash || '#/');
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const renderContent = () => {
    switch (currentPath) {
      case '#/':
        return <Home />;
      case '#/about':
        return <About />;
      case '#/blog':
        return <Blog />;
      case '#/contact':
        return <Contact />;
      case '#/practice':
        return (
          <div className="max-w-7xl mx-auto px-4 py-20 text-center space-y-12">
            <h1 className="text-5xl font-bold">Practice Areas</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
               {Object.values(LegalArea).map(area => (
                 <div key={area} className="p-8 bg-white border border-slate-100 rounded-2xl shadow-lg hover:shadow-2xl transition-all group">
                    <div className="w-12 h-12 bg-slate-900 text-white rounded-lg flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform"><ICONS.Scale /></div>
                    <h3 className="text-xl font-bold mb-4">{area}</h3>
                    <p className="text-sm text-slate-500 leading-relaxed">Dedicated representation in {area} matters with a focus on procedural excellence and global perspectives.</p>
                 </div>
               ))}
            </div>
            <div className="p-12 bg-slate-900 text-white rounded-3xl mt-20">
               <h2 className="text-3xl font-bold mb-4 italic">"Global Justice, Local Excellence."</h2>
               <p className="text-slate-400">Currently accepting international consultancy roles and select domestic representation.</p>
            </div>
          </div>
        );
      default:
        return <Home />;
    }
  };

  return (
    <Layout>
      {renderContent()}
    </Layout>
  );
};

export default App;
