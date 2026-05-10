import { ChevronDown, Zap } from 'lucide-react';
import React from 'react'
import { menuItem } from './menuItem'

export default function Sidebar() {
    return (
        <div className='w-72 transition duration-300 ease-in-out bg-white/80 dark:bg-slate-900/80 
    backdrop-blur-xl border-r border-slate-200/50 dark:border-slate-700/50 flex flex-col 
    relative z-10'>
            {/* Logo */}
            <div className="p-6 border-b border-slate-200/50 dark:border-slate-700/50">
                <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                        <Zap className="w-6 h-6 text-white" ></Zap>
                    </div>

                    {/* Condition Rendering*/}
                    <div >
                        <h1 className="text-xl font-bold text-slate-800 dark:text-white">
                            Audlisto
                        </h1>
                        <p className="text-xl  text-slate-500 dark:text-slate-400">Admin panel</p>
                    </div>
                </div>

            </div>
            {/* Nav */}
            <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
                {menuItem.map((item) => {
                    return (
                        <div key={item.id}>
                            <button className={`w-full flex items-center justify-between p-3 rounded-xl 
                            transition-all duration-200 text-white`}
                            >
                                <div className="flex items-center space-x-3">
                                    <item.icon className={`w-5 h-5`} />
                                    {/*Conditional Rendering */}
                                    <>
                                        <span className="font-medium ml-2">{item.label}</span>
                                        {/* <span className="px-2 py-1 text-xs bg-red-500 text-white rounded-full">
                                            {item.badge}
                                        </span> */}
                                    </>
                                </div>
                            </button>

                        </div>
                    )
                })}
            </nav>

            {/*User Profiles */}
            <div className="p-4 border-t border-slate-200/50 dark:border-slate-700/50">
                <div className="flex items-center space-x-3 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50">
                    <img src="https://ca.slack-edge.com/T0AH76LASR3-U0AHC319YET-ab6ddc9c660e-512" alt="user" className="w-10 h-10 rounded-full ring-2 ring-blue-500" />
                    <div className="flex-1 min-w-0">
                        <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-slate-800 dark:text-white truncate">
                                Audlist Admin
                            </p>
                            <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                                Admin
                            </p>
                        </div>


                    </div>

                </div>
            </div>
        </div>
    )
}
