// src/components/Dashboard.tsx
import React, { useState } from 'react';
import { useCaesarCipher } from '../hooks/useCaesarCipher.ts';
import { VIPGuest } from '../types/party';

export const Dashboard: React.FC = () => {
  const { shift, setShift, cryptText } = useCaesarCipher(3);
  const [invitationInput, setInvitationInput] = useState('');
  const [guestList, setGuestList] = useState<string[]>(['Mark Antony', 'Brutus', 'Cicero']);
  const [newGuestName, setNewGuestName] = useState('');
  const [vipDirectory, setVipDirectory] = useState<VIPGuest[]>([
    { id: '1', name: 'Cleopatra', clearanceLevel: 'Imperial', hasSecretEmblem: true },
    { id: '2', name: 'Octavian', clearanceLevel: 'Top Secret', hasSecretEmblem: false }
  ]);

  const handleAddGuest = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newGuestName.trim()) return;
    setGuestList((prev) => [...prev, newGuestName.trim()]);
    setNewGuestName('');
  };

  const toggleVipEmblem = (id: string) => {
    setVipDirectory((prev) =>
      prev.map((vip) =>
        vip.id === id ? { ...vip, hasSecretEmblem: !vip.hasSecretEmblem } : vip
      )
    );
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 antialiased font-sans">
      
      {/* Main Header Element */}
      <header className="border-b border-slate-800 bg-slate-950/80 backdrop-blur sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-center space-x-3">
            <span className="text-3xl">🏛️</span>
            <div>
              <h1 className="text-2xl font-bold tracking-tight bg-linear-to-r from-amber-400 to-orange-500 bg-clip-text text-transparent">
                Caesar's Secret Party Control Panel
              </h1>
              <p className="text-xs text-slate-400 mt-0.5">Secure operations console for encrypted invitations and patrician gatekeeping.</p>
            </div>
          </div>
          <div className="flex items-center">
            <span className="text-xs font-mono bg-slate-800 text-amber-400 px-3 py-1.5 rounded-lg border border-slate-700 shadow-inner">
              SYSTEM STATUS: DEPLOYED
            </span>
          </div>
        </div>
      </header>

      {/* Main Layout Container */}
      <main className="max-w-6xl mx-auto px-6 py-8 space-y-8">
        
        {/* Instructional Welcome Banner */}
        <div className="bg-linear-to-r from-slate-950 to-slate-900 border border-slate-800 rounded-xl p-5 shadow-lg flex items-start space-x-4">
          <div className="bg-amber-500/10 text-amber-400 p-2.5 rounded-lg border border-amber-500/20 text-xl font-mono shrink-0">
            ℹ️
          </div>
          <div>
            <h3 className="text-sm font-semibold text-slate-200">System Operator Instructions</h3>
            <p className="text-sm text-slate-400 mt-1 leading-relaxed">
              Welcome to the central command hub. Use this interface to secure Julius Caesar's traditional party. Adjust the shift vectors below to obfuscate message strings dynamically, admit incoming patricians to the standard party registry, and verify security credential clearances for top-tier VIP attendees.
            </p>
          </div>
        </div>

        {/* Dashboard Split Sections */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main Encryption Interface Area */}
          <div className="lg:col-span-2 space-y-8">
            <section className="bg-slate-950 border border-slate-800 rounded-xl p-6 shadow-xl relative overflow-hidden">
              <div className="absolute top-0 left-0 w-1 h-full bg-amber-500"></div>
              
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center space-x-2">
                  <span className="text-xl">🔐</span>
                  <h2 className="text-lg font-semibold text-slate-100">1. Caesar's Cipher Engine</h2>
                </div>
                <span className="text-xs text-slate-500 font-mono">Algorithm: Shift Base 26</span>
              </div>
              <p className="text-xs text-slate-400 mb-6">
                Type an unencrypted message below. The engine shifts each alphabetical character along the Roman calendar matrix to generate a secure, obfuscated payload.
              </p>

              {/* Shift Value Controller */}
              <div className="bg-slate-900/60 border border-slate-800 rounded-lg p-4 mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h4 className="text-sm font-medium text-slate-300">Secret Shift Vector Value</h4>
                  <p className="text-xs text-slate-500 mt-0.5">Determines how many alphabetical steps the cipher shifts each letter forward.</p>
                </div>
                <div className="flex items-center space-x-2">
                  <input 
                    type="number" 
                    value={shift} 
                    onChange={(e) => setShift(Number(e.target.value))} 
                    className="w-24 bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 font-mono text-center text-lg text-amber-400 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition"
                    min="0"
                    max="25"
                  />
                </div>
              </div>

              {/* Input Text Form Field */}
              <div className="space-y-2">
                <label className="text-xs font-mono uppercase tracking-wider text-slate-400 block">
                  Raw Invitation Message (Plaintext Input)
                </label>
                <textarea
                  placeholder="Example: Meet me at the Forum after the sun sets..."
                  value={invitationInput}
                  onChange={(e) => setInvitationInput(e.target.value)}
                  className="w-full h-32 bg-slate-900 border border-slate-700 rounded-lg p-3.5 text-sm text-slate-200 placeholder-slate-600 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition resize-none font-mono leading-relaxed"
                />
              </div>

              {/* Output Result Block */}
              <div className="mt-6 bg-slate-900 border border-slate-800 rounded-xl p-4 shadow-inner relative">
                <span className="text-xs font-mono uppercase tracking-wider text-amber-500 block mb-2">
                  🛡️ Encrypted Payload Secure Output
                </span>
                <div className="bg-slate-950 rounded-lg border border-slate-800/60 p-4 min-h-16 flex items-center">
                  <p className="font-mono text-sm break-all text-slate-300 w-full select-all selection:bg-amber-500 selection:text-slate-900">
                    {cryptText(invitationInput, shift) || (
                      <span className="text-slate-600 italic">No message detected. Awaiting input stream above...</span>
                    )}
                  </p>
                </div>
              </div>
            </section>

            {/* Bottom Section: VIP Access Directory */}
            <section className="bg-slate-950 border border-slate-800 rounded-xl shadow-xl overflow-hidden">
              <div className="p-6 border-b border-slate-800 bg-slate-950">
                <div className="flex items-center space-x-2">
                  <span className="text-xl">👑</span>
                  <h2 className="text-lg font-semibold text-slate-100">3. VIP Guest Directory</h2>
                </div>
                <p className="text-xs text-slate-400 mt-1">
                  High-profile attendees requiring verified credentials. Click the validation badges to grant or revoke authentic party emblem certifications.
                </p>
              </div>
              
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-900/60 border-b border-slate-800 text-xs font-mono text-slate-400 uppercase tracking-wider">
                      <th className="py-3 px-6">Patrician Name</th>
                      <th className="py-3 px-6">Security Clearance</th>
                      <th className="py-3 px-6 text-right">Secret Emblem Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/40 text-sm">
                    {vipDirectory.map((vip) => (
                      <tr key={vip.id} className="hover:bg-slate-900/20 transition">
                        <td className="py-4 px-6 font-medium text-slate-200">{vip.name}</td>
                        <td className="py-4 px-6">
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${
                            vip.clearanceLevel === 'Imperial' 
                              ? 'bg-purple-950/60 text-purple-400 border-purple-800/60' 
                              : 'bg-blue-950/60 text-blue-400 border-blue-800/60'
                          }`}>
                            {vip.clearanceLevel}
                          </span>
                        </td>
                        <td className="py-4 px-6 text-right">
                          <button 
                            type="button"
                            onClick={() => toggleVipEmblem(vip.id)}
                            className={`inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition cursor-pointer shadow-sm select-none ${
                              vip.hasSecretEmblem 
                                ? 'bg-emerald-950/80 text-emerald-400 border-emerald-800 hover:bg-emerald-900' 
                                : 'bg-rose-950/80 text-rose-400 border-rose-800 hover:bg-rose-900'
                            }`}
                          >
                            <span className="h-1.5 w-1.5 rounded-full bg-current"></span>
                            <span>{vip.hasSecretEmblem ? 'Verified Emblem ✓' : 'Emblem Missing ✗'}</span>
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          </div>

          {/* Right Hand Sidebar: Standard Registry */}
          <div className="space-y-6">
            <section className="bg-slate-950 border border-slate-800 rounded-xl p-6 shadow-xl sticky top-24">
              <div className="flex items-center justify-between mb-1">
                <div className="flex items-center space-x-2">
                  <span className="text-xl">📜</span>
                  <h2 className="text-lg font-semibold text-slate-100">2. Standard Registry</h2>
                </div>
                <span className="text-xs bg-slate-900 text-amber-400 px-2 py-0.5 rounded-md font-mono border border-slate-800">
                  Total: {guestList.length}
                </span>
              </div>
              <p className="text-xs text-slate-400 mb-6">
                Type a name below to process their gate attendance and add them to the running roster of admitted plebeians and legionaries.
              </p>

              <form onSubmit={handleAddGuest} className="flex flex-col gap-2.5 mb-6">
                <input
                  type="text"
                  placeholder="Enter attendee full name..."
                  value={newGuestName}
                  onChange={(e) => setNewGuestName(e.target.value)}
                  className="bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-200 placeholder-slate-600 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition"
                />
                <button 
                  type="submit" 
                  className="w-full bg-amber-500 hover:bg-amber-600 active:bg-amber-700 text-slate-950 font-semibold text-sm py-2 rounded-lg transition shadow-md cursor-pointer text-center"
                >
                  Admit to Gathering
                </button>
              </form>

              {/* Attendance Scrollable List */}
              <div className="bg-slate-900/60 rounded-xl border border-slate-800 divide-y divide-slate-800 max-h-80 overflow-y-auto shadow-inner">
                {guestList.map((guest, idx) => (
                  <div key={idx} className="px-4 py-3 flex items-center justify-between text-sm text-slate-300 hover:bg-slate-800/40 transition">
                    <span className="font-medium text-slate-300">{guest}</span>
                    <span className="text-xs font-mono text-slate-600">ID #{1000 + idx}</span>
                  </div>
                ))}
              </div>
            </section>
          </div>

        </div>
      </main>
    </div>
  );
};