
export enum ActivityStatus {
  COMPLETED = 'Concluído',
  IN_PROGRESS = 'Em Andamento',
  PENDING = 'Pendente'
}

export interface Activity {
  id: string;
  company: string;
  sector: string;
  description: string;
  estimatedTime: string;
  workedTime: string;
  status: ActivityStatus;
  observations: string;
  date: string;
}

export interface CompanyInfoState {
  name: string;
  cnpj: string;
  taxRegime: string;
  level: string;
}

export interface Client {
  id: string;
  name: string;
  cnpj: string;
  taxRegime: string;
  level: string;
  contactEmail?: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'user';
  status: 'active' | 'inactive';
  lastLogin?: string;
}
