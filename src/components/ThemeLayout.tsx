
import React, { useState, ReactNode } from 'react';
import { SeoArticle } from '../utils/SeoArticle';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
}

const Modal: React.FC<ModalProps> = ({ isOpen, onClose, title, children }) => {
  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-80 backdrop-blur-sm flex justify-center items-center z-50 transition-opacity duration-300"
      onClick={onClose}
    >
      <div 
        className="bg-gray-900 border border-gray-700 rounded-xl shadow-2xl w-11/12 md:w-3/4 lg:w-2/3 max-h-[90vh] flex flex-col transform transition-all duration-300 scale-100"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="flex justify-between items-center p-6 border-b border-gray-800 bg-gray-800 rounded-t-xl">
          <h2 className="text-2xl font-bold text-white bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-pink-500">{title}</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-white text-3xl leading-none">&times;</button>
        </header>
        <main className="p-6 overflow-y-auto text-gray-300 custom-scrollbar leading-relaxed">
          {children}
        </main>
      </div>
    </div>
  );
};


interface ThemeLayoutProps {
  children: ReactNode;
}

const ThemeLayout: React.FC<ThemeLayoutProps> = ({ children }) => {
  const [activeModal, setActiveModal] = useState<string | null>(null);
  
  const modalContent: { [key: string]: ReactNode } = {
    'About': (
        <div className="space-y-4">
            <p className="text-lg">This <strong>Simple CRM</strong> is a demonstration of a high-performance React application designed for small business data management.</p>
            <p>It showcases modern web development practices including:</p>
            <ul className="list-disc list-inside ml-4 text-indigo-300">
                <li>React 19 Functional Components & Hooks</li>
                <li>TypeScript for Type Safety</li>
                <li>Tailwind CSS for Utility-First Styling</li>
                <li>Local Storage for Client-Side Persistence</li>
            </ul>
        </div>
    ),
    'Contact': (
        <div className="space-y-4">
            <p className="text-lg">We are here to help you scale your business operations. For inquiries, support, or partnership opportunities, please reach out.</p>
            <div className="bg-gray-800 p-6 rounded-lg mt-4 border border-gray-700">
                <h3 className="text-xl font-bold text-white mb-4">Contact Information</h3>
                <ul className="space-y-3">
                    <li className="flex items-center">
                        <span className="w-24 font-semibold text-gray-400">Website:</span>
                        <a href="https://doodax.com" target="_blank" rel="noopener noreferrer" className="text-indigo-400 hover:text-pink-400 hover:underline transition-colors">doodax.com</a>
                    </li>
                    <li className="flex items-center">
                        <span className="w-24 font-semibold text-gray-400">Email:</span>
                        <a href="mailto:hsini.web@gmail.com" className="text-indigo-400 hover:text-pink-400 hover:underline transition-colors">hsini.web@gmail.com</a>
                    </li>
                    <li className="flex items-center">
                         <span className="w-24 font-semibold text-gray-400">GitHub:</span>
                         <a href="https://github.com/hsinidev" target="_blank" rel="noopener noreferrer" className="text-indigo-400 hover:text-pink-400 hover:underline transition-colors">github.com/hsinidev</a>
                    </li>
                </ul>
            </div>
        </div>
    ),
    'Guide': <SeoArticle />,
    'Privacy Policy': (
        <div className="space-y-4 text-sm">
            <h3 className="text-xl font-bold text-white">1. Introduction</h3>
            <p>Welcome to Simple CRM. We respect your privacy and are committed to protecting your personal data. This privacy policy will inform you as to how we look after your personal data when you visit our website.</p>
            
            <h3 className="text-xl font-bold text-white">2. Data We Collect</h3>
            <p>We do not collect any personal data on our servers. All data entered into this application (contacts, tasks, emails) is stored locally on your device using your browser's Local Storage mechanism.</p>
            
            <h3 className="text-xl font-bold text-white">3. How We Use Your Data</h3>
            <p>Since data resides on your device, we have no access to it. You are the sole controller of your data.</p>
            
            <h3 className="text-xl font-bold text-white">4. Data Security</h3>
            <p>We have put in place appropriate security measures to prevent your personal data from being accidentally lost, used, or accessed in an unauthorized way by ensuring our application code is secure. However, the security of the data also depends on the security of your device.</p>
            
            <h3 className="text-xl font-bold text-white">5. Third-Party Links</h3>
            <p>This website may include links to third-party websites, plug-ins, and applications. Clicking on those links or enabling those connections may allow third parties to collect or share data about you.</p>
        </div>
    ),
    'Terms of Service': (
         <div className="space-y-4 text-sm">
            <h3 className="text-xl font-bold text-white">1. Acceptance of Terms</h3>
            <p>By accessing and using this website, you accept and agree to be bound by the terms and provision of this agreement.</p>
            
            <h3 className="text-xl font-bold text-white">2. Use License</h3>
            <p>Permission is granted to temporarily download one copy of the materials (information or software) on Simple CRM's website for personal, non-commercial transitory viewing only.</p>
            
            <h3 className="text-xl font-bold text-white">3. Disclaimer</h3>
            <p>The materials on Simple CRM's website are provided on an 'as is' basis. Simple CRM makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including, without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.</p>
            
            <h3 className="text-xl font-bold text-white">4. Limitations</h3>
            <p>In no event shall Simple CRM or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on Simple CRM's website.</p>
        </div>
    ),
    'DMCA': (
        <div className="space-y-4 text-sm">
            <h3 className="text-xl font-bold text-white">Digital Millennium Copyright Act Notice</h3>
            <p>We respect the intellectual property rights of others. It is our policy to respond to any claim that Content posted on the Service infringes the copyright or other intellectual property infringement ("Infringement") of any person.</p>
            <p>If you are a copyright owner, or authorized on behalf of one, and you believe that the copyrighted work has been copied in a way that constitutes copyright infringement that is taking place through the Service, you must submit your notice in writing to the attention of "Copyright Infringement" via email to <strong>hsini.web@gmail.com</strong>.</p>
            <p>You must include in your notice a detailed description of the alleged Infringement.</p>
        </div>
    ),
  };

  const openModal = (modalName: string) => setActiveModal(modalName);
  const closeModal = () => setActiveModal(null);

  const navLinks = ['About', 'Contact', 'Guide', 'Privacy Policy', 'Terms of Service', 'DMCA'];

  return (
    <div className="min-h-screen text-white relative overflow-hidden font-sans selection:bg-pink-500 selection:text-white">
      {/* Complex Cosmic Background */}
      <div className="fixed inset-0 z-0 bg-[#0f0c29]">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0f0c29] via-[#302b63] to-[#24243e] opacity-90"></div>
        <div className="stars-1 absolute inset-0"></div>
        <div className="stars-2 absolute inset-0"></div>
        <div className="stars-3 absolute inset-0"></div>
        <div className="nebula absolute inset-0 opacity-30 mix-blend-screen"></div>
      </div>
      
      <style>{`
        .stars-1 {
            background-image: radial-gradient(2px 2px at 20px 30px, #eee, rgba(0,0,0,0)),
                              radial-gradient(2px 2px at 40px 70px, #fff, rgba(0,0,0,0)),
                              radial-gradient(2px 2px at 50px 160px, #ddd, rgba(0,0,0,0)),
                              radial-gradient(2px 2px at 90px 40px, #fff, rgba(0,0,0,0)),
                              radial-gradient(2px 2px at 130px 80px, #fff, rgba(0,0,0,0));
            background-repeat: repeat;
            background-size: 200px 200px;
            animation: stars 100s linear infinite;
        }
        .stars-2 {
            background-image: radial-gradient(3px 3px at 50px 100px, #eee, rgba(0,0,0,0)),
                              radial-gradient(3px 3px at 150px 30px, #fff, rgba(0,0,0,0));
            background-repeat: repeat;
            background-size: 300px 300px;
            animation: stars 150s linear infinite;
        }
        .nebula {
            background: radial-gradient(circle at 50% 50%, rgba(76, 29, 149, 0.4), rgba(236, 72, 153, 0.1), transparent 60%);
            animation: pulse 10s ease-in-out infinite alternate;
        }
        @keyframes stars {
            from { transform: translateY(0); }
            to { transform: translateY(-1000px); }
        }
        @keyframes pulse {
            0% { transform: scale(1); opacity: 0.3; }
            100% { transform: scale(1.2); opacity: 0.4; }
        }
        /* Custom scrollbar for modals */
        .custom-scrollbar::-webkit-scrollbar {
            width: 8px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
            background: #1f2937; 
            border-radius: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
            background: #4b5563; 
            border-radius: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
            background: #6b7280; 
        }
      `}</style>

      <div className="relative z-10 flex flex-col min-h-screen">
        <header className="bg-gray-900 bg-opacity-40 backdrop-blur-md border-b border-white/10 sticky top-0 z-30 transition-all duration-300">
          <nav className="container mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-pink-500 flex items-center justify-center font-bold text-white">S</div>
                <h1 className="text-2xl font-bold tracking-tight text-white">Simple CRM</h1>
              </div>
              <div className="flex flex-wrap justify-center gap-x-6 gap-y-2">
                {navLinks.map(link => (
                  <button 
                    key={link} 
                    onClick={() => openModal(link)} 
                    className="text-sm font-medium text-gray-300 hover:text-white hover:bg-white/10 px-3 py-1.5 rounded-full transition-all duration-200"
                  >
                    {link}
                  </button>
                ))}
              </div>
            </div>
          </nav>
        </header>

        <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="max-w-7xl mx-auto">
             {children}
          </div>
        </main>
        
        <footer className="bg-black bg-opacity-60 backdrop-blur-lg border-t border-white/5 py-8 mt-12">
          <div className="container mx-auto px-4 text-center">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8 text-left max-w-4xl mx-auto">
                <div>
                    <h4 className="font-bold text-white mb-3">Simple CRM</h4>
                    <p className="text-gray-400 text-sm">Empowering small businesses with organized data and streamlined workflows.</p>
                </div>
                 <div>
                    <h4 className="font-bold text-white mb-3">Links</h4>
                     <div className="flex flex-col gap-2 text-sm text-gray-400">
                        <button onClick={() => openModal('Privacy Policy')} className="hover:text-indigo-400 text-left transition-colors">Privacy Policy</button>
                        <button onClick={() => openModal('Terms of Service')} className="hover:text-indigo-400 text-left transition-colors">Terms of Service</button>
                        <button onClick={() => openModal('Guide')} className="hover:text-indigo-400 text-left transition-colors">User Guide</button>
                     </div>
                </div>
                 <div>
                    <h4 className="font-bold text-white mb-3">Contact</h4>
                    <p className="text-gray-400 text-sm">hsini.web@gmail.com</p>
                    <a href="https://doodax.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 text-sm hover:text-white">doodax.com</a>
                </div>
            </div>
            
            <div className="border-t border-gray-800 pt-6 flex flex-col items-center">
              <p className="text-gray-500 text-sm mb-2">
                &copy; {new Date().getFullYear()} Simple CRM. All rights reserved.
              </p>
              <p className="text-sm font-medium tracking-wide">
                <span className="text-gray-400">Powered by </span>
                <a 
                    href="https://github.com/hsinidev" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-500 font-bold hover:scale-105 inline-block transition-transform duration-200"
                >
                  HSINI MOHAMED
                </a>
              </p>
            </div>
          </div>
        </footer>
      </div>
      
      {activeModal && (
        <Modal isOpen={!!activeModal} onClose={closeModal} title={activeModal}>
            {modalContent[activeModal]}
        </Modal>
      )}
    </div>
  );
};

export default ThemeLayout;
