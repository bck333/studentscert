import { College, Employee, CertificateCategory, Certificate } from '../types';

export const colleges: College[] = [
  {
    id: '1',
    name: 'St. Johns College of Engineering',
    code: 'SJCE',
    address: '123 Academic Street, University Town',
    createdAt: new Date('2023-01-15')
  },
  {
    id: '2',
    name: 'Government College of Technology',
    code: 'GCT',
    address: '456 Tech Avenue, Education City',
    createdAt: new Date('2023-02-20')
  },
  {
    id: '3',
    name: 'Metropolitan Institute of Technology',
    code: 'MIT',
    address: '789 Innovation Drive, Tech Hub',
    createdAt: new Date('2023-03-10')
  }
];

export const employees: Employee[] = [
  {
    id: '1',
    name: 'Sarah Employee',
    email: 'employee@college.edu',
    collegeId: '1',
    collegeName: 'St. Johns College of Engineering',
    isActive: true,
    createdAt: new Date('2023-05-15')
  },
  {
    id: '2',
    name: 'Mike Wilson',
    email: 'employee2@college.edu',
    collegeId: '2',
    collegeName: 'Government College of Technology',
    isActive: true,
    createdAt: new Date('2023-06-20')
  },
  {
    id: '3',
    name: 'Emma Davis',
    email: 'emma@college.edu',
    collegeId: '1',
    collegeName: 'St. Johns College of Engineering',
    isActive: true,
    createdAt: new Date('2023-07-10')
  }
];

export const certificateCategories: CertificateCategory[] = [
  {
    id: '1',
    name: 'Marks Memo',
    description: 'Official transcript of student marks',
    isActive: true
  },
  {
    id: '2',
    name: 'Migration Certificate',
    description: 'Certificate for student transfer to other institutions',
    isActive: true
  },
  {
    id: '3',
    name: 'Degree Certificate',
    description: 'Official degree completion certificate',
    isActive: true
  },
  {
    id: '4',
    name: 'Conduct Certificate',
    description: 'Certificate of student conduct and behavior',
    isActive: true
  },
  {
    id: '5',
    name: 'Bonafide Certificate',
    description: 'Certificate confirming student enrollment',
    isActive: true
  }
];

export const certificates: Certificate[] = [
  {
    id: '1',
    certificateId: 'SJCE001',
    studentName: 'Alice Johnson',
    studentId: 'STU001',
    category: 'Marks Memo',
    categoryId: '1',
    collegeId: '1',
    collegeName: 'St. Johns College of Engineering',
    purpose: 'Job Application',
    status: 'pending',
    assignedTo: '1',
    assignedToName: 'Sarah Employee',
    requestDate: new Date('2025-01-15'),
    updatedAt: new Date('2025-01-15')
  },
  {
    id: '2',
    certificateId: 'SJCE002',
    studentName: 'Bob Smith',
    studentId: 'STU002',
    category: 'Migration Certificate',
    categoryId: '2',
    collegeId: '1',
    collegeName: 'St. Johns College of Engineering',
    purpose: 'University Transfer',
    status: 'processing',
    assignedTo: '1',
    assignedToName: 'Sarah Employee',
    requestDate: new Date('2025-01-10'),
    updatedAt: new Date('2025-01-16')
  },
  {
    id: '3',
    certificateId: 'GCT001',
    studentName: 'Carol Williams',
    studentId: 'STU003',
    category: 'Degree Certificate',
    categoryId: '3',
    collegeId: '2',
    collegeName: 'Government College of Technology',
    purpose: 'Employment Verification',
    status: 'completed',
    assignedTo: '2',
    assignedToName: 'Mike Wilson',
    requestDate: new Date('2025-01-05'),
    updatedAt: new Date('2025-01-14'),
    completedAt: new Date('2025-01-14')
  },
  {
    id: '4',
    certificateId: 'SJCE003',
    studentName: 'David Brown',
    studentId: 'STU004',
    category: 'Conduct Certificate',
    categoryId: '4',
    collegeId: '1',
    collegeName: 'St. Johns College of Engineering',
    purpose: 'Scholarship Application',
    status: 'rejected',
    assignedTo: '3',
    assignedToName: 'Emma Davis',
    requestDate: new Date('2025-01-12'),
    updatedAt: new Date('2025-01-17'),
    remarks: 'Incomplete documentation provided'
  },
  {
    id: '5',
    certificateId: 'GCT002',
    studentName: 'Eva Martinez',
    studentId: 'STU005',
    category: 'Bonafide Certificate',
    categoryId: '5',
    collegeId: '2',
    collegeName: 'Government College of Technology',
    purpose: 'Bank Loan Application',
    status: 'pending',
    assignedTo: '2',
    assignedToName: 'Mike Wilson',
    requestDate: new Date('2025-01-18'),
    updatedAt: new Date('2025-01-18')
  },
  {
    id: '6',
    certificateId: 'SJCE004',
    studentName: 'Frank Wilson',
    studentId: 'STU006',
    category: 'Marks Memo',
    categoryId: '1',
    collegeId: '1',
    collegeName: 'St. Johns College of Engineering',
    purpose: 'Higher Studies',
    status: 'processing',
    assignedTo: '1',
    assignedToName: 'Sarah Employee',
    requestDate: new Date('2025-01-16'),
    updatedAt: new Date('2025-01-18')
  }
];

export const generateCertificateId = (collegeCode: string): string => {
  const timestamp = Date.now().toString().slice(-5);
  return `${collegeCode}${timestamp}`;
};