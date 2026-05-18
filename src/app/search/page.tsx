'use client';

import React, { useState, useMemo } from 'react';
import { Sidebar } from '@/components/Sidebar';
import { Search, Filter, Calendar, Factory, User, Hash, ChevronRight, FileText, CheckCircle2, AlertCircle, Clock } from 'lucide-react';
import { getDocuments } from '@/lib/storage';
import { OperationalDocument } from '@/types';
import { cn, formatDate } from '@/lib/utils';
import Link from 'next/link';

export default function SearchPage() {
  const [documents, setDocuments] = useState<OperationalDocument[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterShift, setFilterShift] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');

  React.useEffect(() => {
    setDocuments(getDocuments());
  }, []);

  const filteredDocs = useMemo(() => {
    return documents.filter((doc) => {
      const data = doc.extractedData || {};
      const matchesSearch = 
        doc.fileName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        data.workOrderNumber?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        data.employeeNumber?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        data.machineNumber?.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesShift = filterShift === 'all' || data.shift === filterShift;
      const matchesStatus = filterStatus === 'all' || doc.status === filterStatus;

      return matchesSearch && matchesShift && matchesStatus;
    });
  }, [documents, searchTerm, filterShift, filterStatus]);

  const statusIcons = {
    pending: { icon: Clock, color: 'text-slate-400' },
    processing: { icon: Clock, color: 'text-blue-500' },
    completed: { icon: CheckCircle2, color: 'text-green-500' },
    reviewed: { icon: CheckCircle2, color: 'text-blue-600' },
    failed: { icon: AlertCircle, color: 'text-red-500' },
  };

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar />
      
      <main className="flex-1 flex flex-col min-w-0 bg-slate-50 overflow-auto">
        <header className="h-16 flex items-center justify-between px-8 bg-white border-b border-slate-200 flex-shrink-0">
          <div className="flex items-center gap-2">
            <Search className="h-5 w-5 text-slate-400" />
            <h1 className="text-lg font-bold text-slate-900">Advanced Search</h1>
          </div>
        </header>

        <div className="flex-1 p-8">
          <div className="max-w-6xl mx-auto space-y-6">
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-blue-500" />
                <input 
                  type="text"
                  placeholder="Search by filename, work order, employee, or machine..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 bg-white border-2 border-slate-100 rounded-xl focus:border-blue-500 focus:bg-white outline-none transition-all text-sm text-slate-900 placeholder:text-slate-400 shadow-sm"
                />
              </div>
              
              <div className="flex flex-wrap gap-4 items-center">
                <div className="flex items-center gap-2 px-3 py-1.5 bg-slate-100 rounded-lg">
                  <Filter className="h-4 w-4 text-slate-600" />
                  <span className="text-[10px] font-black text-slate-600 uppercase tracking-wider">Filters</span>
                </div>
                
                <select 
                  value={filterShift}
                  onChange={(e) => setFilterShift(e.target.value)}
                  className="text-xs font-bold bg-white border-2 border-slate-100 text-slate-700 rounded-lg px-4 py-2 outline-none focus:border-blue-500 hover:border-slate-200 transition-colors cursor-pointer shadow-sm"
                >
                  <option value="all">All Shifts</option>
                  <option value="Day">Day Shift</option>
                  <option value="Evening">Evening Shift</option>
                  <option value="Night">Night Shift</option>
                </select>

                <select 
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                  className="text-xs font-bold bg-white border-2 border-slate-100 text-slate-700 rounded-lg px-4 py-2 outline-none focus:border-blue-500 hover:border-slate-200 transition-colors cursor-pointer shadow-sm"
                >
                  <option value="all">All Statuses</option>
                  <option value="pending">Pending</option>
                  <option value="completed">Completed</option>
                  <option value="reviewed">Reviewed</option>
                  <option value="failed">Failed</option>
                </select>

                <div className="flex-1" />
                
                <span className="text-xs font-bold text-slate-500 bg-slate-50 px-3 py-1.5 rounded-full border border-slate-100">
                  Showing <span className="text-blue-600">{filteredDocs.length}</span> of {documents.length} records
                </span>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200">
                    <th className="px-6 py-4 text-[10px] font-black text-slate-500 uppercase tracking-widest">Document</th>
                    <th className="px-6 py-4 text-[10px] font-black text-slate-500 uppercase tracking-widest">Work Order</th>
                    <th className="px-6 py-4 text-[10px] font-black text-slate-500 uppercase tracking-widest">Machine</th>
                    <th className="px-6 py-4 text-[10px] font-black text-slate-500 uppercase tracking-widest">Status</th>
                    <th className="px-6 py-4 text-[10px] font-black text-slate-500 uppercase tracking-widest">Date</th>
                    <th className="px-6 py-4"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredDocs.length > 0 ? (
                    filteredDocs.map((doc) => {
                      const StatusIcon = statusIcons[doc.status].icon;
                      return (
                        <tr key={doc.id} className="hover:bg-slate-50/50 transition-colors group">
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-3">
                              <div className="p-2 bg-blue-50 rounded-lg">
                                <FileText className="h-4 w-4 text-blue-600" />
                              </div>
                              <div className="min-w-0">
                                <p className="text-sm font-bold text-slate-900 truncate max-w-[200px]">{doc.fileName}</p>
                                <p className="text-[10px] text-slate-400 font-medium">{doc.fileType.split('/')[1].toUpperCase()}</p>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-2">
                              <Hash className="h-3 w-3 text-slate-300" />
                              <span className="text-sm font-semibold text-slate-700">
                                {doc.extractedData?.workOrderNumber || '—'}
                              </span>
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-2">
                              <Factory className="h-3 w-3 text-slate-300" />
                              <span className="text-sm font-semibold text-slate-700">
                                {doc.extractedData?.machineNumber || '—'}
                              </span>
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <div className={cn(
                              "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-black uppercase",
                              doc.status === 'reviewed' ? "bg-blue-100 text-blue-700" :
                              doc.status === 'completed' ? "bg-green-100 text-green-700" :
                              doc.status === 'failed' ? "bg-red-100 text-red-700" :
                              "bg-slate-100 text-slate-600"
                            )}>
                              <StatusIcon className="h-3 w-3" />
                              {doc.status}
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-2 text-slate-500">
                              <Calendar className="h-3 w-3" />
                              <span className="text-[11px] font-medium">
                                {new Date(doc.uploadedAt).toLocaleDateString()}
                              </span>
                            </div>
                          </td>
                          <td className="px-6 py-4 text-right">
                            <Link 
                              href="/upload" 
                              className="inline-flex items-center justify-center p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all"
                            >
                              <ChevronRight className="h-5 w-5" />
                            </Link>
                          </td>
                        </tr>
                      );
                    })
                  ) : (
                    <tr>
                      <td colSpan={6} className="px-6 py-24 text-center">
                        <div className="flex flex-col items-center justify-center">
                          <div className="p-4 bg-slate-50 rounded-full mb-4">
                            <Search className="h-8 w-8 text-slate-200" />
                          </div>
                          <h4 className="text-sm font-bold text-slate-900">No records found</h4>
                          <p className="text-xs text-slate-500 mt-1">Try adjusting your search or filters.</p>
                        </div>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
