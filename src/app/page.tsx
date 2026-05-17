import { Sidebar } from "@/components/Sidebar";
import { LayoutDashboard, ArrowRight, FileUp, History, Search } from "lucide-react";
import Link from "next/link";

export default function Home() {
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

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { title: 'Upload Documents', desc: 'Add images or PDFs of your operational logs.', icon: FileUp, href: '/upload' },
                { title: 'View History', desc: 'Access and review previously processed documents.', icon: History, href: '/upload' },
                { title: 'Advanced Search', desc: 'Filter records by machine, shift, or work order.', icon: Search, href: '/search' },
              ].map((item) => (
                <Link 
                  key={item.title}
                  href={item.href}
                  className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm hover:shadow-md hover:border-blue-200 transition-all group"
                >
                  <div className="p-3 bg-slate-50 rounded-lg w-fit mb-4 group-hover:bg-blue-50 transition-colors">
                    <item.icon className="h-6 w-6 text-slate-400 group-hover:text-blue-600 transition-colors" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2">{item.title}</h3>
                  <p className="text-sm text-slate-500">{item.desc}</p>
                </Link>
              ))}
            </div>
            
            <div className="mt-12 p-12 border-2 border-dashed border-slate-200 rounded-2xl flex flex-col items-center justify-center text-center">
              <div className="p-4 bg-slate-50 rounded-full mb-4">
                <LayoutDashboard className="h-12 w-12 text-slate-200" />
              </div>
              <h3 className="text-xl font-bold text-slate-900">Analytics Dashboard</h3>
              <p className="text-slate-500 max-w-md mt-2">
                This section will be populated with insights once you start processing documents.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
