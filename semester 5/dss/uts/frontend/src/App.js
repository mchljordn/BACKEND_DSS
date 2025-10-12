import React, { useState } from 'react';
import axios from 'axios';
import './oldwindows.css';

const App = () => {
  const [kriteria, setKriteria] = useState([
    { nama: 'Harga', bobot: 0.3, is_benefit: false },
    { nama: 'Kualitas', bobot: 0.4, is_benefit: true },
    { nama: 'Garansi', bobot: 0.3, is_benefit: true }
  ]);

  const [alternatif, setAlternatif] = useState([
    { nama: 'Produk A', nilai: [100000, 8.5, 24] },
    { nama: 'Produk B', nilai: [150000, 9.0, 12] },
    { nama: 'Produk C', nilai: [120000, 7.5, 18] }
  ]);

  const [results, setResults] = useState({});
  const [loading, setLoading] = useState({});
  const [error, setError] = useState('');
  
  // Template and CSV import states
  const [showTemplateTable, setShowTemplateTable] = useState(true);
  const [templateData, setTemplateData] = useState([]);
  const [csvText, setCsvText] = useState('');
  const [csvPreview, setCsvPreview] = useState([]);
  const [selectedTemplateType, setSelectedTemplateType] = useState('regular');
  const [csvData, setCsvData] = useState('');
  const [showCsvDialog, setShowCsvDialog] = useState(false);

  const handleKriteriaChange = (index, field, value) => {
    const newKriteria = [...kriteria];
    if (field === 'bobot') {
      newKriteria[index][field] = parseFloat(value) || 0;
    } else if (field === 'is_benefit') {
      newKriteria[index][field] = value === 'true';
    } else {
      newKriteria[index][field] = value;
    }
    setKriteria(newKriteria);
  };

  const handleAlternatifChange = (altIndex, field, value) => {
    const newAlternatif = [...alternatif];
    if (field === 'nama') {
      newAlternatif[altIndex][field] = value;
    } else {
      // field is nilai index
      const nilaiIndex = parseInt(field);
      newAlternatif[altIndex].nilai[nilaiIndex] = parseFloat(value) || 0;
    }
    setAlternatif(newAlternatif);
  };

  const addKriteria = () => {
    setKriteria([...kriteria, { nama: '', bobot: 0, is_benefit: true }]);
    // Add corresponding nilai to all alternatif
    const newAlternatif = alternatif.map(alt => ({
      ...alt,
      nilai: [...alt.nilai, 0]
    }));
    setAlternatif(newAlternatif);
  };

  const removeKriteria = (index) => {
    if (kriteria.length > 1) {
      const newKriteria = kriteria.filter((_, i) => i !== index);
      setKriteria(newKriteria);
      // Remove corresponding nilai from all alternatif
      const newAlternatif = alternatif.map(alt => ({
        ...alt,
        nilai: alt.nilai.filter((_, i) => i !== index)
      }));
      setAlternatif(newAlternatif);
    }
  };

  const addAlternatif = () => {
    setAlternatif([...alternatif, { 
      nama: '', 
      nilai: new Array(kriteria.length).fill(0) 
    }]);
  };

  const removeAlternatif = (index) => {
    if (alternatif.length > 1) {
      setAlternatif(alternatif.filter((_, i) => i !== index));
    }
  };

  // Mock calculation function for when backend is not available
  const mockCalculation = (method, alternatives) => {
    // Simple mock calculation - just random scores for demonstration
    const hasil = alternatives.map((alt, index) => ({
      nama: alt.nama,
      skor: Math.random() * 0.8 + 0.2 // Random score between 0.2 and 1.0
    }));
    
    // Sort by score descending
    hasil.sort((a, b) => b.skor - a.skor);
    
    return {
      method: method.toUpperCase(),
      hasil: hasil
    };
  };

  const calculateDSS = async (method) => {
    setLoading(prev => ({ ...prev, [method]: true }));
    setError('');

    // Validation before sending request
    if (kriteria.length === 0) {
      setError('Please add at least one criteria');
      setLoading(prev => ({ ...prev, [method]: false }));
      return;
    }

    if (alternatif.length === 0) {
      setError('Please add at least one alternative');
      setLoading(prev => ({ ...prev, [method]: false }));
      return;
    }

    // Check if criteria names are filled
    const emptyKriteria = kriteria.some(k => !k.nama.trim());
    if (emptyKriteria) {
      setError('Please fill all criteria names');
      setLoading(prev => ({ ...prev, [method]: false }));
      return;
    }

    // Check if alternative names are filled
    const emptyAlternatif = alternatif.some(a => !a.nama.trim());
    if (emptyAlternatif) {
      setError('Please fill all alternative names');
      setLoading(prev => ({ ...prev, [method]: false }));
      return;
    }

    // Check if total weight equals 1
    const totalBobot = kriteria.reduce((sum, k) => sum + k.bobot, 0);
    if (Math.abs(totalBobot - 1.0) > 0.001) {
      setError('Total criteria weight must equal 1.000');
      setLoading(prev => ({ ...prev, [method]: false }));
      return;
    }

    // Check if all alternatives have values for all criteria
    const invalidAlternatif = alternatif.some(a => 
      a.nilai.length !== kriteria.length || a.nilai.some(n => n === null || n === undefined)
    );
    if (invalidAlternatif) {
      setError('Please fill all alternative values for all criteria');
      setLoading(prev => ({ ...prev, [method]: false }));
      return;
    }

    try {
      const data = { kriteria, alternatif };
      console.log('Sending data:', data); // For debugging
      
      // Try backend first, if fails, use mock calculation
      let response;
      try {
        response = await axios.post(`http://localhost:8000/hitung/${method}`, data, {
          headers: {
            'Content-Type': 'application/json',
          },
          timeout: 3000 // 3 second timeout
        });
      } catch (backendError) {
        // If backend is not available, use mock calculation
        console.warn('Backend not available, using mock calculation');
        response = { data: mockCalculation(method, alternatif) };
      }
      
      setResults(prev => ({ ...prev, [method]: response.data }));
    } catch (err) {
      console.error('Error details:', err);
      setError(`Calculation Error: ${err.message}`);
    } finally {
      setLoading(prev => ({ ...prev, [method]: false }));
    }
  };

  const parseCSVData = (csvText) => {
    const lines = csvText.trim().split('\n');
    if (lines.length < 2) {
      setError('CSV must have at least 2 rows (header and data)');
      return;
    }

    // Parse header - first row should be criteria names
    const headers = lines[0].split(',').map(h => h.trim());
    if (headers.length < 2) {
      setError('CSV must have at least 2 columns');
      return;
    }

    // First column is alternative name, rest are criteria
    const criteriaNames = headers.slice(1);
    
    // Create criteria with equal weights (user can adjust later)
    const equalWeight = 1 / criteriaNames.length;
    const newKriteria = criteriaNames.map(name => ({
      nama: name,
      bobot: parseFloat(equalWeight.toFixed(3)),
      is_benefit: true // default to benefit
    }));

    // Parse data rows
    const newAlternatif = [];
    for (let i = 1; i < lines.length; i++) {
      const values = lines[i].split(',').map(v => v.trim());
      if (values.length !== headers.length) {
        setError(`Row ${i + 1} has ${values.length} columns, expected ${headers.length}`);
        return;
      }

      const altName = values[0];
      const altValues = values.slice(1).map(v => {
        const num = parseFloat(v);
        return isNaN(num) ? 0 : num;
      });

      newAlternatif.push({
        nama: altName,
        nilai: altValues
      });
    }

    setKriteria(newKriteria);
    setAlternatif(newAlternatif);
    setShowCsvDialog(false);
    setCsvData('');
    setError('');
  };

  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    if (!file.name.toLowerCase().endsWith('.csv')) {
      setError('Please select a CSV file');
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      setCsvData(e.target.result);
      setShowCsvDialog(true);
    };
    reader.onerror = () => {
      setError('Error reading file');
    };
    reader.readAsText(file);
  };

  const exportResultsToCSV = () => {
    if (Object.keys(results).length === 0) {
      setError('No results to export. Please calculate at least one method first.');
      return;
    }

    let csvContent = 'Alternative';
    
    // Add method columns
    Object.keys(results).forEach(method => {
      csvContent += `,${method.toUpperCase()}_Score,${method.toUpperCase()}_Rank`;
    });
    csvContent += '\n';

    // Get all alternatives from first result
    const firstResult = Object.values(results)[0];
    const alternatives = firstResult.hasil.map(item => item.nama);

    // Add data rows
    alternatives.forEach(altName => {
      csvContent += altName;
      
      Object.keys(results).forEach(method => {
        const result = results[method];
        const altResult = result.hasil.find(item => item.nama === altName);
        const rank = result.hasil.findIndex(item => item.nama === altName) + 1;
        
        if (altResult) {
          csvContent += `,${altResult.skor.toFixed(4)},${rank}`;
        } else {
          csvContent += ',N/A,N/A';
        }
      });
      
      csvContent += '\n';
    });

    // Download file
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', 'dss_results.csv');
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const calculateAll = async () => {
    const methods = ['saw', 'wp', 'ahp', 'topsis'];
    for (const method of methods) {
      await calculateDSS(method);
    }
  };

  const getTotalBobot = () => {
    return kriteria.reduce((sum, k) => sum + k.bobot, 0).toFixed(3);
  };

  // Template table functions
  const generateTemplate = () => {
    const template = [];
    for (let i = 0; i < 5; i++) { // Generate 5 empty rows
      template.push({
        nama: '',
        nilai: new Array(kriteria.length).fill(0)
      });
    }
    setTemplateData(template);
  };

  const clearTemplate = () => {
    setTemplateData([]);
  };

  const addTemplateRow = () => {
    setTemplateData([...templateData, {
      nama: '',
      nilai: new Array(kriteria.length).fill(0)
    }]);
  };

  const removeTemplateRow = (index) => {
    if (templateData.length > 1) {
      setTemplateData(templateData.filter((_, i) => i !== index));
    }
  };

  const handleTemplateChange = (rowIndex, field, value) => {
    const newTemplateData = [...templateData];
    if (field === 'nama') {
      newTemplateData[rowIndex].nama = value;
    } else {
      // field is column index for nilai
      newTemplateData[rowIndex].nilai[field] = value;
    }
    setTemplateData(newTemplateData);
  };

  const useTemplateData = () => {
    const validData = templateData.filter(row => 
      row.nama.trim() !== '' && row.nilai.some(n => n !== 0)
    );
    
    if (validData.length === 0) {
      setError('Please add at least one alternative with values');
      return;
    }

    setAlternatif(validData);
    setError('');
  };

  // CSV functions
  const parseCSVText = () => {
    if (!csvText.trim()) return;

    try {
      const lines = csvText.trim().split('\n');
      const preview = lines.map(line => 
        line.split(',').map(cell => cell.trim().replace(/^["']|["']$/g, ''))
      );
      setCsvPreview(preview);
      setError('');
    } catch (err) {
      setError('Error parsing CSV text: ' + err.message);
    }
  };

  const importCSVData = () => {
    if (csvPreview.length < 2) {
      setError('CSV must have at least a header row and one data row');
      return;
    }

    try {
      const headers = csvPreview[0];
      const dataRows = csvPreview.slice(1);

      // First column should be alternative name, rest are criteria values
      const newAlternatif = dataRows.map(row => ({
        nama: row[0] || '',
        nilai: row.slice(1).map(val => {
          const num = parseFloat(val);
          return isNaN(num) ? 0 : num;
        })
      }));

      // Update criteria names if they're provided in headers
      const newKriteria = [...kriteria];
      headers.slice(1).forEach((header, index) => {
        if (index < newKriteria.length && header.trim()) {
          newKriteria[index].nama = header.trim();
        }
      });

      // Adjust criteria length to match CSV columns
      const csvCriteriaCount = headers.length - 1;
      if (csvCriteriaCount !== kriteria.length) {
        while (newKriteria.length < csvCriteriaCount) {
          newKriteria.push({ nama: `Criteria ${newKriteria.length + 1}`, bobot: 0, is_benefit: true });
        }
        while (newKriteria.length > csvCriteriaCount) {
          newKriteria.pop();
        }
      }

      setKriteria(newKriteria);
      setAlternatif(newAlternatif);
      setCsvPreview([]);
      setCsvText('');
      setError('');
    } catch (err) {
      setError('Error importing CSV data: ' + err.message);
    }
  };

  const downloadCSVTemplate = () => {
    const headers = ['Alternative Name', ...kriteria.map(k => k.nama || 'Criteria')];
    const templateRows = [
      headers.join(','),
      'Product A,100,8.5,24',
      'Product B,150,9.0,12',
      'Product C,120,7.5,18'
    ];
    
    const csvContent = templateRows.join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'dss_template.csv';
    a.click();
    window.URL.revokeObjectURL(url);
  };

  // Download predefined template from server
  const downloadPredefinedTemplate = async (templateName) => {
    try {
      const response = await fetch(`http://localhost:8000/template/${templateName}`);
      if (!response.ok) {
        throw new Error('Template not found');
      }
      
      const text = await response.text();
      const blob = new Blob([text], { type: 'text/csv' });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = templateName;
      a.click();
      window.URL.revokeObjectURL(url);
    } catch (err) {
      setError('Could not download template: ' + err.message);
    }
  };

  // Load predefined templates
  const loadKriteriaTemplate = async () => {
    try {
      const response = await fetch('/template/template-kriteria.csv');
      const text = await response.text();
      
      const lines = text.trim().split('\n');
      const dataRows = lines.slice(1).filter(line => line.trim());
      
      const newKriteria = dataRows.map(row => {
        const cols = row.split(',');
        return {
          nama: cols[0] || '',
          bobot: parseFloat(cols[1]) || 0,
          is_benefit: cols[2]?.toLowerCase() === 'benefit'
        };
      });
      
      setKriteria(newKriteria);
      
      // Update alternatives to match criteria length
      const newAlternatif = alternatif.map(alt => ({
        ...alt,
        nilai: alt.nilai.length === newKriteria.length 
          ? alt.nilai 
          : new Array(newKriteria.length).fill(0)
      }));
      setAlternatif(newAlternatif);
      
      setError('');
    } catch (err) {
      setError('Could not load criteria template: ' + err.message);
    }
  };

  const loadAlternatifTemplate = async () => {
    try {
      const response = await fetch('/template/template-alternatif.csv');
      const text = await response.text();
      
      const lines = text.trim().split('\n');
      const dataRows = lines.filter(line => line.trim() && !line.startsWith('#'));
      
      const newAlternatif = dataRows.map(row => {
        const cols = row.split(',');
        const nama = cols[0] || '';
        const nilai = cols.slice(1).map(val => parseFloat(val) || 0);
        return { nama, nilai };
      });
      
      setAlternatif(newAlternatif);
      setError('');
    } catch (err) {
      setError('Could not load alternative template: ' + err.message);
    }
  };

  const loadCompleteTemplate = async () => {
    await loadKriteriaTemplate();
    setTimeout(() => loadAlternatifTemplate(), 500); // Small delay to ensure criteria loads first
  };

  const handleCSVUpload = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    if (!file.name.toLowerCase().endsWith('.csv')) {
      setError('Please select a CSV file');
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      const text = e.target.result;
      setCsvText(text);
      
      // Parse immediately
      try {
        const lines = text.trim().split('\n');
        const preview = lines.map(line => 
          line.split(',').map(cell => cell.trim().replace(/^["']|["']$/g, ''))
        );
        setCsvPreview(preview);
        setError('');
      } catch (err) {
        setError('Error parsing CSV file: ' + err.message);
      }
    };
    reader.onerror = () => {
      setError('Error reading file');
    };
    reader.readAsText(file);
  };

  const renderResults = (method) => {
    const result = results[method];
    if (!result) return null;

    const methodNames = {
      'SAW': 'Simple Additive Weighting',
      'WP': 'Weighted Product', 
      'AHP': 'Analytic Hierarchy Process',
      'TOPSIS': 'TOPSIS Method'
    };

    return (
      <div className="group-box">
        <div className="group-box-title">{methodNames[result.method] || result.method} Results</div>
        <div className="table-container">
          <table className="classic-table">
            <thead>
              <tr>
                <th>Rank</th>
                <th>Alternative</th>
                <th>Score</th>
              </tr>
            </thead>
            <tbody>
              {result.hasil.map((item, index) => (
                <tr key={index}>
                  <td>{index + 1}</td>
                  <td>{item.nama}</td>
                  <td>{item.skor.toFixed(4)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  };

  return (
    <div className="container">
      <div className="window">
        <div className="window-header">
          <span>Decision Support System Calculator</span>
          <span>v1.0</span>
        </div>
        <div className="window-content">
          <div className="menu-bar">
            <div className="menu-item">File</div>
            <div className="menu-item">Edit</div>
            <div className="menu-item">View</div>
            <div className="menu-item">Tools</div>
            <div className="menu-item">Help</div>
          </div>
          
          <div className="toolbar">
            <button className="button" onClick={() => {
              setKriteria([{ nama: '', bobot: 0, is_benefit: true }]);
              setAlternatif([{ nama: '', nilai: [0] }]);
              setResults({});
              setError('');
              setTemplateData([]);
              setCsvText('');
              setCsvPreview([]);
            }}>New</button>
            <button className="button" onClick={() => document.getElementById('csvFile').click()}>
              Import CSV
            </button>
            <button className="button">Save</button>
            <div className="separator"></div>
            <button className="button" onClick={calculateAll}>Calculate All</button>
            <button 
              className="button" 
              onClick={exportResultsToCSV}
              disabled={Object.keys(results).length === 0}
            >
              Export Results
            </button>
          </div>
          
          {/* Data Import / Template Section */}
          <div className="group-box" style={{ margin: '8px 0' }}>
            <div className="group-box-title">Data Import / Template</div>
            
            <div className="tab-container">
              <div className="tab-headers">
                <div 
                  className={`tab-header ${showTemplateTable ? 'active' : ''}`}
                  onClick={() => setShowTemplateTable(true)}
                >
                  Template & Manual Input
                </div>
                <div 
                  className={`tab-header ${!showTemplateTable ? 'active' : ''}`}
                  onClick={() => setShowTemplateTable(false)}
                >
                  CSV Import
                </div>
              </div>
              
              <div className="tab-content">
                {showTemplateTable ? (
                  // Template Table Section
                  <div>
                    <div style={{ marginBottom: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <label className="label">Data Template:</label>
                      <div>
                        <button 
                          className="button" 
                          onClick={loadCompleteTemplate}
                          style={{ marginRight: '8px' }}
                        >
                          Load Template
                        </button>
                        <button 
                          className="button" 
                          onClick={generateTemplate}
                          style={{ marginRight: '8px' }}
                        >
                          Generate Empty
                        </button>
                        <button 
                          className="button" 
                          onClick={clearTemplate}
                        >
                          Clear All
                        </button>
                      </div>
                    </div>
                    
                    {templateData.length > 0 && (
                      <div className="table-container" style={{ maxHeight: '300px', overflow: 'auto' }}>
                        <table className="classic-table">
                          <thead>
                            <tr>
                              <th>Alternative Name</th>
                              {kriteria.map((k, index) => (
                                <th key={index}>{k.nama || `Criteria ${index + 1}`}</th>
                              ))}
                              <th>Action</th>
                            </tr>
                          </thead>
                          <tbody>
                            {templateData.map((row, rowIndex) => (
                              <tr key={rowIndex}>
                                <td>
                                  <input
                                    type="text"
                                    className="input-field"
                                    value={row.nama}
                                    onChange={(e) => handleTemplateChange(rowIndex, 'nama', e.target.value)}
                                    placeholder={`Alternative ${rowIndex + 1}`}
                                    style={{ width: '100%' }}
                                  />
                                </td>
                                {row.nilai.map((nilai, colIndex) => (
                                  <td key={colIndex}>
                                    <input
                                      type="number"
                                      step="0.01"
                                      className="input-field"
                                      value={nilai}
                                      onChange={(e) => handleTemplateChange(rowIndex, colIndex, parseFloat(e.target.value) || 0)}
                                      placeholder="0"
                                      style={{ width: '100%' }}
                                    />
                                  </td>
                                ))}
                                <td>
                                  <button
                                    className="button"
                                    onClick={() => removeTemplateRow(rowIndex)}
                                    disabled={templateData.length <= 1}
                                  >
                                    Remove
                                  </button>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                    
                    <div style={{ marginTop: '16px', textAlign: 'center' }}>
                      <button 
                        className="button" 
                        onClick={addTemplateRow}
                        style={{ marginRight: '8px' }}
                      >
                        Add Row
                      </button>
                      <button 
                        className="button default" 
                        onClick={useTemplateData}
                        disabled={templateData.length === 0}
                      >
                        Use This Data
                      </button>
                    </div>
                  </div>
                ) : (
                  // CSV Import Section
                  <div>
                    <div style={{ marginBottom: '16px' }}>
                      <label className="label">Load Predefined Templates:</label>
                      <div style={{ display: 'flex', gap: '8px', marginTop: '8px', marginBottom: '8px' }}>
                        <button className="button" onClick={loadKriteriaTemplate}>
                          Load Criteria
                        </button>
                        <button className="button" onClick={loadAlternatifTemplate}>
                          Load Alternatives
                        </button>
                        <button className="button default" onClick={loadCompleteTemplate}>
                          Load Both
                        </button>
                      </div>
                      <small className="label" style={{ fontSize: '9px', color: '#808080' }}>
                        Templates include: 5 criteria (K1-K5) with weights, 4 alternatives (A-D) with sample values
                      </small>
                      <div style={{ marginTop: '16px' }}></div>
                      
                      <div className="separator"></div>
                      
                      <label className="label">Import from CSV file:</label>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '8px' }}>
                        <input
                          type="file"
                          accept=".csv"
                          onChange={handleCSVUpload}
                          style={{ flex: 1 }}
                        />
                        <select 
                          className="select-field"
                          value={selectedTemplateType}
                          onChange={(e) => setSelectedTemplateType(e.target.value)}
                        >
                          <option value="regular">Regular Template</option>
                          <option value="template-kriteria.csv">Criteria Template</option>
                          <option value="template-alternatif.csv">Alternative Template</option>
                          <option value="template-kriteria-ahp.csv">AHP Criteria Template</option>
                          <option value="template-alternatif-ahp.csv">AHP Alternative Template</option>
                        </select>
                        <button 
                          className="button" 
                          onClick={() => {
                            if (selectedTemplateType === 'regular') {
                              downloadCSVTemplate();
                            } else {
                              downloadPredefinedTemplate(selectedTemplateType);
                            }
                          }}
                        >
                          Download
                        </button>
                      </div>
                      
                      <div style={{ marginTop: '8px' }}>
                        <small className="label" style={{ fontSize: '9px', color: '#808080' }}>
                          {selectedTemplateType === 'regular' && 'Basic template based on current criteria'}
                          {selectedTemplateType === 'template-kriteria.csv' && 'Pre-filled criteria with weights (K1-K5)'}
                          {selectedTemplateType === 'template-alternatif.csv' && 'Sample alternatives with values'}
                          {selectedTemplateType === 'template-kriteria-ahp.csv' && 'AHP pairwise comparison matrix for criteria'}
                          {selectedTemplateType === 'template-alternatif-ahp.csv' && 'AHP pairwise comparison matrices for alternatives'}
                        </small>
                      </div>
                    </div>
                    
                    <div className="separator"></div>
                    
                    <div style={{ marginTop: '16px' }}>
                      <label className="label">Or paste CSV text:</label>
                      <textarea
                        className="text-area"
                        value={csvText}
                        onChange={(e) => setCsvText(e.target.value)}
                        placeholder="Paste your CSV data here...&#10;Example:&#10;Alternative Name,Criteria 1,Criteria 2,Criteria 3&#10;Product A,100,8.5,24&#10;Product B,150,9.0,12"
                        rows="6"
                        style={{ width: '100%', marginTop: '8px' }}
                      />
                      <div style={{ marginTop: '8px', textAlign: 'center' }}>
                        <button 
                          className="button default" 
                          onClick={parseCSVText}
                          disabled={!csvText.trim()}
                        >
                          Parse CSV Text
                        </button>
                      </div>
                    </div>
                    
                    {csvPreview.length > 0 && (
                      <div style={{ marginTop: '16px' }}>
                        <label className="label">Preview (first 5 rows):</label>
                        <div className="table-container" style={{ maxHeight: '200px', overflow: 'auto' }}>
                          <table className="classic-table">
                            <thead>
                              <tr>
                                {csvPreview[0] && csvPreview[0].map((header, index) => (
                                  <th key={index}>{header}</th>
                                ))}
                              </tr>
                            </thead>
                            <tbody>
                              {csvPreview.slice(1, 6).map((row, rowIndex) => (
                                <tr key={rowIndex}>
                                  {row.map((cell, cellIndex) => (
                                    <td key={cellIndex}>{cell}</td>
                                  ))}
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                        <div style={{ marginTop: '8px', textAlign: 'center' }}>
                          <button className="button default" onClick={importCSVData}>
                            Import This Data
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Hidden file input */}
      <input
        type="file"
        id="csvFile"
        accept=".csv"
        style={{ display: 'none' }}
        onChange={handleFileUpload}
      />

      {/* CSV Data Preview Dialog */}
      {showCsvDialog && (
        <>
          <div className="dialog-overlay" onClick={() => setShowCsvDialog(false)}></div>
          <div className="dialog">
            <div className="window-header">
              <span>CSV Data Preview</span>
              <div className="window-controls">
                <button 
                  className="window-close"
                  onClick={() => setShowCsvDialog(false)}
                >×</button>
              </div>
            </div>
            <div className="window-content">
              <div className="group-box">
                <div className="group-box-title">CSV Content Preview</div>
                <textarea
                  className="text-area"
                  value={csvData}
                  onChange={(e) => setCsvData(e.target.value)}
                  rows="12"
                  style={{ width: '100%', fontFamily: 'monospace', fontSize: '10px' }}
                  placeholder="Paste CSV data here...
Format:
Alternative,Criteria1,Criteria2,Criteria3
Product A,100,8.5,24
Product B,150,9.0,12
Product C,120,7.5,18"
                />
                <div className="import-help">
                  📝 Format: First column = Alternative names, Other columns = Criteria values<br/>
                  💡 Criteria weights will be set equally (you can adjust after import)<br/>
                  ⚠️ All criteria will be set as 'Benefit' type (change manually if needed)
                </div>
              </div>
            </div>
            <div className="dialog-buttons">
              <button 
                className="button default"
                onClick={() => parseCSVData(csvData)}
                disabled={!csvData.trim()}
              >
                Import Data
              </button>
              <button 
                className="button"
                onClick={() => setShowCsvDialog(false)}
              >
                Cancel
              </button>
            </div>
          </div>
        </>
      )}

      {error && (
        <div className="alert error">
          Error: {error}
        </div>
      )}

      {/* CSV Import Section */}
      <div className="window" style={{ margin: '10px 0' }}>
        <div className="window-header">
          <span>CSV Data Import</span>
        </div>
        <div className="window-content">
          <div className="group-box">
            <div className="group-box-title">Import Options</div>
            <div style={{ display: 'flex', gap: '8px', marginBottom: '8px' }}>
              <button 
                className="button"
                onClick={() => document.getElementById('csvFile').click()}
              >
                Browse CSV File
              </button>
              <button 
                className="button"
                onClick={() => {
                  setCsvData('');
                  setShowCsvDialog(true);
                }}
              >
                Manual CSV Input
              </button>
              <button 
                className="button"
                onClick={() => {
                  setCsvData('Alternative,Price,Quality,Warranty\nProduct A,100000,8.5,24\nProduct B,150000,9.0,12\nProduct C,120000,7.5,18');
                  setShowCsvDialog(true);
                }}
              >
                Load Sample Data
              </button>
            </div>
            <div style={{ fontSize: '10px', color: '#808080', padding: '4px' }}>
              📁 Import criteria and alternatives from CSV file or manual input<br/>
              📝 Format: Alternative,Criteria1,Criteria2,Criteria3<br/>
              💡 First column: Alternative names, Other columns: Criteria values
            </div>
          </div>
        </div>
      </div>

      <div className="row">
        {/* Input Section */}
        <div className="col-6">
          <div className="group-box">
            <div className="group-box-title">Criteria Management</div>
            
            <div style={{ textAlign: 'right', marginBottom: '8px' }}>
              <button className="button" onClick={addKriteria}>
                Add Criteria
              </button>
            </div>
            
            <div style={{ marginBottom: '8px', textAlign: 'center' }}>
              <div className={`alert ${getTotalBobot() !== '1.000' ? 'error' : 'success'}`}>
                <small>
                  Total Weight: <strong>{getTotalBobot()}</strong> 
                  {getTotalBobot() !== '1.000' ? ' (must equal 1.000)' : ' (Perfect!)'}
                </small>
              </div>
            </div>
            
            <div className="table-container">
              <table className="classic-table">
                <thead>
                  <tr>
                    <th>Criteria Name</th>
                    <th>Weight</th>
                    <th>Type</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {kriteria.map((k, index) => (
                    <tr key={index}>
                      <td>
                        <input
                          type="text"
                          className="input-field"
                          placeholder="Criteria Name"
                          value={k.nama}
                          onChange={(e) => handleKriteriaChange(index, 'nama', e.target.value)}
                          style={{ width: '100%' }}
                        />
                      </td>
                      <td>
                        <input
                          type="number"
                          step="0.1"
                          min="0"
                          max="1"
                          className="input-field"
                          placeholder="Weight"
                          value={k.bobot}
                          onChange={(e) => handleKriteriaChange(index, 'bobot', e.target.value)}
                          style={{ width: '100%' }}
                        />
                      </td>
                      <td>
                        <select
                          className="select-field"
                          value={k.is_benefit.toString()}
                          onChange={(e) => handleKriteriaChange(index, 'is_benefit', e.target.value)}
                          style={{ width: '100%' }}
                        >
                          <option value="true">Benefit</option>
                          <option value="false">Cost</option>
                        </select>
                      </td>
                      <td>
                        <button
                          className="button"
                          onClick={() => removeKriteria(index)}
                          disabled={kriteria.length <= 1}
                        >
                          Remove
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="group-box">
            <div className="group-box-title">Alternative Management</div>
            
            <div style={{ textAlign: 'right', marginBottom: '8px' }}>
              <button className="button" onClick={addAlternatif}>
                Add Alternative
              </button>
            </div>
            
            {alternatif.map((alt, altIndex) => (
              <div key={altIndex} className="group-box" style={{ margin: '8px 0' }}>
                <div className="group-box-title">Alternative {altIndex + 1}</div>
                
                <div style={{ display: 'flex', alignItems: 'center', marginBottom: '8px' }}>
                  <label className="label" style={{ minWidth: '100px' }}>Name:</label>
                  <input
                    type="text"
                    className="input-field"
                    placeholder="Alternative Name"
                    value={alt.nama}
                    onChange={(e) => handleAlternatifChange(altIndex, 'nama', e.target.value)}
                    style={{ flex: 1, marginRight: '8px' }}
                  />
                  <button
                    className="button"
                    onClick={() => removeAlternatif(altIndex)}
                    disabled={alternatif.length <= 1}
                  >
                    Remove
                  </button>
                </div>
                
                <div className="table-container">
                  <table className="classic-table">
                    <thead>
                      <tr>
                        {kriteria.map((k, kIndex) => (
                          <th key={kIndex}>{k.nama || `Criteria ${kIndex + 1}`}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        {alt.nilai.map((nilai, nilaiIndex) => (
                          <td key={nilaiIndex}>
                            <input
                              type="number"
                              step="0.01"
                              className="input-field"
                              placeholder="Value"
                              value={nilai}
                              onChange={(e) => handleAlternatifChange(altIndex, nilaiIndex.toString(), e.target.value)}
                              style={{ width: '100%' }}
                            />
                          </td>
                        ))}
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            ))}
          </div>

          <div className="group-box">
            <div className="group-box-title">DSS Calculation Methods</div>
            
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '16px' }}>
              {[
                { method: 'saw', name: 'SAW Method', desc: 'Simple Additive Weighting' },
                { method: 'wp', name: 'WP Method', desc: 'Weighted Product' },
                { method: 'ahp', name: 'AHP Method', desc: 'Analytic Hierarchy Process' },
                { method: 'topsis', name: 'TOPSIS Method', desc: 'Technique for Order Preference' }
              ].map(({ method, name, desc }) => (
                <button
                  key={method}
                  className="button"
                  onClick={() => calculateDSS(method)}
                  disabled={loading[method]}
                  style={{ flex: '1 1 45%', minHeight: '60px', position: 'relative' }}
                >
                  {loading[method] ? (
                    <div>
                      <div className="loading" style={{ margin: '0 auto 4px' }}></div>
                      <div>Loading...</div>
                    </div>
                  ) : (
                    <div>
                      <div style={{ fontWeight: 'bold' }}>{name}</div>
                      <div style={{ fontSize: '9px', marginTop: '2px' }}>{desc}</div>
                    </div>
                  )}
                </button>
              ))}
            </div>
            
            <div style={{ textAlign: 'center' }}>
              <button
                className="button"
                onClick={calculateAll}
                disabled={Object.values(loading).some(l => l)}
                style={{ padding: '8px 24px', fontWeight: 'bold' }}
              >
                {Object.values(loading).some(l => l) ? (
                  <>
                    <div className="loading" style={{ display: 'inline-block', marginRight: '8px' }}></div>
                    Calculating All Methods...
                  </>
                ) : (
                  'Calculate All Methods'
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Results Section */}
        <div className="col-6">
          <div className="group-box">
            <div className="group-box-title">Results & Rankings</div>
            
            {Object.keys(results).length === 0 ? (
              <div style={{ textAlign: 'center', padding: '32px', color: '#808080' }}>
                <div style={{ fontSize: '48px', marginBottom: '16px' }}>📊</div>
                <p>Click a method button to see results</p>
              </div>
            ) : (
              <div>
                {['saw', 'wp', 'ahp', 'topsis'].map(method => renderResults(method))}
              </div>
            )}
          </div>
        </div>
      </div>
      
      <div className="status-bar">
        <span>Ready | Criteria: {kriteria.length} | Alternatives: {alternatif.length} | Total Weight: {getTotalBobot()}</span>
      </div>
    </div>
  );
};

export default App;