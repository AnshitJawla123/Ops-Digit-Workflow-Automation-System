'use client';

import React, { useState, useEffect } from 'react';
import { Sidebar } from "@/components/Sidebar";
import { LayoutDashboard, ArrowRight, FileUp, History, Search, FileText, AlertCircle, CheckCircle2, Factory, Zap } from "lucide-react";
import Link from "next/link";
import { getDocuments } from '@/lib/storage';
import { calculateDashboardStats } from '@/lib/analytics';
import { StatCard } from '@/components/StatCard';
import { cn } from '@/lib/utils';
import { DashboardStats, OperationalDocument } from '@/types';

export default function Home() {
  const [documents, setDocuments] = useState<OperationalDocument[]>([]);
  const [stats, setStats] = useState<DashboardStats | null>(null);

  useEffect(() => {
    const docs = getDocuments();
    setDocuments(docs);
    setStats(calculateDashboardStats(docs));
  }, []);

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar />
      
      <main className="flex-1 flex flex-col min-w-0 bg-slate-50 overflow-auto">
        <header className="h-16 flex items-center justify-between px-8 bg-white border-b border-slate-200 flex-shrink-0">
          <div className="flex items-center gap-2">
            <LayoutDashboard className="h-5 w-5 text-slate-400" />
            <h1 className="text-lg font-bold text-slate-900">Dashboard Overview</h1>
          </div>
        </header>

        <div className="flex-1 p-8">
          <div className="max-w-6xl mx-auto">
            {!stats || stats.totalUploads === 0 ? (
              <div className="bg-blue-600 rounded-2xl p-8 text-white mb-8 shadow-lg shadow-blue-200">
                <h2 className="text-3xl font-bold mb-2">Welcome to OpsDigit</h2>
                <p className="text-blue-100 max-w-2xl mb-6">
                  Digitize your handwritten operational logs and documents with AI. 
                  Convert semi-structured data into actionable insights for your manufacturing workflow.
                </p>
                <Link 
                  href="/upload" 
                  className="inline-flex items-center px-6 py-3 bg-white text-blue-600 rounded-xl font-bold hover:bg-blue-50 transition-colors shadow-sm"
                >
                  Get Started
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </div>
            ) : (
              <div className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  <StatCard 
                    title="Total Uploads" 
                    value={stats.totalUploads} 
                    icon={FileUp} 
                    color="blue"
                    description="Total documents processed"
                  />
                  <StatCard 
                    title="Validation Issues" 
                    value={stats.validationFailures} 
                    icon={AlertCircle} 
                    color="red"
                    description="Records requiring attention"
                  />
                  <StatCard 
                    title="Total Produced" 
                    value={stats.totalQuantity.toLocaleString()} 
                    icon={Factory} 
                    color="green"
                    description="Total units across all orders"
                  />
                  <StatCard 
                    title="Active Machines" 
                    value={Object.keys(stats.machineSummaries).length} 
                    icon={Zap} 
                    color="amber"
                    description="Unique machines identified"
                  />
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                    <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-6">Shift Distribution</h3>
                    <div className="space-y-4">
                      {Object.entries(stats.shiftSummaries).length > 0 ? (
                        Object.entries(stats.shiftSummaries).map(([shift, count]) => (
                          <div key={shift} className="space-y-2">
                            <div className="flex justify-between text-xs font-bold uppercase">
                              <span className="text-slate-600">{shift} Shift</span>
                              <span className="text-slate-900">{count} Records</span>
                            </div>
                            <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                              <div 
                                className="h-full bg-blue-600 rounded-full" 
                                style={{ width: `${(count / stats.totalUploads) * 100}%` }}
                              />
                            </div>
                          </div>
                        ))
                      ) : (
                        <p className="text-xs text-slate-400 italic">No shift data available</p>
                      )}
                    </div>
                  </div>

                  <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                    <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-6">Machine Utilization</h3>
                    <div className="space-y-4">
                      {Object.entries(stats.machineSummaries).length > 0 ? (
                        Object.entries(stats.machineSummaries)
                          .sort((a, b) => b[1] - a[1])
                          .slice(0, 5)
                          .map(([machine, count]) => (
                            <div key={machine} className="flex items-center justify-between p-3 bg-slate-50 rounded-xl border border-slate-100">
                              <div className="flex items-center gap-3">
                                <div className="p-2 bg-white rounded-lg border border-slate-200">
                                  <Zap className="h-3.5 w-3.5 text-amber-500" />
                                </div>
                                <span className="text-sm font-bold text-slate-900">{machine}</span>
                              </div>
                              <span className="text-xs font-black text-blue-600 bg-blue-50 px-2 py-1 rounded-lg">
                                {count} Ops
                              </span>
                            </div>
                          ))
                      ) : (
                        <p className="text-xs text-slate-400 italic">No machine data available</p>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            )}

            <div className="mt-12">
              <h3 className="text-lg font-bold text-slate-900 mb-6">Quick Actions</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  { title: 'Upload Documents', desc: 'Add images or PDFs of your operational logs.', icon: FileUp, href: '/upload', color: 'blue' },
                  { title: 'View History', desc: 'Access and review previously processed documents.', icon: History, href: '/upload', color: 'slate' },
                  { title: 'Advanced Search', desc: 'Filter records by machine, shift, or work order.', icon: Search, href: '/search', color: 'slate' },
                ].map((item) => (
                  <Link 
                    key={item.title}
                    href={item.href}
                    className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm hover:shadow-md hover:border-blue-200 transition-all group"
                  >
                    <div className={cn(
                      "p-3 rounded-lg w-fit mb-4 transition-colors",
                      item.color === 'blue' ? "bg-blue-50 text-blue-600" : "bg-slate-50 text-slate-400 group-hover:text-blue-600 group-hover:bg-blue-50"
                    )}>
                      <item.icon className="h-6 w-6" />
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 mb-2">{item.title}</h3>
                    <p className="text-sm text-slate-500">{item.desc}</p>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
