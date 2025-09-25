import React, { useState, useEffect } from 'react';
import { Download, FileText, RotateCcw } from 'lucide-react';
import './Component/cp.css';

const CPRCalculator = () => {
  const [formData, setFormData] = useState({
    name: '',
    so: '',
    dateTime: new Date().toISOString().slice(0, 16),
    grossWeight: '',
    tareWeight: '',
    bindingWeight: '',
    kgsPerMun: '',
    ratePerMun: '',
    roadCess: '',
    unloading: '',
    freightKeraya: '',
    weightKandType: 'Fixed (PKR)',
    weightKandValue: ''
  });

  const [calculatedValues, setCalculatedValues] = useState({
    netWeight: 0,
    manualBindingWeight: 0,
    muns: 0,
    totalAmount: 0,
    roadCessAmount: 0,
    unloadingAmount: 0,
    freightKeraya: 0,
    weightKandAmount: 0,
    netAmount: 0
  });

  // Calculate values whenever form data changes
  useEffect(() => {
    const gross = parseFloat(formData.grossWeight) || 0;
    const tare = parseFloat(formData.tareWeight) || 0;
    const binding = parseFloat(formData.bindingWeight) || 0;
    const kgsPerMun = parseFloat(formData.kgsPerMun) || 40;
    const ratePerMun = parseFloat(formData.ratePerMun) || 0;
    const roadCessRate = parseFloat(formData.roadCess) || 0;
    const unloadingRate = parseFloat(formData.unloading) || 0;
    const freightRate = parseFloat(formData.freightKeraya) || 0;
    const weightKandVal = parseFloat(formData.weightKandValue) || 0;

    const netWeight = gross - tare;
    const manualBindingWeight = Math.max(0, netWeight - binding);
    const muns = manualBindingWeight / kgsPerMun;
    const totalAmount = muns * ratePerMun;
    const roadCessAmount = muns * roadCessRate;
    const unloadingAmount = muns * unloadingRate;
    const freightAmount = muns * freightRate;
    const weightKandAmount =
      formData.weightKandType === 'Fixed (PKR)'
        ? weightKandVal
        : muns * weightKandVal;
    const netAmount =
      totalAmount -
      roadCessAmount -
      unloadingAmount -
      freightAmount -
      weightKandAmount;

    setCalculatedValues({
      netWeight,
      manualBindingWeight,
      muns,
      totalAmount,
      roadCessAmount,
      unloadingAmount,
      freightKeraya: freightAmount,
      weightKandAmount,
      netAmount
    });
  }, [formData]);

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value
    }));
  };

  const handleReset = () => {
    setFormData({
      name: '',
      so: '',
      dateTime: new Date().toISOString().slice(0, 16),
      grossWeight: '',
      tareWeight: '',
      bindingWeight: '',
      kgsPerMun: '',
      ratePerMun: '',
      roadCess: '',
      unloading: '',
      freightKeraya: '',
      weightKandType: 'Fixed (PKR)',
      weightKandValue: ''
    });
  };

  const handleDownloadCSV = () => {
    const csvData = [
      ['Field', 'Value'],
      ['Name', formData.name],
      ['S/O', formData.so],
      ['Date Time', formData.dateTime],
      ['Gross (kg)', formData.grossWeight],
      ['Tare (kg)', formData.tareWeight],
      ['Net (kg)', calculatedValues.netWeight.toFixed(2)],
      ['Binding (kg)', formData.bindingWeight],
      ['Manual Binding Weight (kg)', calculatedValues.manualBindingWeight.toFixed(2)],
      ['Muns', calculatedValues.muns.toFixed(2)],
      ['Rate Per Mun (PKR)', formData.ratePerMun],
      ['Total Amount (PKR)', calculatedValues.totalAmount.toFixed(2)],
      ['Road Cess (PKR)', calculatedValues.roadCessAmount.toFixed(2)],
      ['Unloading (PKR)', calculatedValues.unloadingAmount.toFixed(2)],
      ['Freight / Keraya (PKR)', calculatedValues.freightKeraya.toFixed(2)],
      ['Weight Kand (PKR)', calculatedValues.weightKandAmount.toFixed(2)],
      ['Net Amount (PKR)', calculatedValues.netAmount.toFixed(2)]
    ];

    const csvContent = csvData.map((row) => row.join(',')).join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `CPR_${formData.name || 'calculation'}_${new Date()
      .toISOString()
      .slice(0, 10)}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  const handleExportExcel = () => {
    // Simulate Excel export with CSV format
    handleDownloadCSV();
  };

  // ✅ Updated: Print only summary
  
  const handlePrintSummary = () => {
    const printContents = document.getElementById("summary-section").innerHTML;
    const originalContents = document.body.innerHTML;

    document.body.innerHTML = printContents;
    window.print();
    document.body.innerHTML = originalContents;
    window.location.reload();
    
     // restore React app
  };

  return (
    <div className="page-background">
      <div className="form-box">
        <h2 className="form-title">Salar Wala Kanta CPR</h2>

        <form className="form-grid">
          <div className="form-group">
            <label>Name</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => handleInputChange("name", e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>S/O</label>
            <input
              type="text"
              value={formData.so}
              onChange={(e) => handleInputChange("so", e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Date Time</label>
            <input
              type="datetime-local"
              value={formData.dateTime}
              onChange={(e) => handleInputChange("dateTime", e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Gross Weight (Kg)</label>
            <input
              type="number"
              value={formData.grossWeight}
              onChange={(e) => handleInputChange("grossWeight", e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Tare Weight (Kg)</label>
            <input
              type="number"
              value={formData.tareWeight}
              onChange={(e) => handleInputChange("tareWeight", e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Binding Weight (Kg)</label>
            <input
              type="number"
              value={formData.bindingWeight}
              onChange={(e) => handleInputChange("bindingWeight", e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Kgs Per Mun</label>
            <input
              type="number"
              value={formData.kgsPerMun}
              onChange={(e) => handleInputChange("kgsPerMun", e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Rate Per Mun (PKR)</label>
            <input
              type="number"
              value={formData.ratePerMun}
              onChange={(e) => handleInputChange("ratePerMun", e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Road Cess (PKR per Mun)</label>
            <input
              type="number"
              value={formData.roadCess}
              onChange={(e) => handleInputChange("roadCess", e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Unloading (PKR per Mun)</label>
            <input
              type="number"
              value={formData.unloading}
              onChange={(e) => handleInputChange("unloading", e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Freight / Keraya (PKR per Mun)</label>
            <input
              type="number"
              value={formData.freightKeraya}
              onChange={(e) =>
                handleInputChange("freightKeraya", e.target.value)
              }
            />
          </div>

          <div className="form-group">
            <label>Weight Kand Type</label>
            <select
              value={formData.weightKandType}
              onChange={(e) =>
                handleInputChange("weightKandType", e.target.value)
              }
            >
              <option>Fixed (PKR)</option>
              <option>Per Mun (PKR)</option>
            </select>
          </div>

          <div className="form-group">
            <label>Weight Kand Value (PKR)</label>
            <input
              type="number"
              value={formData.weightKandValue}
              onChange={(e) =>
                handleInputChange("weightKandValue", e.target.value)
              }
            />
          </div>
        </form>
        </div>
        
      {/* Action Buttons */}
      <div className="flex flex-wrap gap-2 mb-8">
        <button onClick={handleDownloadCSV} className="bg-blue-600 text-white px-4 py-2 rounded">Download CSV</button>
        <button onClick={handleExportExcel} className="bg-green-600 text-white px-4 py-2 rounded">Export to Excel</button>
        <button onClick={handlePrintSummary} className="bg-purple-600 text-white px-4 py-2 rounded">Print Summary</button>
        <button onClick={handleReset} className="bg-gray-600 text-white px-4 py-2 rounded">Reset</button>
      </div>

      {/* ✅ Summary Section with id */}
      <div id="summary-section" className="bg-gray-50 rounded-lg p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Salar Wala Kanta CPR</h2>
        <div className="grid grid-cols-3 gap-x-6 gap-y-2">
          <div className="flex justify-between py-1">
            <span>Name</span>
            <span>{formData.name || '-'}</span>
          </div>
          <div className="flex justify-between py-1">
            <span>S/O</span>
            <span>{formData.so || '-'}</span>
          </div>
          <div className="flex justify-between py-1">
            <span>Date </span>
            <span>{formData.dateTime ? new Date(formData.dateTime).toLocaleString() : ''}</span>
          </div>
          <div className="flex justify-between py-1">
            <span>Gross Weight (kg)</span>
            <span>{formData.grossWeight || '-'}</span>
          </div>
          <div className="flex justify-between py-1">
            <span>Tare Weight(kg)</span>
            <span>{formData.tareWeight || '-'}</span>
          </div>
          <div className="flex justify-between py-1">
            <span>Net  (kg)</span>
            <span>{calculatedValues.netWeight.toFixed(2)}</span>
          </div>
          <div className="flex justify-between py-1">
            <span>Binding Weight(kg)</span>
            <span>{formData.bindingWeight || '-'}</span>
          </div>
          <div className="flex justify-between py-1">
            <span>Net Weight (kg)</span>
            <span>{calculatedValues.manualBindingWeight.toFixed(2)}</span>
          </div>
          <div className="flex justify-between py-1">
            <span>Muns</span>
            <span>{calculatedValues.muns.toFixed(2)}</span>
          </div>
          <div className="flex justify-between py-1">
            <span>Rate Per Mun (PKR)</span>
            <span>{formData.ratePerMun || '-'}</span>
          </div>
          <div className="flex justify-between py-1">
            <span>Total Amount (PKR)</span>
            <span>{calculatedValues.totalAmount.toFixed(2)}</span>
          </div>
          <div className="flex justify-between py-1">
            <span>Road Cess (PKR)</span>
            <span>{calculatedValues.roadCessAmount.toFixed(2)}</span>
          </div>
          <div className="flex justify-between py-1">
            <span>Unloading (PKR)</span>
            <span>{calculatedValues.unloadingAmount.toFixed(2)}</span>
          </div>
          <div className="flex justify-between py-1">
            <span>Freight/Keraya (PKR)</span>
            <span>{calculatedValues.freightKeraya.toFixed(2)}</span>
          </div>
          <div className="flex justify-between py-1">
            <span>Weight Kand (PKR)</span>
            <span>{calculatedValues.weightKandAmount.toFixed(2)}</span>
          </div>
          <div className="flex justify-between py-1 font-bold border-t pt-2">
            <span>Net Amount (PKR)</span>
            <span>{calculatedValues.netAmount.toFixed(2)}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CPRCalculator;

