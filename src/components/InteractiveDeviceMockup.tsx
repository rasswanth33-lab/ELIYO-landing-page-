import React, { useState, useEffect } from "react";
import { 
  FileText, 
  Layers, 
  TrendingUp, 
  Plus, 
  Minus, 
  AlertTriangle, 
  CheckCircle, 
  PlusCircle, 
  Trash2, 
  ArrowRight,
  Database,
  Building2,
  BellRing
} from "lucide-react";
import { motion } from "motion/react";

interface BillingItem {
  id: string;
  name: string;
  hsn: string;
  qty: number;
  rate: number;
  gstPercent: number;
}

interface InventoryItem {
  id: string;
  name: string;
  sku: string;
  stock: number;
  minStock: number;
  unit: string;
  location: string;
}

export default function InteractiveDeviceMockup() {
  const [activeTab, setActiveTab] = useState<'billing' | 'inventory' | 'reports'>('billing');
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [toastType, setToastType] = useState<'success' | 'alert'>('success');

  // Interactive state for Billing
  const [buyerName, setBuyerName] = useState("Alpha Metal Fabricators");
  const [invoiceDate, setInvoiceDate] = useState("2026-06-10");
  const [billingItems, setBillingItems] = useState<BillingItem[]>([
    { id: "1", name: "Structured Copper Rods (10mm)", hsn: "7407", qty: 25, rate: 450, gstPercent: 18 },
    { id: "2", name: "High-Grade Emerald Resin", hsn: "3907", qty: 8, rate: 1200, gstPercent: 18 },
    { id: "3", name: "Cast Iron Hub Brackets", hsn: "7325", qty: 150, rate: 85, gstPercent: 12 },
  ]);

  // Interactive state for Inventory
  const [inventoryItems, setInventoryItems] = useState<InventoryItem[]>([
    { id: "inv-1", name: "Structured Copper Rods", sku: "CU-ROD-10", stock: 85, minStock: 30, unit: "kg", location: "Bin A-14" },
    { id: "inv-2", name: "High-Grade Emerald Resin", sku: "RES-EM-55", stock: 12, minStock: 15, unit: "Ltr", location: "Room B-03" },
    { id: "inv-3", name: "Cast Iron Hub Brackets", sku: "FE-HUB-85", stock: 450, minStock: 100, unit: "Units", location: "Main Yard" },
    { id: "inv-4", name: "Grade 8 Heavy Flange Bolts", sku: "BLT-F8-01", stock: 1850, minStock: 500, unit: "Units", location: "Cabinet B" },
    { id: "inv-5", name: "Structural Rolled I-Beams", sku: "ST-IB-250", stock: 8, minStock: 10, unit: "pcs", location: "Heavy Slab" },
  ]);

  // Alert simulation triggers toast
  const triggerToast = (msg: string, type: 'success' | 'alert' = 'success') => {
    setToastMessage(msg);
    setToastType(type);
    setTimeout(() => {
      setToastMessage(null);
    }, 4500);
  };

  // Add Item to Bill
  const addBillItem = () => {
    const defaultItems = [
      { id: Date.now().toString(), name: "Standard Precision Rollers", hsn: "8482", qty: 50, rate: 120, gstPercent: 18 },
      { id: Date.now().toString(), name: "Zinc Plated Spring Clamps", hsn: "7326", qty: 100, rate: 45, gstPercent: 12 },
      { id: Date.now().toString(), name: "Silica Composite Compound", hsn: "3824", qty: 10, rate: 950, gstPercent: 18 }
    ];
    const itemToAdd = defaultItems[Math.floor(Math.random() * defaultItems.length)];
    setBillingItems([...billingItems, itemToAdd]);
    triggerToast(`Added item "${itemToAdd.name}" to current invoice.`, 'success');
  };

  // Modify Bill Item Qty
  const updateBillQty = (id: string, delta: number) => {
    setBillingItems(prev => prev.map(item => {
      if (item.id === id) {
        const nextQty = Math.max(1, item.qty + delta);
        return { ...item, qty: nextQty };
      }
      return item;
    }));
  };

  // Remove Bill Item
  const removeBillItem = (id: string, name: string) => {
    setBillingItems(prev => prev.filter(item => item.id !== id));
    triggerToast(`Removed "${name}" from invoice.`, 'alert');
  };

  // Adjust Inventory Stock
  const adjustStock = (id: string, amount: number) => {
    setInventoryItems(prev => prev.map(item => {
      if (item.id === id) {
        const nextStock = Math.max(0, item.stock + amount);
        
        // Safety Stock check
        if (nextStock < item.minStock && item.stock >= item.minStock) {
          triggerToast(`Warning: "${item.name}" fell below limit! safety stock trigger active.`, 'alert');
        } else if (nextStock >= item.minStock && item.stock < item.minStock) {
          triggerToast(`Restored: "${item.name}" stock level has been standardized.`, 'success');
        }
        
        return { ...item, stock: nextStock };
      }
      return item;
    }));
  };

  // Reset structures
  const handleReset = () => {
    setBillingItems([
      { id: "1", name: "Structured Copper Rods (10mm)", hsn: "7407", qty: 25, rate: 450, gstPercent: 18 },
      { id: "2", name: "High-Grade Emerald Resin", hsn: "3907", qty: 8, rate: 1200, gstPercent: 18 },
      { id: "3", name: "Cast Iron Hub Brackets", hsn: "7325", qty: 150, rate: 85, gstPercent: 12 },
    ]);
    setInventoryItems([
      { id: "inv-1", name: "Structured Copper Rods", sku: "CU-ROD-10", stock: 85, minStock: 30, unit: "kg", location: "Bin A-14" },
      { id: "inv-2", name: "High-Grade Emerald Resin", sku: "RES-EM-55", stock: 12, minStock: 15, unit: "Ltr", location: "Room B-03" },
      { id: "inv-3", name: "Cast Iron Hub Brackets", sku: "FE-HUB-85", stock: 450, minStock: 100, unit: "Units", location: "Main Yard" },
      { id: "inv-4", name: "Grade 8 Heavy Flange Bolts", sku: "BLT-F8-01", stock: 1850, minStock: 500, unit: "Units", location: "Cabinet B" },
      { id: "inv-5", name: "Structural Rolled I-Beams", sku: "ST-IB-250", stock: 8, minStock: 10, unit: "pcs", location: "Heavy Slab" },
    ]);
    triggerToast("Workspace mockups reset to factory values.", 'success');
  };

  // Calculations for static totals
  const subtotal = billingItems.reduce((acc, item) => acc + (item.qty * item.rate), 0);
  const totalTax = billingItems.reduce((acc, item) => acc + (item.qty * item.rate * (item.gstPercent / 100)), 0);
  const grandTotal = subtotal + totalTax;

  return (
    <div className="relative w-full max-w-5xl mx-auto rounded-3xl bg-white border border-slate-200/80 text-stone-900 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.08)] overflow-hidden font-sans" id="interactive-device">
      {/* Dynamic Floating Toast inside the device frame */}
      {toastMessage && (
        <div className="absolute top-4 right-4 z-50 flex items-center gap-3 bg-white/95 border border-slate-200 rounded-xl px-4 py-3 shadow-[0_10px_30px_rgba(0,0,0,0.05)] select-none max-w-sm text-sm">
          {toastType === 'success' ? (
            <CheckCircle className="h-5 w-5 text-emerald-500 shrink-0" />
          ) : (
            <AlertTriangle className="h-5 w-5 text-amber-500 shrink-0" />
          )}
          <span className="text-stone-800 font-medium">{toastMessage}</span>
        </div>
      )}

      {/* Device Browser Header */}
      <div className="flex items-center justify-between border-b border-slate-100 bg-[#FAF8F5]/80 px-6 py-3 select-none">
        <div className="flex items-center gap-2">
          <div className="h-2.5 w-2.5 rounded-full bg-slate-300"></div>
          <div className="h-2.5 w-2.5 rounded-full bg-slate-300"></div>
          <div className="h-2.5 w-2.5 rounded-full bg-slate-300"></div>
          <div className="h-5 w-[1px] bg-slate-250 ml-2"></div>
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-1 flex items-center gap-1.5 font-sans">
            <Building2 className="h-3.5 w-3.5 text-copper-500" />
            ELIYO CENTRAL OPERATING OS • v2.10
          </span>
        </div>

        {/* Dynamic Navigation inside Mockup - styled like sleek pills */}
        <div className="flex bg-slate-100 rounded-lg p-0.5 border border-slate-200/50 scroll-m-1">
          <button 
            id="tab-billing"
            onClick={() => setActiveTab('billing')}
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-md text-[11px] font-bold tracking-wide transition-all ${activeTab === 'billing' ? 'bg-[#D97706] text-white shadow-sm shadow-orange-950/15' : 'text-slate-500 hover:text-slate-800'}`}
          >
            <FileText className="h-3 w-3" />
            1. Billing Engine
          </button>
          <button 
            id="tab-inventory"
            onClick={() => setActiveTab('inventory')}
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-md text-[11px] font-bold tracking-wide transition-all ${activeTab === 'inventory' ? 'bg-[#D97706] text-white shadow-sm shadow-orange-950/15' : 'text-slate-500 hover:text-slate-800'}`}
          >
            <Layers className="h-3 w-3" />
            2. Stock Inventory
          </button>
          <button 
            id="tab-reports"
            onClick={() => setActiveTab('reports')}
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-md text-[11px] font-bold tracking-wide transition-all ${activeTab === 'reports' ? 'bg-[#D97706] text-white shadow-sm shadow-orange-950/15' : 'text-slate-500 hover:text-slate-800'}`}
          >
            <TrendingUp className="h-3 w-3" />
            3. Live Analytics
          </button>
        </div>

        {/* Reset State Action */}
        <button 
          onClick={handleReset}
          className="text-xs bg-white border border-slate-200 hover:bg-[#FAF8F5] text-slate-500 hover:text-slate-800 rounded px-3 py-1.5 transition-all font-semibold"
        >
          Reset View
        </button>
      </div>

      {/* Main Container */}
      <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[500px]">
        {/* Left Mini-Bar Navigation info */}
        <aside className="lg:col-span-3 border-r border-slate-100 bg-[#FAF8F5]/40 p-5 flex flex-col justify-between text-slate-600">
          <div className="space-y-6">
            <div>
              <p className="text-[10px] font-bold tracking-widest text-slate-400 uppercase">Registered Hub</p>
              <h4 className="text-sm font-bold text-slate-900 mt-1 flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
                Gujarat Heavy Fab Block
              </h4>
            </div>

            <nav className="space-y-2 text-xs">
              <span className="text-[10px] font-bold tracking-widest text-slate-400 uppercase block mb-1">Interactive Features</span>
              <div 
                onClick={() => setActiveTab('billing')}
                className={`flex items-center justify-between p-2.5 rounded-xl border cursor-pointer transition-all ${activeTab === 'billing' ? 'bg-[#D97706]/10 border-[#D97706]/20 text-[#D97706] font-bold' : 'bg-white border-slate-100 hover:bg-slate-50 text-slate-500'}`}
              >
                <span>Automated GST Matrix</span>
                <span className="bg-[#D97706]/15 text-[#D97706] border border-[#D97706]/25 font-mono text-[9px] px-1.5 py-0.5 rounded font-bold">Live</span>
              </div>
              <div 
                onClick={() => setActiveTab('inventory')}
                className={`flex items-center justify-between p-2.5 rounded-xl border cursor-pointer transition-all ${activeTab === 'inventory' ? 'bg-[#D97706]/10 border-[#D97706]/20 text-[#D97706] font-bold' : 'bg-white border-slate-100 hover:bg-slate-50 text-slate-500'}`}
              >
                <span>Raw Stock Thresholds</span>
                <span className="bg-amber-100 text-[#D97706] border border-amber-200/50 font-mono text-[9px] px-1.5 py-0.5 rounded font-bold">Alert Setup</span>
              </div>
              <div 
                onClick={() => setActiveTab('reports')}
                className={`flex items-center justify-between p-2.5 rounded-xl border cursor-pointer transition-all ${activeTab === 'reports' ? 'bg-[#D97706]/10 border-[#D97706]/20 text-[#D97706] font-bold' : 'bg-white border-slate-100 hover:bg-slate-50 text-slate-500'}`}
              >
                <span>Marginal BI Reports</span>
                <span className="bg-emerald-100 text-emerald-600 border border-emerald-200/30 font-mono text-[9px] px-1.5 py-0.5 rounded font-bold">Dynamic</span>
              </div>
            </nav>
          </div>

          <div className="mt-8 border-t border-slate-100 pt-5 text-[11px] text-slate-400">
            <div className="flex items-center gap-2 mb-1.5">
              <BellRing className="h-3.5 w-3.5 text-copper-500 shrink-0" />
              <span className="font-bold text-slate-700">Eliyo Factory Engine</span>
            </div>
            <p className="leading-relaxed text-slate-500">Click any control in the workspace panels to experience real-time calculation & stock response.</p>
          </div>
        </aside>

        {/* Right workspace screen contents */}
        <main className="lg:col-span-9 bg-white p-6 flex flex-col justify-between overflow-x-auto">
          {activeTab === 'billing' && (
            <div className="space-y-6">
              {/* Invoice header metadata */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-5">
                <div>
                  <span className="text-[10px] font-bold tracking-wider text-[#10B981] uppercase px-2.5 py-1 bg-[#10B981]/10 rounded-full border border-[#10B981]/20">GST TAX INVOICE GENERATOR</span>
                  <div className="flex items-center gap-1.5 mt-2">
                    <span className="text-slate-400 text-xs font-mono">BILL TO:</span>
                    <input 
                      type="text" 
                      value={buyerName} 
                      onChange={(e) => setBuyerName(e.target.value)}
                      className="bg-[#FAF8F5] hover:bg-slate-50 border border-slate-200 focus:border-[#D97706] focus:outline-none rounded-lg px-2.5 py-1 text-sm font-semibold text-slate-800 max-w-[240px] transition-all"
                    />
                  </div>
                </div>
                <div className="flex items-center gap-3 text-xs text-slate-400 font-mono">
                  <span>INVOICE #{invoiceDate.replace(/-/g, '')}-824</span>
                  <input 
                    type="date" 
                    value={invoiceDate}
                    onChange={(e) => setInvoiceDate(e.target.value)}
                    className="bg-[#FAF8F5] border border-slate-200 rounded px-2 py-0.5 text-xs text-slate-700 focus:outline-none"
                  />
                </div>
              </div>

              {/* Items List Table */}
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs text-slate-600 minimum-w-[500px]">
                  <thead>
                    <tr className="border-b border-slate-100 text-slate-400 font-mono uppercase text-[9px] tracking-wider">
                      <th className="py-2.5">Item Name</th>
                      <th className="py-2.5 text-center">HSN Code</th>
                      <th className="py-2.5 text-center">Qty</th>
                      <th className="py-2.5 text-right">Taxable Rate</th>
                      <th className="py-2.5 text-center">GST Rate</th>
                      <th className="py-2.5 text-right">GST Tax</th>
                      <th className="py-2.5 text-right">Total (INR)</th>
                      <th className="py-2.5 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {billingItems.map((item) => {
                      const taxTotal = (item.qty * item.rate * (item.gstPercent / 100));
                      const itemTotal = (item.qty * item.rate) + taxTotal;
                      return (
                        <tr key={item.id} className="hover:bg-[#FAF8F5]/50 transition-colors group">
                          <td className="py-3 font-semibold text-slate-800">{item.name}</td>
                          <td className="py-3 text-center font-mono text-slate-500">{item.hsn}</td>
                          <td className="py-3">
                            <div className="flex items-center justify-center gap-1.5">
                              <button 
                                onClick={() => updateBillQty(item.id, -1)}
                                className="p-1 rounded bg-white hover:bg-slate-50 border border-slate-200 text-slate-500 hover:text-slate-800 transition-all"
                              >
                                <Minus className="h-2.5 w-2.5" />
                              </button>
                              <span className="font-mono text-slate-800 text-xs font-bold w-7 text-center">{item.qty}</span>
                              <button 
                                onClick={() => updateBillQty(item.id, 1)}
                                className="p-1 rounded bg-white hover:bg-slate-50 border border-slate-200 text-slate-500 hover:text-slate-800 transition-all"
                              >
                                <Plus className="h-2.5 w-2.5" />
                              </button>
                            </div>
                          </td>
                          <td className="py-3 text-right font-mono text-slate-500">₹{(item.rate).toLocaleString('en-IN')}</td>
                          <td className="py-3 text-center font-mono text-[#D97706] font-semibold">{item.gstPercent}%</td>
                          <td className="py-3 text-right font-mono text-slate-500">₹{taxTotal.toLocaleString('en-IN', {maximumFractionDigits: 0})}</td>
                          <td className="py-3 text-right font-mono font-bold text-slate-900">₹{itemTotal.toLocaleString('en-IN', {maximumFractionDigits: 0})}</td>
                          <td className="py-3 text-right">
                            <button 
                              onClick={() => removeBillItem(item.id, item.name)}
                              className="text-slate-450 hover:text-red-500 transition-colors p-1"
                              title="Delete Item"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {/* Invoicing controls */}
              <div className="flex flex-col sm:flex-row justify-between items-start gap-4 pt-4 border-t border-slate-100">
                <button 
                  onClick={addBillItem}
                  className="flex items-center gap-2 bg-[#FAF8F5] border border-slate-200 hover:bg-slate-550/15 text-xs font-semibold px-4 py-2.5 rounded-xl text-slate-700 hover:text-slate-900 transition-all"
                >
                  <PlusCircle className="h-4 w-4 text-[#10B981]" />
                  Add Random Component
                </button>

                {/* Final Calculations card */}
                <div className="bg-[#FAF8F5] border border-slate-100 rounded-2xl p-4.5 w-full sm:max-w-sm space-y-2 text-xs font-mono text-slate-500 shadow-sm">
                  <div className="flex justify-between">
                    <span>Subtotal Base Rate:</span>
                    <span className="text-slate-800 font-semibold font-mono">₹{subtotal.toLocaleString('en-IN', {maximumFractionDigits: 0})}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Manufacturing SGST + CGST (State):</span>
                    <span className="text-[#D97706] font-semibold font-mono">₹{totalTax.toLocaleString('en-IN', {maximumFractionDigits: 0})}</span>
                  </div>
                  <div className="w-full h-px bg-slate-200/80 my-2"></div>
                  <div className="flex justify-between text-base font-bold text-slate-900">
                    <span className="font-sans font-bold text-slate-805">Grand Invoice Total:</span>
                    <span className="text-[#10B981] font-mono">₹{grandTotal.toLocaleString('en-IN', {maximumFractionDigits: 0})}</span>
                  </div>
                </div>
              </div>

              {/* Actions demo info */}
              <div className="flex items-center gap-3 bg-[#FAF8F5] border border-slate-100 p-3 rounded-xl text-xs text-slate-500">
                <span className="inline-block px-2.5 py-0.5 font-bold text-[9px] text-white bg-emerald-555 bg-[#10B981] rounded-full">SYSTEM OPTIMIZED</span>
                <span>Generating and submitting this invoice automatically posts debits to client ledgers and deducts respective component raw material stock units in the warehouse!</span>
              </div>
            </div>
          )}

          {activeTab === 'inventory' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-5">
                <div>
                  <span className="text-[10px] font-bold tracking-wider text-[#D97706] uppercase px-2.5 py-1 bg-[#D97706]/10 rounded-full border border-[#D97706]/20">LIVE FACTORY COMPONENT LEDGER</span>
                  <h3 className="text-sm font-semibold text-slate-800 mt-2">Active Depletion Matrices</h3>
                </div>
                <div className="text-xs text-slate-100/10 text-slate-450 font-mono">
                  Database Safe Status: <span className="text-emerald-600 font-bold">Active Sync</span>
                </div>
              </div>

              {/* Inventory Table */}
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs text-slate-600 minimum-w-[550px]">
                  <thead>
                    <tr className="border-b border-slate-100 text-slate-400 font-mono uppercase text-[9px] tracking-wider justify-between">
                      <th className="py-2.5">Component Label</th>
                      <th className="py-2.5 text-center">Batch SKU</th>
                      <th className="py-2.5 text-center">Current Stock</th>
                      <th className="py-2.5 text-center">Min Safety Limit</th>
                      <th className="py-2.5 text-center">Warehousing Bin</th>
                      <th className="py-2.5 text-center">Alert Status</th>
                      <th className="py-2.5 text-right">Adjust Stock</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {inventoryItems.map((item) => {
                      const isBelowSafety = item.stock < item.minStock;
                      return (
                        <tr key={item.id} className="hover:bg-[#FAF8F5]/30 transition-colors">
                          <td className="py-3 font-semibold text-slate-800">{item.name}</td>
                          <td className="py-3 text-center font-mono text-slate-500">{item.sku}</td>
                          <td className="py-3 text-center font-mono">
                            <span className={`px-2.5 py-1 rounded-md font-bold text-xs ${isBelowSafety ? 'bg-amber-100 text-[#D97706] border border-amber-200/40' : 'bg-slate-100 text-slate-800'}`}>
                              {item.stock} {item.unit}
                            </span>
                          </td>
                          <td className="py-3 text-center font-mono text-slate-400">{item.minStock} {item.unit}</td>
                          <td className="py-3 text-center text-slate-500">{item.location}</td>
                          <td className="py-3 text-center">
                            {isBelowSafety ? (
                              <span className="inline-flex items-center gap-1 text-[10px] bg-red-100 text-red-650 text-red-650 text-red-600 border border-red-200/40 px-2 py-0.5 rounded-full font-bold">
                                <AlertTriangle className="h-2.5 w-2.5 animate-bounce" /> Warning: Low
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1 text-[10px] bg-emerald-100 text-[#10B981] border border-emerald-200/30 px-2 py-0.5 rounded-full font-bold">
                                <CheckCircle className="h-2.5 w-2.5" /> Compliant
                              </span>
                            )}
                          </td>
                          <td className="py-3 text-right">
                            <div className="flex items-center justify-end gap-1">
                              <button 
                                onClick={() => adjustStock(item.id, -10)}
                                className="bg-[#FAF8F5] hover:bg-slate-50 px-2 py-1 text-[10px] font-bold text-slate-500 hover:text-slate-800 rounded-md border border-slate-200 font-mono transition-colors"
                                title="Subtract 10 Units"
                              >
                                -10
                              </button>
                              <button 
                                onClick={() => adjustStock(item.id, 10)}
                                className="bg-[#FAF8F5] hover:bg-slate-50 px-2 py-1 text-[10px] font-bold text-slate-500 hover:text-slate-800 rounded-md border border-slate-200 font-mono transition-colors"
                                title="Add 10 Units"
                              >
                                +10
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {/* Inventory alert explanation */}
              <div className="bg-[#FAF8F5] p-4 rounded-xl border border-slate-150 text-xs text-slate-500 space-y-2">
                <span className="font-mono text-[9px] bg-amber-100 text-[#D97706] border border-amber-200/30 px-2 py-0.5 rounded font-bold">PREDICTIVE STOCK TRIGGER</span>
                <p>Decrease component counts above to see the threshold alerts react. Below safety limit trigger alerts our predictive ordering system, automatically draft an email order for you, and updates your bulk supplier log.</p>
              </div>
            </div>
          )}

          {activeTab === 'reports' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-5">
                <div>
                  <span className="text-[10px] font-bold tracking-wider text-[#10B981] uppercase px-2.5 py-1 bg-[#10B981]/10 rounded-full border border-[#10B981]/20">MANUFACTURING ANALYTICS</span>
                  <h3 className="text-sm font-semibold text-slate-800 mt-2">Production Volume & Margins</h3>
                </div>
                <div className="text-xs text-slate-500 font-mono">
                  Interval: <span className="text-[#D97706] bg-[#FAF8F5] px-2.5 py-1 rounded-md border border-slate-200">Month-over-Month</span>
                </div>
              </div>

              {/* High-fidelity SVG Graph Simulation */}
              <div className="bg-[#FAF8F5] p-5 rounded-2xl border border-slate-100 shadow-sm">
                <div className="flex items-center justify-between text-xs text-slate-500 mb-4 bg-white p-2.5 rounded-xl border border-slate-100/80">
                  <span className="flex items-center gap-1.5 font-bold text-slate-700">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#D97706]"></span> Gross Billing Revenue (MoM)
                  </span>
                  <span className="flex items-center gap-1.5 font-bold text-slate-700">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#10B981]"></span> Net Profit Margin Output
                  </span>
                </div>

                <div className="relative h-48 w-full">
                  {/* Grid Lines */}
                  <div className="absolute inset-x-0 top-0 h-[100%] border-b border-slate-100/50 flex flex-col justify-between text-[9px] font-mono text-slate-400 select-none">
                    <div className="w-full text-right border-b border-slate-50 pb-1">₹3,000,000</div>
                    <div className="w-full text-right border-b border-slate-50 pb-1">₹2,000,000</div>
                    <div className="w-full text-right border-b border-slate-50 pb-1">₹1,000,000</div>
                    <div className="w-full text-right pb-1">₹0</div>
                  </div>

                  {/* SVG Graph Paths */}
                  <svg className="absolute inset-0 w-full h-full overflow-visible" preserveAspectRatio="none">
                    {/* Dark/Gold copper area gradient */}
                    <defs>
                      <linearGradient id="grad-copper" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#D97706" stopOpacity="0.25" />
                        <stop offset="100%" stopColor="#D97706" stopOpacity="0.0" />
                      </linearGradient>
                      <linearGradient id="grad-emerald" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#10B981" stopOpacity="0.15" />
                        <stop offset="100%" stopColor="#10B981" stopOpacity="0.0" />
                      </linearGradient>
                    </defs>

                    {/* Copper Revenue Graph Line */}
                    <path 
                      d="M 10,140 Q 90,120 180,60 T 360,70 T 540,30" 
                      fill="none" 
                      stroke="#D97706" 
                      strokeWidth="3.5" 
                      strokeLinecap="round"
                    />
                    <path 
                      d="M 10,140 Q 90,120 180,60 T 360,70 T 540,30 L 540,180 L 10,180 Z" 
                      fill="url(#grad-copper)" 
                    />

                    {/* Emerald Margin Graph Line */}
                    <path 
                      d="M 10,165 Q 90,145 180,110 T 360,95 T 540,80" 
                      fill="none" 
                      stroke="#10B981" 
                      strokeWidth="2.5" 
                      strokeLinecap="round"
                    />
                    <path 
                      d="M 10,165 Q 90,145 180,110 T 360,95 T 540,80 L 540,180 L 10,180 Z" 
                      fill="url(#grad-emerald)" 
                    />

                    {/* Nodes plotting */}
                    <circle cx="180" cy="60" r="4.5" className="fill-white stroke-[#D97706] stroke-[2.5]" />
                    <circle cx="360" cy="70" r="4.5" className="fill-white stroke-[#D97706] stroke-[2.5]" />
                    <circle cx="540" cy="30" r="4.5" className="fill-white stroke-[#D97706] stroke-[2.5]" />

                    <circle cx="180" cy="110" r="4" className="fill-white stroke-[#10B981] stroke-[2]" />
                    <circle cx="360" cy="95" r="4" className="fill-white stroke-[#10B981] stroke-[2]" />
                    <circle cx="540" cy="80" r="4" className="fill-white stroke-[#10B981] stroke-[2]" />
                  </svg>
                </div>

                {/* Timeline labels */}
                <div className="flex justify-between text-[10px] font-mono text-slate-400 mt-2 select-none">
                  <span>Q3 FY25</span>
                  <span>Q4 FY25</span>
                  <span>Q1 FY26 (Initial)</span>
                  <span>Q2 FY26 (Eliyo Installed)</span>
                </div>
              </div>

              {/* Grid cards statistics */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="bg-[#FAF8F5] p-4 rounded-xl border border-slate-100 shadow-sm">
                  <div className="text-slate-400 font-mono text-[9px] uppercase tracking-wider">Average Batch Margin</div>
                  <div className="text-xl font-bold text-[#10B981] mt-1 font-display">42.8%</div>
                  <div className="text-[10px] text-slate-500 mt-0.5">+4.2% optimized this quarter</div>
                </div>
                <div className="bg-[#FAF8F5] p-4 rounded-xl border border-slate-100 shadow-sm">
                  <div className="text-slate-400 font-mono text-[9px] uppercase tracking-wider">HSN Tax Recalculation</div>
                  <div className="text-xl font-bold text-slate-800 mt-1 font-display">₹4.82L</div>
                  <div className="text-[10px] text-slate-500 mt-0.5">Automated and compiled for GSTR</div>
                </div>
                <div className="bg-[#FAF8F5] p-4 rounded-xl border border-slate-100 shadow-sm">
                  <div className="text-slate-400 font-mono text-[9px] uppercase tracking-wider">Scrap Rate Minimization</div>
                  <div className="text-xl font-bold text-[#D97706] mt-1 font-display">1.4%</div>
                  <div className="text-[10px] text-slate-500 mt-0.5">Historical record low wastage</div>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* Decorative Foot Note */}
      <div className="border-t border-slate-100 bg-[#FAF8F5] p-3.5 text-center text-[10px] font-mono text-slate-400 tracking-wider">
        INTEGRATES INTERNALLY WITH TALLY, TAX HUB, SAP CONNECT, AND CUSTOM RAW SCANNERS via API
      </div>
    </div>
  );
}
