import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Award, Clock, CheckCircle, XCircle, FileText } from 'lucide-react';
import StatsCard from '../components/UI/StatsCard';
import FilterBar from '../components/UI/FilterBar';
import { useAuth } from '../context/AuthContext';
import { certificates as mockCertificates } from '../utils/mockData';
import { FilterOptions, DashboardStats } from '../types';
import { format, isToday, isThisWeek, isThisMonth } from 'date-fns';

const Dashboard: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [filters, setFilters] = useState<FilterOptions>({
    dateRange: 'month'
  });

  const filteredCertificates = useMemo(() => {
    let filtered = mockCertificates;

    // Filter by user role
    if (user?.role === 'employee') {
      filtered = filtered.filter(cert => cert.assignedTo === user.id);
    }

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

    return filtered;
  }, [user, filters]);

  const stats: DashboardStats = useMemo(() => {
    const total = filteredCertificates.length;
    const pending = filteredCertificates.filter(c => c.status === 'pending').length;
    const processing = filteredCertificates.filter(c => c.status === 'processing').length;
    const completed = filteredCertificates.filter(c => c.status === 'completed').length;
    const rejected = filteredCertificates.filter(c => c.status === 'rejected').length;

    return { total, pending, processing, completed, rejected };
  }, [filteredCertificates]);

  const handleStatCardClick = (status?: string) => {
    if (user?.role === 'admin') {
      navigate('/certificates', { state: { filterStatus: status } });
    } else {
      navigate('/my-certificates', { state: { filterStatus: status } });
    }
  };

  const recentCertificates = filteredCertificates.slice(0, 5);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Welcome back, {user?.name}!
        </h1>
        <p className="text-gray-600">
          Here's what's happening with your certificates today.
        </p>
      </div>

      <FilterBar
        filters={filters}
        onFiltersChange={setFilters}
        showCollegeFilter={user?.role === 'admin'}
        showCategoryFilter={true}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
        <StatsCard
          title="Total Certificates"
          value={stats.total}
          icon={FileText}
          color="gray"
          onClick={() => handleStatCardClick()}
        />
        <StatsCard
          title="Pending"
          value={stats.pending}
          icon={Clock}
          color="yellow"
          onClick={() => handleStatCardClick('pending')}
        />
        <StatsCard
          title="Processing"
          value={stats.processing}
          icon={Award}
          color="blue"
          onClick={() => handleStatCardClick('processing')}
        />
        <StatsCard
          title="Completed"
          value={stats.completed}
          icon={CheckCircle}
          color="green"
          onClick={() => handleStatCardClick('completed')}
        />
        <StatsCard
          title="Rejected"
          value={stats.rejected}
          icon={XCircle}
          color="red"
          onClick={() => handleStatCardClick('rejected')}
        />
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900">Recent Certificates</h2>
        </div>
        <div className="p-6">
          {recentCertificates.length > 0 ? (
            <div className="space-y-4">
              {recentCertificates.map((cert) => (
                <div key={cert.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                  <div className="flex-1">
                    <div className="flex items-center space-x-4">
                      <div>
                        <h3 className="font-medium text-gray-900">{cert.certificateId}</h3>
                        <p className="text-sm text-gray-600">{cert.studentName} - {cert.category}</p>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      cert.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                      cert.status === 'processing' ? 'bg-blue-100 text-blue-800' :
                      cert.status === 'completed' ? 'bg-green-100 text-green-800' :
                      'bg-red-100 text-red-800'
                    }`}>
                      {cert.status.charAt(0).toUpperCase() + cert.status.slice(1)}
                    </span>
                    <span className="text-sm text-gray-500">
                      {format(cert.requestDate, 'MMM dd, yyyy')}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8 text-gray-500">
              No certificates found for the selected filters.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;