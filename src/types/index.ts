
export interface Worker {
  name: string;
  phone: string;
  platform: string;   
  zone: string;       
  upi: string;        
}


export interface Payout {
  id: number;
  event: string;     
  zone: string;
  amount: number;     
  date: string;         
  hrs: number;          
  rate: number;         
  trigger: string;      
}


export interface TrustFactor {
  label: string;
  score: number;  
  color: string;  
}


export type TabId = 'home' | 'coverage' | 'payouts' | 'simulator' | 'trust';