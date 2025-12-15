import React, { useState } from 'react';
import { Header } from './components/Header';
import { Home } from './views/Home';
import { AdvertiserWizard } from './views/AdvertiserWizard';
import { DriverFlow } from './views/DriverFlow';
import { AdminDashboard } from './views/AdminDashboard';
import { UserRole } from './types';
import { Facebook, Instagram } from 'lucide-react';

// Using conditional rendering instead of Router to simplify the file output requirement
// and ensure SPA behavior without external deps config issues in this context.

const App: React.FC = () => {
  const [currentRole, setCurrentRole] = useState<UserRole>(UserRole.NONE);

  const handleRoleSelect = (role: 'advertiser' | 'driver') => {
    setCurrentRole(role === 'advertiser' ? UserRole.ADVERTISER : UserRole.DRIVER);
  };

  const resetView = () => {
    setCurrentRole(UserRole.NONE);
  };

  const renderContent = () => {
    switch (currentRole) {
      case UserRole.ADVERTISER:
        return <AdvertiserWizard onComplete={resetView} />;
      case UserRole.DRIVER:
        return <DriverFlow onLogout={resetView} />;
      case UserRole.ADMIN:
        return <AdminDashboard />;
      default:
        return <Home onSelectRole={handleRoleSelect} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 flex flex-col">
      <Header 
        onHomeClick={resetView} 
        onAdminClick={() => setCurrentRole(UserRole.ADMIN)} 
      />
      <main className="container mx-auto px-4 py-6 flex-grow">
        {renderContent()}
      </main>
      
      {/* Footer / Legal */}
      <footer className="bg-brand-dark text-white py-12">
        <div className="container mx-auto px-4 text-center">
          <p className="text-lg font-light mb-8 max-w-2xl mx-auto leading-relaxed">
            Revolucionando a publicidade móvel em Santa Maria com inovação e inteligência de dados.
          </p>
          
          <div className="space-y-4 mb-8">
            <h4 className="font-bold text-brand-cyan tracking-widest text-sm uppercase mb-4">Contato</h4>
            <a href="mailto:contato@convertamidia.com.br" className="block text-gray-300 hover:text-white transition-colors">
              contato@convertamidia.com.br
            </a>
            <a href="https://wa.me/555596308187" target="_blank" rel="noreferrer" className="block text-gray-300 hover:text-white transition-colors">
              (55) 9630-8187
            </a>
            <p className="text-gray-400">Santa Maria, RS</p>
          </div>

          <div className="flex justify-center gap-6 mb-8">
            <a 
              href="https://www.facebook.com/profile.php?id=61584146901991" 
              target="_blank" 
              rel="noreferrer"
              className="bg-gray-800 p-3 rounded-full hover:bg-brand-cyan hover:text-brand-dark transition-all"
              aria-label="Facebook"
            >
              <Facebook size={24} />
            </a>
            <a 
              href="https://www.instagram.com/convertamidia/" 
              target="_blank" 
              rel="noreferrer"
              className="bg-gray-800 p-3 rounded-full hover:bg-brand-cyan hover:text-brand-dark transition-all"
              aria-label="Instagram"
            >
              <Instagram size={24} />
            </a>
          </div>

          <div className="pt-8 border-t border-gray-800 text-xs text-gray-500">
            <p>&copy; 2025 Converta Mídia. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>

      {/* Tailwind Fade In Animation Style */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.4s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default App;