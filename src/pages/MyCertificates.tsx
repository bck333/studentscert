import React, { useState, useMemo } from 'react';
import { useLocation } from 'react-router-dom';
import { Award, User, Building, Calendar, Edit, MessageSquare } from 'lucide-react';
import FilterBar from '../components/UI/FilterBar';
import StatusBadge from '../components/UI/StatusBadge';
import { certificates as mockCertificates } from '../utils/mockData';
import { FilterOptions } from '../types';
import { format, isToday, isThisWeek, isThisMonth } from 'date-fns';
import { useAuth } from '../context/AuthContext';

const MyCertificates: React.FC = () => {
  const { user } = useAuth();
  const location = useLocation();
  const initialStatus = location.state?.filterStatus;
  
  const [filters, setFilters] = useState<FilterOptions>({
    dateRange: 'month',
    status: initialStatus
  });
  
  const [updatingStatus, setUpdatingStatus] = useState<string | null>(null);

  const myCertificates = useMemo(() => {
    let filtered = mockCertificates.filter(cert => cert.assignedTo === user?.id);

    // Filter by date range
    filtered = filtered.filter(cert => {
      switch (filters.dateRange) {
        case 'day':
          return isToday(cert.requestDate);
        case 'week':
          return isThisWeek(cert.requestDate);
        case 'month':
          return isThisMonth(cert.requestDate);
        default:
          return true;
      }
    });

    // Filter by status
    if (filters.status) {
      filtered = filtered.filter(cert => cert.status === filters.status);
    }

    return filtered;
  }, [user, filters]);

  const handleStatusUpdate = (certificateId: string, newStatus: 'pending' | 'processing' | 'completed' | 'rejected') => {
    setUpdatingStatus(certificateId);
    // Simulate API call
    setTimeout(() => {
      // Here you would update the actual data
      setUpdatingStatus(null);
      alert(`Certificate ${certificateId} status updated to ${newStatus}`);
    }, 1000);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">My Certificates</h1>
        <p className="text-gray-600">Manage certificates assigned to you</p>
      </div>

      <FilterBar
        filters={filters}
        onFiltersChange={setFilters}
        showCategoryFilter={true}
      />

      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900">
            Assigned Certificates ({myCertificates.length})
          </h2>
        </div>

        <div className="divide-y divide-gray-200">
          {myCertificates.map((cert) => (
            <div key={cert.id} className="p-6 hover:bg-gray-50 transition-colors">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-4 mb-3">
                    <div className="flex items-center space-x-2">
                      <Award className="w-5 h-5 text-blue-600" />
                      <span className="font-semibold text-lg text-gray-900">{cert.certificateId}</span>
                    </div>
                    <StatusBadge status={cert.status} />
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                    <div className="flex items-center space-x-2">
                      <User className="w-4 h-4 text-gray-500" />
                      <div>
                        <p className="text-sm text-gray-500">Student</p>
                        <p className="font-medium text-gray-900">{cert.studentName}</p>
                        <p className="text-xs text-gray-600">{cert.studentId}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <Building className="w-4 h-4 text-gray-500" />
                      <div>
                        <p className="text-sm text-gray-500">College</p>
                        <p className="font-medium text-gray-900">{cert.collegeName}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <Calendar className="w-4 h-4 text-gray-500" />
                      <div>
                        <p className="text-sm text-gray-500">Request Date</p>
                        <p className="font-medium text-gray-900">{format(cert.requestDate, 'MMM dd, yyyy')}</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="mb-4">
                    <p className="text-sm text-gray-500 mb-1">Category & Purpose</p>
                    <p className="font-medium text-gray-900">{cert.category}</p>
                    <p className="text-sm text-gray-600">{cert.purpose}</p>
                  </div>
                  
                  {cert.remarks && (
                    <div className="mb-4">
                      <div className="flex items-start space-x-2">
                        <MessageSquare className="w-4 h-4 text-yellow-600 mt-0.5" />
                        <div>
                          <p className="text-sm text-gray-500">Remarks</p>
                          <p className="text-sm text-gray-700">{cert.remarks}</p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
                
                <div className="ml-6">
                  <div className="flex flex-col space-y-2">
                    {cert.status === 'pending' && (
                      <button
                        onClick={() => handleStatusUpdate(cert.id, 'processing')}
                        disabled={updatingStatus === cert.id}
                        className="px-4 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 disabled:opacity-50 transition-colors"
                      >
                        Start Processing
                      </button>
                    )}
                    
                    {cert.status === 'processing' && (
                      <>
                        <button
                          onClick={() => handleStatusUpdate(cert.id, 'completed')}
                          disabled={updatingStatus === cert.id}
                          className="px-4 py-2 bg-green-600 text-white text-sm rounded-lg hover:bg-green-700 disabled:opacity-50 transition-colors"
                        >
                          Mark Complete
                        </button>
                        <button
                          onClick={() => handleStatusUpdate(cert.id, 'rejected')}
                          disabled={updatingStatus === cert.id}
                          className="px-4 py-2 bg-red-600 text-white text-sm rounded-lg hover:bg-red-700 disabled:opacity-50 transition-colors"
                        >
                          Reject
                        </button>
                      </>
                    )}
                    
                    {(cert.status === 'completed' || cert.status === 'rejected') && (
                      <button
                        onClick={() => handleStatusUpdate(cert.id, 'processing')}
                        disabled={updatingStatus === cert.id}
                        className="px-4 py-2 bg-yellow-600 text-white text-sm rounded-lg hover:bg-yellow-700 disabled:opacity-50 transition-colors"
                      >
                        Reopen
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {myCertificates.length === 0 && (
          <div className="text-center py-12 text-gray-500">
            <Award className="w-12 h-12 mx-auto text-gray-300 mb-4" />
            <p>No certificates assigned to you matching your criteria.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default MyCertificates;