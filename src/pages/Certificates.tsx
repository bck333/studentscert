import React, { useState, useMemo } from 'react';
import { useLocation } from 'react-router-dom';
import { Award, User, Building, Calendar, Eye, Edit } from 'lucide-react';
import FilterBar from '../components/UI/FilterBar';
import StatusBadge from '../components/UI/StatusBadge';
import { certificates as mockCertificates } from '../utils/mockData';
import { FilterOptions } from '../types';
import { format, isToday, isThisWeek, isThisMonth } from 'date-fns';

const Certificates: React.FC = () => {
  const location = useLocation();
  const initialStatus = location.state?.filterStatus;
  
  const [filters, setFilters] = useState<FilterOptions>({
    dateRange: 'month',
    status: initialStatus
  });
  
  const [selectedCertificate, setSelectedCertificate] = useState<string | null>(null);

  const filteredCertificates = useMemo(() => {
    let filtered = mockCertificates;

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

    // Filter by college
    if (filters.college) {
      filtered = filtered.filter(cert => cert.collegeId === filters.college);
    }

    // Filter by category
    if (filters.category) {
      filtered = filtered.filter(cert => cert.categoryId === filters.category);
    }

    return filtered;
  }, [filters]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">All Certificates</h1>
        <p className="text-gray-600">Manage and track all certificate requests</p>
      </div>

      <FilterBar
        filters={filters}
        onFiltersChange={setFilters}
        showCollegeFilter={true}
        showCategoryFilter={true}
      />

      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-gray-900">
              Certificate Requests ({filteredCertificates.length})
            </h2>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Certificate Details
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Student
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  College
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Assigned To
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Date
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredCertificates.map((cert) => (
                <tr key={cert.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4">
                    <div>
                      <div className="flex items-center space-x-2">
                        <Award className="w-4 h-4 text-blue-600" />
                        <span className="font-medium text-gray-900">{cert.certificateId}</span>
                      </div>
                      <p className="text-sm text-gray-600">{cert.category}</p>
                      <p className="text-xs text-gray-500">{cert.purpose}</p>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-2">
                      <User className="w-4 h-4 text-gray-600" />
                      <div>
                        <p className="font-medium text-gray-900">{cert.studentName}</p>
                        <p className="text-sm text-gray-600">{cert.studentId}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-2">
                      <Building className="w-4 h-4 text-gray-600" />
                      <span className="text-sm text-gray-900">{cert.collegeName}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm text-gray-900">
                      {cert.assignedToName || 'Unassigned'}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <StatusBadge status={cert.status} />
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-2">
                      <Calendar className="w-4 h-4 text-gray-600" />
                      <span className="text-sm text-gray-900">
                        {format(cert.requestDate, 'MMM dd, yyyy')}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-2">
                      <button 
                        className="p-1 text-blue-600 hover:text-blue-800 hover:bg-blue-100 rounded transition-colors"
                        title="View Details"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      <button 
                        className="p-1 text-green-600 hover:text-green-800 hover:bg-green-100 rounded transition-colors"
                        title="Edit"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          
          {filteredCertificates.length === 0 && (
            <div className="text-center py-12 text-gray-500">
              <Award className="w-12 h-12 mx-auto text-gray-300 mb-4" />
              <p>No certificates found matching your criteria.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Certificates;