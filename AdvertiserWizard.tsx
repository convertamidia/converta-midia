import React, { useState, useEffect } from 'react';
import { CampaignData, CampaignDuration } from '../types';
import { ProgressBar } from '../components/ui/ProgressBar';
import { Upload, CheckCircle, Smartphone, CreditCard, AlertTriangle, ArrowRight, ArrowLeft } from 'lucide-react';

interface Props {
  onComplete: () => void;
}

const DECEMBER_PROMO_ENABLED = true;

const PRICES = {
  [CampaignDuration.WEEKLY]: 180,
  [CampaignDuration.BIWEEKLY]: 320,
  [CampaignDuration.MONTHLY]: 560, // Discounted price
};

const BASE_PRICES = {
  [CampaignDuration.WEEKLY]: 180,
  [CampaignDuration.BIWEEKLY]: 320,
  [CampaignDuration.MONTHLY]: 800, // Regular price
};

export const AdvertiserWizard: React.FC<Props> = ({ onComplete }) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<CampaignData>({
    campaignName: '',
    companyName: '',
    email: '',
    phone: '',
    document: '',
    duration: CampaignDuration.MONTHLY,
    observations: '',
    creativeFile: null,
    creativePreviewUrl: null,
    status: 'draft',
    price: PRICES[CampaignDuration.MONTHLY]
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleDurationChange = (duration: CampaignDuration) => {
    setFormData(prev => ({
      ...prev,
      duration,
      price: DECEMBER_PROMO_ENABLED ? PRICES[duration] : BASE_PRICES[duration]
    }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const url = URL.createObjectURL(file);
      setFormData(prev => ({
        ...prev,
        creativeFile: file,
        creativePreviewUrl: url
      }));
    }
  };

  const nextStep = () => setStep(prev => Math.min(prev + 1, 5));
  const prevStep = () => setStep(prev => Math.max(prev - 1, 1));

  // Step 1: Data
  const renderStep1 = () => (
    <div className="space-y-4 animate-fadeIn">
      <h2 className="text-2xl font-bold text-gray-800">Dados da Campanha</h2>
      <p className="text-gray-600 text-sm">Informações básicas para contato e faturamento.</p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">Nome da Campanha</label>
          <input 
            type="text" 
            name="campaignName"
            value={formData.campaignName}
            onChange={handleInputChange}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm border p-2 focus:ring-brand-cyan focus:border-brand-cyan"
            placeholder="Ex: Promoção de Natal"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Empresa / Anunciante *</label>
          <input 
            required
            type="text" 
            name="companyName"
            value={formData.companyName}
            onChange={handleInputChange}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm border p-2"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">WhatsApp *</label>
          <input 
            required
            type="tel" 
            name="phone"
            value={formData.phone}
            onChange={handleInputChange}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm border p-2"
            placeholder="(55) 99999-9999"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">E-mail *</label>
          <input 
            required
            type="email" 
            name="email"
            value={formData.email}
            onChange={handleInputChange}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm border p-2"
          />
        </div>
      </div>
      
      <div className="mt-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">Período de Veiculação</label>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {[CampaignDuration.WEEKLY, CampaignDuration.BIWEEKLY, CampaignDuration.MONTHLY].map((d) => (
            <div 
              key={d}
              onClick={() => handleDurationChange(d)}
              className={`
                cursor-pointer border-2 rounded-lg p-4 flex flex-col items-center justify-center transition-all
                ${formData.duration === d ? 'border-brand-cyan bg-cyan-50' : 'border-gray-200 hover:border-brand-cyan'}
                ${d === CampaignDuration.MONTHLY ? 'relative overflow-hidden' : ''}
              `}
            >
              {d === CampaignDuration.MONTHLY && (
                <div className="absolute top-0 right-0 bg-yellow-400 text-xs font-bold px-2 py-0.5 rounded-bl">
                  MELHOR VALOR
                </div>
              )}
              <span className="font-semibold text-gray-900 capitalize">
                {d === 'weekly' ? 'Semanal' : d === 'biweekly' ? 'Quinzenal' : 'Mensal'}
              </span>
              <span className="text-xl font-bold text-brand-cyan mt-1">
                R$ {PRICES[d]}
              </span>
              {d === CampaignDuration.MONTHLY && DECEMBER_PROMO_ENABLED && (
                <span className="text-xs text-green-600 font-medium mt-1">Economize R$ 240 (30%)</span>
              )}
            </div>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700">Observações</label>
        <textarea 
          name="observations"
          value={formData.observations}
          onChange={handleInputChange}
          maxLength={250}
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm border p-2 h-20"
          placeholder="Ex: Preferência por áreas centrais..."
        />
      </div>
    </div>
  );

  // Step 2: Upload
  const renderStep2 = () => (
    <div className="space-y-6 animate-fadeIn">
       <h2 className="text-2xl font-bold text-gray-800">Upload do Criativo</h2>
       <p className="text-gray-600 text-sm">A imagem ou vídeo que aparecerá nas placas de LED.</p>

       <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:bg-gray-50 transition-colors relative">
          <input 
            type="file" 
            accept="image/png, image/jpeg, video/mp4"
            onChange={handleFileChange}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          />
          <div className="flex flex-col items-center">
            <Upload size={48} className="text-gray-400 mb-2" />
            <p className="font-medium text-gray-700">Toque para selecionar arquivo</p>
            <p className="text-xs text-gray-500 mt-1">JPG, PNG ou MP4 (Máx 30s)</p>
            <p className="text-xs text-gray-500">Recomendado: 192px x 64px</p>
          </div>
       </div>

       {formData.creativePreviewUrl && (
         <div className="mt-6">
            <h3 className="text-sm font-medium text-gray-700 mb-2">Pré-visualização (Simulação LED)</h3>
            <div className="w-full bg-black p-2 rounded-lg shadow-lg">
              {/* Aspect ratio hack for LED board simulation */}
              <div className="relative w-full aspect-[3/1] bg-black overflow-hidden flex items-center justify-center border border-gray-800">
                {formData.creativeFile?.type.startsWith('video') ? (
                  <video src={formData.creativePreviewUrl} autoPlay loop muted className="w-full h-full object-cover" />
                ) : (
                  <img src={formData.creativePreviewUrl} alt="Preview" className="w-full h-full object-fill" />
                )}
                
                {/* Scanline effect overlay */}
                <div className="absolute inset-0 bg-[url('data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAADCAYAAABS3WWCAAAAE0lEQVQIW2P8////BwYGBgYGhgAAHwIC/x6VwAAAAABJRU5ErkJggg==')] opacity-30 pointer-events-none"></div>
              </div>
            </div>
            <p className="text-xs text-center mt-2 text-gray-500">O conteúdo será adaptado para a matriz de LED.</p>
         </div>
       )}
    </div>
  );

  // Step 3: Review
  const renderStep3 = () => (
    <div className="space-y-6 animate-fadeIn">
      <h2 className="text-2xl font-bold text-gray-800">Revisão</h2>
      
      <div className="bg-gray-50 p-4 rounded-lg space-y-3">
        <div className="flex justify-between">
          <span className="text-gray-600">Empresa:</span>
          <span className="font-medium">{formData.companyName}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-600">Plano:</span>
          <span className="font-medium capitalize">{formData.duration}</span>
        </div>
        <div className="flex justify-between items-center border-t border-gray-200 pt-3">
          <span className="text-gray-800 font-bold">Total:</span>
          <span className="text-2xl font-bold text-brand-cyan">R$ {formData.price},00</span>
        </div>
      </div>

      <div className="flex items-start gap-3 p-4 bg-blue-50 text-blue-800 rounded-lg text-sm">
        <AlertTriangle size={20} className="shrink-0" />
        <p>A veiculação ocorrerá por toda Santa Maria (RS). Nós definimos horários e rotas para otimizar o impacto.</p>
      </div>

      <label className="flex items-center gap-3 p-2 cursor-pointer">
        <input type="checkbox" className="w-5 h-5 text-brand-cyan rounded focus:ring-brand-cyan" />
        <span className="text-sm text-gray-700">Concordo com os termos e confirmo a autoria do criativo.</span>
      </label>
    </div>
  );

  // Step 4: Payment
  const renderStep4 = () => {
    const whatsappMessage = encodeURIComponent(
      `Olá! Gostaria de confirmar minha campanha: *${formData.campaignName}* (${formData.duration}). Valor: R$${formData.price}. Aguardo instruções.`
    );
    const whatsappLink = `https://wa.me/555596308187?text=${whatsappMessage}`;

    return (
      <div className="space-y-6 animate-fadeIn">
        <h2 className="text-2xl font-bold text-gray-800">Pagamento</h2>
        <p className="text-gray-600 mb-4">Para iniciar a veiculação em até 1h, escolha abaixo:</p>

        <button 
          onClick={nextStep}
          className="w-full bg-brand-cyan hover:bg-cyan-600 text-white p-4 rounded-lg flex items-center justify-between shadow-md transition-all group"
        >
          <div className="flex items-center gap-3">
            <CreditCard size={24} />
            <div className="text-left">
              <span className="block font-bold">Pagar Agora (Online)</span>
              <span className="text-xs opacity-90">Cartão, PIX ou Boleto</span>
            </div>
          </div>
          <ArrowRight className="group-hover:translate-x-1 transition-transform" />
        </button>

        <div className="relative flex py-2 items-center">
          <div className="flex-grow border-t border-gray-300"></div>
          <span className="flex-shrink-0 mx-4 text-gray-400 text-sm">OU</span>
          <div className="flex-grow border-t border-gray-300"></div>
        </div>

        <a 
          href={whatsappLink}
          target="_blank"
          rel="noreferrer"
          onClick={() => {
             // Simulate finishing the flow via WhatsApp
             setTimeout(() => setStep(5), 1000); 
          }}
          className="w-full bg-green-500 hover:bg-green-600 text-white p-4 rounded-lg flex items-center justify-between shadow-md transition-all group"
        >
          <div className="flex items-center gap-3">
            <Smartphone size={24} />
            <div className="text-left">
              <span className="block font-bold">Falar no WhatsApp</span>
              <span className="text-xs opacity-90">Tire dúvidas e pague diretamente</span>
            </div>
          </div>
          <ArrowRight className="group-hover:translate-x-1 transition-transform" />
        </a>
      </div>
    );
  };

  // Step 5: Success
  const renderStep5 = () => (
    <div className="text-center py-10 animate-fadeIn">
      <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 rounded-full mb-6">
        <CheckCircle size={40} className="text-green-600" />
      </div>
      <h2 className="text-2xl font-bold text-gray-800 mb-2">Solicitação Recebida!</h2>
      <p className="text-gray-600 mb-6">
        Seu pedido foi registrado. <br/>
        <span className="font-semibold text-brand-cyan">Veiculação prevista: em até 1 hora</span> após confirmação do pagamento.
      </p>
      <div className="bg-gray-100 p-4 rounded-lg inline-block text-left text-sm text-gray-700 max-w-sm">
        <p><strong>Campanha:</strong> {formData.campaignName}</p>
        <p><strong>Valor:</strong> R$ {formData.price},00</p>
        <p className="mt-2 text-xs text-gray-500">Nossa equipe entrará em contato pelo WhatsApp cadastrado.</p>
      </div>
      <div className="mt-8">
        <button onClick={onComplete} className="text-brand-cyan font-medium hover:underline">
          Voltar ao início
        </button>
      </div>
    </div>
  );

  return (
    <div className="max-w-2xl mx-auto bg-white rounded-xl shadow-xl p-6 md:p-8 my-8">
      {step < 5 && <ProgressBar currentStep={step} totalSteps={4} />}
      
      <div className="min-h-[400px]">
        {step === 1 && renderStep1()}
        {step === 2 && renderStep2()}
        {step === 3 && renderStep3()}
        {step === 4 && renderStep4()}
        {step === 5 && renderStep5()}
      </div>

      <div className="mt-8 flex justify-between">
        {step > 1 && step < 5 && (
          <button 
            onClick={prevStep}
            className="flex items-center text-gray-500 hover:text-gray-800 transition-colors"
          >
            <ArrowLeft size={16} className="mr-2" /> Voltar
          </button>
        )}
        
        {step < 4 && (
          <button 
            onClick={nextStep}
            disabled={
               (step === 1 && (!formData.companyName || !formData.phone)) ||
               (step === 2 && !formData.creativeFile)
            }
            className="ml-auto bg-brand-dark text-white px-6 py-2.5 rounded-lg hover:bg-slate-800 disabled:opacity-50 disabled:cursor-not-allowed flex items-center shadow-lg transform active:scale-95 transition-all"
          >
            Continuar <ArrowRight size={16} className="ml-2" />
          </button>
        )}
      </div>
    </div>
  );
};