export enum UserRole {
  ADVERTISER = 'advertiser',
  DRIVER = 'driver',
  ADMIN = 'admin',
  NONE = 'none'
}

export enum CampaignDuration {
  WEEKLY = 'weekly',
  BIWEEKLY = 'biweekly',
  MONTHLY = 'monthly'
}

export interface CampaignData {
  id?: string;
  campaignName: string;
  companyName: string;
  email: string;
  phone: string;
  document?: string; // CPF/CNPJ
  duration: CampaignDuration;
  observations: string;
  creativeFile: File | null;
  creativePreviewUrl: string | null;
  status: 'draft' | 'pending_payment' | 'paid' | 'active' | 'rejected';
  price: number;
}

export interface DriverData {
  id?: string;
  name: string;
  email: string;
  phone: string;
  plate: string;
  carModel: string;
  isActive: boolean;
  currentTurn?: {
    startTime: number;
    km: number;
  }
}
