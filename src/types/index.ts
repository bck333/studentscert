export interface User {
  id: string;
  email: string;
  name: string;
  role: 'admin' | 'employee';
  collegeId?: string;
  isActive: boolean;
}

export interface College {
  id: string;
  name: string;
  code: string;
  address: string;
  createdAt: Date;
}

export interface Employee {
  id: string;
  name: string;
  email: string;
  collegeId: string;
  collegeName: string;
  isActive: boolean;
  createdAt: Date;
}

export interface CertificateCategory {
  id: string;
  name: string;
  description: string;
  isActive: boolean;
}

export interface Certificate {
  id: string;
  certificateId: string; // Generated ID like ABC12345
  studentName: string;
  studentId: string;
  category: string;
  categoryId: string;
  collegeId: string;
  collegeName: string;
  purpose: string;
  status: 'pending' | 'processing' | 'completed' | 'rejected';
  assignedTo?: string;
  assignedToName?: string;
  requestDate: Date;
  updatedAt: Date;
  completedAt?: Date;
  remarks?: string;
}

export interface DashboardStats {
  total: number;
  pending: number;
  processing: number;
  completed: number;
  rejected: number;
}

export interface FilterOptions {
  dateRange: 'day' | 'week' | 'month';
  status?: string;
  college?: string;
  category?: string;
}