import React, { useState } from 'react'
import Sidebar from './components/Layout/Sidebar';
import Header from './components/Layout/Header';


export default function App() {

  const [sideBarCollapse, setSideBarCollapse] = useState(false);
  const [currentPage, setCurrentPage] = useState("ovewview");
  return (
    <div className='min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 
    dark:from-slate-900 dark:via-slate-800 dark:to-sltae-900 transition-all duration-500'>
      <div className='flex h-screen overflow-hidden'>
        <Sidebar collapse={sideBarCollapse} onToggle={()=> setSideBarCollapse(!sideBarCollapse)}
          currentPage={currentPage} onPageChange={setCurrentPage}
          />
        <div className="flex-1 flex flex-col overflow-hidden">
          <Header />
        </div>
      </div>
    </div>
  )
}
