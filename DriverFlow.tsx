import React, { useState, useEffect } from 'react';
import { DriverData } from '../types';
import { ProgressBar } from '../components/ui/ProgressBar';
import { Car, MapPin, Play, Square, DollarSign, Clock, Upload, Camera, FileText, CheckCircle } from 'lucide-react';

interface Props {
  onLogout: () => void;
}

export const DriverFlow: React.FC<Props> = ({ onLogout }) => {
  const [isRegistered, setIsRegistered] = useState(false);
  
  // Registration State
  const [step, setStep] = useState(1);
  const [regData, setRegData] = useState<DriverData>({
    name: '',
    email: '',
    phone: '',
    plate: '',
    carModel: '',
    isActive: false
  });
  
  // Files State
  const [cnhFile, setCnhFile] = useState<File | null>(null);
  const [carFile, setCarFile] = useState<File | null>(null);

  // Dashboard State
  const [isWorking, setIsWorking] = useState(false);
  const [stats, setStats] = useState({ km: 0, earnings: 0, time: '00:00' });
  const [timerId, setTimerId] = useState<number | null>(null);

  const handleRegChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setRegData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, type: 'cnh' | 'car') => {
    if (e.target.files && e.target.files[0]) {
      if (type === 'cnh') setCnhFile(e.target.files[0]);
      if (type === 'car') setCarFile(e.target.files[0]);
    }
  };

  // Mock Dashboard Timer
  useEffect(() => {
    if (isWorking) {
      const id = window.setInterval(() => {
        setStats(prev => ({
          km: prev.km + 0.1,
          earnings: prev.earnings + 0.15, // Mock earning rate
          time: new Date(new Date().setHours(0,0,0,0) + (prev.km * 100000)).toTimeString().slice(3, 8) // Mock time math
        }));
      }, 1000);
      setTimerId(id);
    } else {
      if (timerId) clearInterval(timerId);
    }
    return () => {
      if (timerId) clearInterval(timerId);
    };
  }, [isWorking]);

  const renderRegistration = () => (
    <div className="max-w-xl mx-auto bg-white rounded-xl shadow-xl p-6 md:p-8 my-8">
      <ProgressBar currentStep={step} totalSteps={3} />
      
      {step === 1 && (
        <div className="animate-fadeIn space-y-4">
          <h2 className="text-2xl font-bold text-gray-800">Cadastro de Motorista</h2>
          <p className="text-sm text-gray-600 mb-4">Seus dados iniciais para contato.</p>
          
          <div>
            <label className="block text-sm font-medium text-gray-700">Nome Completo</label>
            <input required name="name" type="text" onChange={handleRegChange} className="mt-1 w-full p-3 border border-gray-300 rounded-lg focus:ring-brand-cyan focus:border-brand-cyan" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">E-mail</label>
            <input required name="email" type="email" onChange={handleRegChange} className="mt-1 w-full p-3 border border-gray-300 rounded-lg focus:ring-brand-cyan focus:border-brand-cyan" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">WhatsApp</label>
            <input required name="phone" type="tel" onChange={handleRegChange} className="mt-1 w-full p-3 border border-gray-300 rounded-lg focus:ring-brand-cyan focus:border-brand-cyan" placeholder="(55) 99999-9999" />
          </div>
          
          <div className="flex justify-end mt-6">
            <button 
              onClick={() => setStep(2)} 
              disabled={!regData.name || !regData.phone}
              className="bg-brand-dark text-white px-6 py-2 rounded-lg hover:bg-slate-800 disabled:opacity-50 transition-colors"
            >
              Próximo
            </button>
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="animate-fadeIn space-y-5">
          <h2 className="text-2xl font-bold text-gray-800">Veículo e Documentos</h2>
          <p className="text-sm text-gray-600">Precisamos validar seu veículo para instalação do equipamento.</p>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Modelo do Carro</label>
              <input required name="carModel" placeholder="Ex: Onix 2020" onChange={handleRegChange} className="mt-1 w-full p-3 border border-gray-300 rounded-lg" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Placa</label>
              <input required name="plate" placeholder="ABC-1234" onChange={handleRegChange} className="mt-1 w-full p-3 border border-gray-300 rounded-lg" />
            </div>
          </div>

          <div className="space-y-4 pt-2">
            {/* Upload CNH */}
            <div className={`border-2 border-dashed rounded-lg p-4 transition-colors ${cnhFile ? 'border-green-500 bg-green-50' : 'border-gray-300 hover:bg-gray-50'}`}>
              <label className="cursor-pointer flex flex-col items-center justify-center w-full h-full">
                <input type="file" className="hidden" accept="image/*,.pdf" onChange={(e) => handleFileChange(e, 'cnh')} />
                {cnhFile ? (
                   <div className="flex items-center text-green-700">
                     <CheckCircle size={24} className="mr-2" />
                     <span className="font-medium truncate max-w-xs">{cnhFile.name}</span>
                   </div>
                ) : (
                  <>
                    <FileText size={32} className="text-gray-400 mb-2" />
                    <span className="text-sm font-medium text-gray-700">Foto da CNH (Frente e Verso)</span>
                    <span className="text-xs text-gray-500 mt-1">Toque para enviar</span>
                  </>
                )}
              </label>
            </div>

            {/* Upload Veículo */}
            <div className={`border-2 border-dashed rounded-lg p-4 transition-colors ${carFile ? 'border-green-500 bg-green-50' : 'border-gray-300 hover:bg-gray-50'}`}>
              <label className="cursor-pointer flex flex-col items-center justify-center w-full h-full">
                <input type="file" className="hidden" accept="image/*" onChange={(e) => handleFileChange(e, 'car')} />
                {carFile ? (
                   <div className="flex items-center text-green-700">
                     <CheckCircle size={24} className="mr-2" />
                     <span className="font-medium truncate max-w-xs">{carFile.name}</span>
                   </div>
                ) : (
                  <>
                    <Camera size={32} className="text-gray-400 mb-2" />
                    <span className="text-sm font-medium text-gray-700">Foto do Veículo</span>
                    <span className="text-xs text-gray-500 mt-1">Lateral ou Traseira</span>
                  </>
                )}
              </label>
            </div>
          </div>

          <div className="flex justify-between mt-6">
            <button onClick={() => setStep(1)} className="text-gray-500 hover:text-gray-800">Voltar</button>
            <button 
              onClick={() => setStep(3)} 
              disabled={!cnhFile || !carFile || !regData.plate}
              className="bg-brand-dark text-white px-6 py-2 rounded-lg hover:bg-slate-800 disabled:opacity-50 transition-colors"
            >
              Enviar Cadastro
            </button>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="animate-fadeIn text-center space-y-6 py-4">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 rounded-full mb-2">
            <CheckCircle size={40} className="text-green-600" />
          </div>
          <h2 className="text-3xl font-bold text-gray-800">Cadastro Recebido!</h2>
          
          <div className="bg-blue-50 p-6 rounded-xl text-left space-y-3">
             <p className="text-gray-700">
               Obrigado, <strong>{regData.name}</strong>. Recebemos seus documentos com sucesso.
             </p>
             <p className="text-gray-700">
               Nossa equipe entrará em contato pelo WhatsApp <strong>{regData.phone}</strong> em breve para agendar a vistoria e a <span className="font-bold text-brand-dark">instalação da placa de LED</span> no seu veículo.
             </p>
          </div>

          <button 
            onClick={onLogout} 
            className="w-full bg-brand-cyan text-white text-lg font-bold py-3 rounded-lg shadow-lg hover:bg-cyan-600 transform active:scale-95 transition-all"
          >
            Voltar ao Início
          </button>
        </div>
      )}
    </div>
  );

  const renderDashboard = () => (
    <div className="max-w-md mx-auto space-y-6 px-4">
      {/* Stats Cards */}
      <div className="grid grid-cols-2 gap-4 mt-6">
        <div className="bg-white p-4 rounded-xl shadow-md flex flex-col items-center">
          <span className="text-gray-500 text-xs uppercase font-bold">Ganhos Hoje</span>
          <span className="text-2xl font-bold text-green-600 flex items-center">
            <DollarSign size={20} /> {stats.earnings.toFixed(2)}
          </span>
        </div>
        <div className="bg-white p-4 rounded-xl shadow-md flex flex-col items-center">
          <span className="text-gray-500 text-xs uppercase font-bold">Distância</span>
          <span className="text-2xl font-bold text-brand-dark flex items-center">
             {stats.km.toFixed(1)} <span className="text-sm ml-1 text-gray-400">km</span>
          </span>
        </div>
      </div>

      {/* Main Action */}
      <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
        <div className="bg-gray-100 p-4 border-b border-gray-200 flex justify-between items-center">
           <div className="flex items-center gap-2">
             <Car className="text-gray-600" />
             <span className="font-semibold text-gray-700">{regData.carModel || 'Veículo Modelo'}</span>
           </div>
           <div className={`w-3 h-3 rounded-full ${isWorking ? 'bg-green-500 animate-pulse' : 'bg-red-500'}`}></div>
        </div>
        
        <div className="p-8 flex flex-col items-center justify-center space-y-6">
          <div className="text-center">
            <p className="text-gray-500 mb-1">Status Atual</p>
            <h3 className={`text-2xl font-bold ${isWorking ? 'text-green-600' : 'text-gray-400'}`}>
              {isWorking ? 'EM TURNO' : 'OFFLINE'}
            </h3>
            {isWorking && <p className="text-sm text-gray-400 mt-2 flex items-center justify-center gap-1"><Clock size={14}/> {stats.time}</p>}
          </div>

          <button
            onClick={() => setIsWorking(!isWorking)}
            className={`
              w-48 h-48 rounded-full flex flex-col items-center justify-center border-8 shadow-2xl transition-all transform active:scale-95
              ${isWorking 
                ? 'border-red-100 bg-red-500 hover:bg-red-600 text-white' 
                : 'border-green-100 bg-brand-cyan hover:bg-cyan-600 text-white'
              }
            `}
          >
            {isWorking ? <Square size={48} fill="currentColor" /> : <Play size={48} fill="currentColor" className="ml-2"/>}
            <span className="mt-2 font-bold uppercase tracking-widest">
              {isWorking ? 'ENCERRAR' : 'INICIAR'}
            </span>
          </button>
        </div>
        
        {/* Fake Map Visualization */}
        <div className="h-32 bg-slate-200 relative overflow-hidden flex items-center justify-center">
           <MapPin className="text-brand-dark absolute z-10 animate-bounce" />
           <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle,_var(--tw-gradient-stops))] from-brand-cyan to-transparent"></div>
           <p className="text-xs text-gray-500 z-10 mt-12 font-mono">RASTREAMENTO GPS ATIVO</p>
        </div>
      </div>

      <button onClick={onLogout} className="w-full text-gray-500 py-4 text-sm hover:text-red-500">Sair da conta</button>
    </div>
  );

  return isRegistered ? renderDashboard() : renderRegistration();
};