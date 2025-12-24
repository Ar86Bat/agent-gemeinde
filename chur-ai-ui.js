"use client";
import React, { useState } from 'react';
import { Save, Shield, FileText, Settings } from 'lucide-react';

export default function ChurConfigUI() {
  // State for the settings
  const [dept, setDept] = useState('Bau');
  const [creativity, setCreativity] = useState(0.2); // Low temp by default for Gov
  const [model, setModel] = useState('fast');
  const [citations, setCitations] = useState(true);

  return (
    <div className="max-w-2xl mx-auto bg-gray-50 min-h-screen p-8 font-sans">
      {/* Header with Chur Branding */}
      <div className="bg-red-700 text-white p-6 rounded-t-lg shadow-md flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold">Stadtverwaltung Chur</h1>
          <p className="text-red-100 text-sm">Interne KI-Assistenz • Konfiguration</p>
        </div>
        <Settings className="w-6 h-6" />
      </div>

      <div className="bg-white p-8 rounded-b-lg shadow-lg space-y-8">
        
        {/* SECTION 1: CONTEXT (Who is this for?) */}
        <div className="border-b pb-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
            <Shield className="w-5 h-5 mr-2 text-red-700" />
            Abteilung & Kontext
          </h2>
          
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Wählen Sie Ihr Departement (Organigramm-Ebene)
          </label>
          <select 
            value={dept} 
            onChange={(e) => setDept(e.target.value)}
            className="w-full p-3 border border-gray-300 rounded-md focus:ring-red-500 focus:border-red-500"
          >
            {/* Departments extracted specifically from your Organigram image */}
            <option value="Finanzen">Dpt. Finanzen Wirtschaft Sicherheit</option>
            <option value="Bildung">Dpt. Bildung Gesellschaft Kultur</option>
            <option value="Bau">Dpt. Bau Planung Umwelt</option>
            <option value="Kanzlei">Stadtkanzlei / Allgemeine Verwaltung</option>
          </select>
          <p className="text-xs text-gray-500 mt-2">
            *Die KI passt ihr Wissen automatisch an die Richtlinien dieses Departements an.
          </p>
        </div>

        {/* SECTION 2: BEHAVIOR (The Slider & Model) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 border-b pb-6">
          
          {/* Temperature Slider */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Kreativitätsstufe (Temperature)
            </label>
            <input 
              type="range" 
              min="0" max="1" step="0.1" 
              value={creativity} 
              onChange={(e) => setCreativity(parseFloat(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-red-700"
            />
            <div className="flex justify-between text-xs text-gray-500 mt-1">
              <span>Präzise / Faktisch</span>
              <span>{creativity}</span>
              <span>Kreativ</span>
            </div>
          </div>

          {/* Model Switcher */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              KI-Modell
            </label>
            <div className="flex bg-gray-100 rounded-md p-1">
              <button 
                onClick={() => setModel('fast')}
                className={`flex-1 py-2 text-sm rounded ${model === 'fast' ? 'bg-white shadow text-gray-900 font-medium' : 'text-gray-500'}`}
              >
                Standard (Schnell)
              </button>
              <button 
                onClick={() => setModel('smart')}
                className={`flex-1 py-2 text-sm rounded ${model === 'smart' ? 'bg-white shadow text-gray-900 font-medium' : 'text-gray-500'}`}
              >
                Analytisch (GPT-4)
              </button>
            </div>
          </div>
        </div>

        {/* SECTION 3: COMPLIANCE (Citations) */}
        <div className="flex items-start space-x-3 bg-blue-50 p-4 rounded-md border border-blue-100">
          <input 
            type="checkbox" 
            checked={citations}
            onChange={(e) => setCitations(e.target.checked)}
            className="h-5 w-5 text-red-700 border-gray-300 rounded mt-1" 
          />
          <div>
            <label className="block text-sm font-medium text-gray-900">
              Quellenangaben erzwingen
            </label>
            <p className="text-xs text-gray-600">
              Die Antwort muss auf offiziellen Dokumenten (PDFs) basieren und die Quelle nennen (z.B. "Dienst- und Besoldungsgesetz").
            </p>
          </div>
        </div>

        {/* SAVE ACTION */}
        <button className="w-full bg-gray-900 hover:bg-black text-white py-3 px-4 rounded-md flex justify-center items-center gap-2 transition-colors">
          <Save className="w-5 h-5" />
          Einstellungen übernehmen
        </button>

      </div>
    </div>
  );
}