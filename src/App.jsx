import React, { useState, useMemo } from 'react';

function App() {
  const queryParams = new URLSearchParams(window.location.search);
  const urlId = queryParams.get('id'); 
  
  const [currentView, setCurrentView] = useState(urlId ? 'coordinator' : 'admin'); 
  const [adminTab, setAdminTab] = useState('institutions'); 
  
  const [selectedInstId, setSelectedInstId] = useState(null); 
  const [editInstData, setEditInstData] = useState(null); 

  const [sortConfig, setSortConfig] = useState({ key: 'id', direction: 'ascending' });

  const logoUrl = "/logo.png";

  const [institutions, setInstitutions] = useState([
    { 
      id: 1, name: 'בית יעקב מרכז', city: 'ירושלים', street: 'חנה 12', 
      coordinator: 'רחל כהן', phone: '050-1234567', phone2: '050-1112223',
      email: 'rachel@example.com', sector: 'חרדי', language: 'עברית',
      managerName: 'שרה לוי', managerPhone: '052-4445556',
      totalStudents: 83,
      status: 'פעיל', joinMonth: 'ינואר', costPerStudent: 10, paidAmount: 500,
      deliveryStatus: 'מוכן לאיסוף', shippingCompany: "ד'בסט",
      paymentStatus: 'שולם חלקית'
    },
    { 
      id: 2, name: 'בנות אלישבע', city: 'בית שמש', street: 'הירדן 4',
      coordinator: 'לאה לוי', phone: '052-7654321', phone2: '',
      email: 'lea@bnot.com', sector: 'חרדי', language: 'עברית',
      managerName: 'רבקה דן', managerPhone: '054-1231234',
      totalStudents: 120, 
      status: 'בתהליך', joinMonth: 'פברואר', costPerStudent: 12, paidAmount: 0,
      deliveryStatus: 'בהכנה', shippingCompany: "אחר",
      paymentStatus: 'ממתין לתשלום'
    },
    { 
      id: 3, name: 'אוהל שרה', city: 'בני ברק', street: 'רבי עקיבא 100',
      coordinator: 'שרה ישראלי', phone: '054-9876543', phone2: '',
      email: 'sara@ohel.com', sector: 'חרדי', language: 'עברית',
      managerName: 'חנה כהן', managerPhone: '050-9998887',
      totalStudents: 50, 
      status: 'לחזור אליה', joinMonth: 'פברואר', costPerStudent: 10, paidAmount: 500,
      deliveryStatus: 'סופק', shippingCompany: "ד'בסט",
      paymentStatus: 'שולם במלואו'
    },
  ]);

  const [allRequests, setAllRequests] = useState([
    { id: 101, instName: 'בית יעקב מרכז', date: '25/02/2026', title: 'אספקת חומרי הסברה', status: 'בתהליך' },
    { id: 102, instName: 'בנות אלישבע', date: '10/02/2026', title: 'איסוף תרומות קמפיין', status: 'הושלם' },
  ]);

  const sortedInstitutions = useMemo(() => {
    let sortableItems = [...institutions];
    if (sortConfig !== null) {
      sortableItems.sort((a, b) => {
        let aValue = a[sortConfig.key] || '';
        let bValue = b[sortConfig.key] || '';
        if (aValue < bValue) {
          return sortConfig.direction === 'ascending' ? -1 : 1;
        }
        if (aValue > bValue) {
          return sortConfig.direction === 'ascending' ? 1 : -1;
        }
        return 0;
      });
    }
    return sortableItems;
  }, [institutions, sortConfig]);

  const requestSort = (key) => {
    let direction = 'ascending';
    if (sortConfig && sortConfig.key === key && sortConfig.direction === 'ascending') {
      direction = 'descending';
    }
    setSortConfig({ key, direction });
  };

  const getSortIcon = (key) => {
    if (!sortConfig || sortConfig.key !== key) return ' ↕️';
    return sortConfig.direction === 'ascending' ? ' 🔼' : ' 🔽';
  };

  const updateInst = (id, field, value) => {
    setInstitutions(institutions.map(inst => inst.id === id ? { ...inst, [field]: value } : inst));
  };

  const handleInstStatusChange = (id, newStatus) => updateInst(id, 'status', newStatus);
  const handleInstDeliveryStatusChange = (id, newStatus) => updateInst(id, 'deliveryStatus', newStatus);
  const handleInstPaymentStatusChange = (id, newStatus) => updateInst(id, 'paymentStatus', newStatus);
  
  const handleReqStatusChange = (id, newStatus) => {
    setAllRequests(allRequests.map(req => req.id === id ? { ...req, status: newStatus } : req));
  };

  const [isInstModalOpen, setIsInstModalOpen] = useState(false);
  const [newInst, setNewInst] = useState({ name: '', city: '', coordinator: '', phone: '', status: 'חדש', joinMonth: 'מרץ', totalStudents: 0, costPerStudent: 10, paidAmount: 0, deliveryStatus: 'בהכנה', shippingCompany: "ד'בסט", paymentStatus: 'ממתין לתשלום' });

  const handleAddInstitution = (e) => {
    e.preventDefault();
    const newId = institutions.length > 0 ? Math.max(...institutions.map(i => i.id)) + 1 : 1;
    setInstitutions([...institutions, { id: newId, ...newInst }]);
    setIsInstModalOpen(false); 
    setNewInst({ name: '', city: '', coordinator: '', phone: '', status: 'חדש', joinMonth: 'מרץ', totalStudents: 0, costPerStudent: 10, paidAmount: 0, deliveryStatus: 'בהכנה', shippingCompany: "ד'בסט", paymentStatus: 'ממתין לתשלום' }); 
  };

  const handleEditChange = (field, value) => {
    setEditInstData(prev => ({ ...prev, [field]: value }));
  };

  const saveInstitutionChanges = () => {
    setInstitutions(institutions.map(inst => inst.id === editInstData.id ? editInstData : inst));
    setSelectedInstId(null); 
  };

  // --- צבעים וסגנונות ---
  const getStatusStyle = (status) => {
    const styles = {
      'פעיל': { bg: '#d4edda', text: '#155724' },
      'בתהליך': { bg: '#cce5ff', text: '#004085' },
      'סגור': { bg: '#f8d7da', text: '#721c24' },
      'חדש': { bg: '#fff3cd', text: '#856404' },
      'הושלם': { bg: '#d4edda', text: '#155724' },
      'לחזור אליה': { bg: '#e2e3e5', text: '#383d41' },
      'אישרו הצטרפות': { bg: '#d1ecf1', text: '#0c5460' }
    };
    return styles[status] || { bg: '#e2e3e5', text: '#383d41' };
  };

  const getGraphColor = (status) => {
    const colors = { 'פעיל': '#2ecc71', 'בתהליך': '#3498db', 'חדש': '#f39c12', 'סגור': '#e74c3c', 'לחזור אליה': '#9b59b6', 'אישרו הצטרפות': '#1abc9c' };
    return colors[status] || '#95a5a6';
  };

  const deliveryStatusesList = ['בהכנה', 'מוכן לאיסוף', 'נשלח', 'סופק'];
  const getDeliveryColor = (status) => {
    const colors = { 'בהכנה': '#f39c12', 'מוכן לאיסוף': '#3498db', 'נשלח': '#9b59b6', 'סופק': '#2ecc71' };
    return colors[status] || '#95a5a6';
  };

  const paymentStatusesList = ['ממתין לתשלום', 'שולם חלקית', 'שולם במלואו', 'פטור מתשלום'];
  const getPaymentColor = (status) => {
    const colors = { 'ממתין לתשלום': '#e74c3c', 'שולם חלקית': '#f39c12', 'שולם במלואו': '#2ecc71', 'פטור מתשלום': '#95a5a6' };
    return colors[status] || '#95a5a6';
  };

  // עוגת משלוחים (לפי כמות מוסדות)
  const generatePieChartGradient = () => {
    if (institutions.length === 0) return 'conic-gradient(#eee 0% 100%)';
    let gradientStops = [];
    let cumulativePercent = 0;
    deliveryStatusesList.forEach(status => {
      const count = institutions.filter(i => i.deliveryStatus === status).length;
      if (count > 0) {
        const percent = (count / institutions.length) * 100;
        gradientStops.push(`${getDeliveryColor(status)} ${cumulativePercent}% ${cumulativePercent + percent}%`);
        cumulativePercent += percent;
      }
    });
    return `conic-gradient(${gradientStops.join(', ')})`;
  };

  // עוגת תשלומים (לפי סכומי כסף בפועל!)
  const generatePaymentPieChartGradient = () => {
    const totalExpectedRevenue = institutions.reduce((sum, inst) => sum + ((inst.totalStudents || 0) * (inst.costPerStudent || 0)), 0);
    if (totalExpectedRevenue === 0) return 'conic-gradient(#eee 0% 100%)';
    
    let gradientStops = [];
    let cumulativePercent = 0;
    paymentStatusesList.forEach(status => {
      const sumInStatus = institutions
        .filter(i => i.paymentStatus === status)
        .reduce((sum, inst) => sum + ((inst.totalStudents || 0) * (inst.costPerStudent || 0)), 0);
        
      if (sumInStatus > 0) {
        const percent = (sumInStatus / totalExpectedRevenue) * 100;
        gradientStops.push(`${getPaymentColor(status)} ${cumulativePercent}% ${cumulativePercent + percent}%`);
        cumulativePercent += percent;
      }
    });
    return `conic-gradient(${gradientStops.join(', ')})`;
  };

  const instStatusesList = ['חדש', 'בתהליך', 'לחזור אליה', 'אישרו הצטרפות', 'פעיל', 'סגור'];
  const totalStudentsInSystem = institutions.reduce((sum, inst) => sum + (inst.totalStudents || 0), 0);

  return (
    <div dir="rtl" style={{ position: 'fixed', top: 0, bottom: 0, left: 0, right: 0, display: 'flex', flexDirection: 'column', fontFamily: 'Arial, sans-serif', backgroundColor: '#f4f5f7' }}>
      
      <style>{`
        .hover-row {
          transition: all 0.2s ease-in-out;
          background-color: white;
        }
        .hover-row:hover {
          transform: translateY(-3px);
          box-shadow: 0 6px 12px rgba(0,0,0,0.1);
          background-color: #f8fbff !important;
          z-index: 10;
          position: relative;
        }
        .clickable-th {
          cursor: pointer;
          transition: background-color 0.2s;
          user-select: none;
        }
        .clickable-th:hover {
          background-color: #e2e6ea !important;
        }
      `}</style>

      {/* סרגל עליון */}
      <div style={{ height: '65px', backgroundColor: 'white', borderBottom: '1px solid #e0e0e0', display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 20px', flexShrink: 0, boxShadow: '0 2px 4px rgba(0,0,0,0.05)', zIndex: 10 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
          <img src={logoUrl} alt="לוגו" style={{ height: '40px', objectFit: 'contain' }} />
          <div style={{ fontSize: '20px', color: '#333' }}><span style={{ fontWeight: 'bold', color: '#1a73e8' }}>משמרת השלום</span> | מגדל פיקוח ERP</div>
        </div>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
          <button onClick={() => setIsInstModalOpen(true)} style={{ backgroundColor: '#2ecc71', color: 'white', border: 'none', padding: '8px 20px', borderRadius: '5px', cursor: 'pointer', fontSize: '14px', fontWeight: 'bold', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
            ➕ הוסף מוסד חדש
          </button>
          
          <button onClick={() => setCurrentView(currentView === 'admin' ? 'coordinator' : 'admin')} style={{ backgroundColor: '#f39c12', color: 'white', border: 'none', padding: '8px 15px', borderRadius: '5px', cursor: 'pointer', fontSize: '13px', fontWeight: 'bold' }}>
            החלף לתצוגת {currentView === 'admin' ? 'רכזת' : 'מנהל'}
          </button>
          <div style={{ color: '#555', fontSize: '15px', fontWeight: 'bold', borderRight: '2px solid #eee', paddingRight: '15px' }}>מרדכי קליינר 👨‍💼</div>
        </div>
      </div>

      {currentView === 'admin' && (
        <div style={{ flex: 1, display: 'flex', overflow: 'hidden' }}>
          
          {/* תפריט צד */}
          <div style={{ width: '220px', backgroundColor: '#2c3e50', color: 'white', display: 'flex', flexDirection: 'column', fontSize: '15px', paddingTop: '20px', zIndex: 20 }}>
             <ul style={{ listStyle: 'none', padding: '0', margin: '0' }}>
              <li onClick={() => {setAdminTab('dashboard'); setSelectedInstId(null);}} style={{ padding: '15px 20px', color: adminTab === 'dashboard' ? '#fff' : '#bdc3c7', borderRight: adminTab === 'dashboard' ? '4px solid #f39c12' : '4px solid transparent', backgroundColor: adminTab === 'dashboard' ? '#34495e' : 'transparent', cursor: 'pointer' }}>📊 לוח בקרה וגרפים</li>
              <li onClick={() => {setAdminTab('institutions'); setSelectedInstId(null);}} style={{ padding: '15px 20px', color: adminTab === 'institutions' ? '#fff' : '#bdc3c7', borderRight: adminTab === 'institutions' ? '4px solid #f39c12' : '4px solid transparent', backgroundColor: adminTab === 'institutions' ? '#34495e' : 'transparent', cursor: 'pointer' }}>🏫 ניהול מוסדות (ERP)</li>
              <li onClick={() => {setAdminTab('deliveries'); setSelectedInstId(null);}} style={{ padding: '15px 20px', color: adminTab === 'deliveries' ? '#fff' : '#bdc3c7', borderRight: adminTab === 'deliveries' ? '4px solid #f39c12' : '4px solid transparent', backgroundColor: adminTab === 'deliveries' ? '#34495e' : 'transparent', cursor: 'pointer' }}>📦 ניהול משלוחים</li>
              <li onClick={() => {setAdminTab('payments'); setSelectedInstId(null);}} style={{ padding: '15px 20px', color: adminTab === 'payments' ? '#fff' : '#bdc3c7', borderRight: adminTab === 'payments' ? '4px solid #f39c12' : '4px solid transparent', backgroundColor: adminTab === 'payments' ? '#34495e' : 'transparent', cursor: 'pointer' }}>💰 גבייה ותשלומים</li>
              <li onClick={() => {setAdminTab('requests'); setSelectedInstId(null);}} style={{ padding: '15px 20px', color: adminTab === 'requests' ? '#fff' : '#bdc3c7', borderRight: adminTab === 'requests' ? '4px solid #f39c12' : '4px solid transparent', backgroundColor: adminTab === 'requests' ? '#34495e' : 'transparent', cursor: 'pointer' }}>📥 כל הפניות</li>
            </ul>
          </div>

          <div style={{ flex: 1, padding: '20px', overflowY: 'auto' }}>
            
            {/* 1. לוח בקרה */}
            {adminTab === 'dashboard' && (
              <div>
                <h2 style={{ marginTop: 0, color: '#2c3e50' }}>לוח בקרה וסטטיסטיקות</h2>
                <div style={{ display: 'flex', gap: '20px', marginBottom: '30px' }}>
                  <div style={{ flex: 1, backgroundColor: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 5px rgba(0,0,0,0.05)', borderBottom: '4px solid #3498db' }}>
                    <div style={{ fontSize: '14px', color: '#7f8c8d' }}>סה"כ מוסדות במערכת</div>
                    <div style={{ fontSize: '32px', fontWeight: 'bold', color: '#2c3e50' }}>{institutions.length}</div>
                  </div>
                  <div style={{ flex: 1, backgroundColor: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 5px rgba(0,0,0,0.05)', borderBottom: '4px solid #f39c12' }}>
                    <div style={{ fontSize: '14px', color: '#7f8c8d' }}>סה"כ תלמידות בארגון</div>
                    <div style={{ fontSize: '32px', fontWeight: 'bold', color: '#2c3e50' }}>{totalStudentsInSystem}</div>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '20px' }}>
                  <div style={{ flex: 1, backgroundColor: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 5px rgba(0,0,0,0.05)' }}>
                    <h3 style={{ marginTop: 0, fontSize: '16px', color: '#555' }}>סטטוס מוסדות כללי (פעילות)</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', marginTop: '20px' }}>
                      {instStatusesList.map(status => {
                        const count = institutions.filter(i => i.status === status).length;
                        if (count === 0) return null; 
                        const total = institutions.length || 1; 
                        const percent = Math.round((count / total) * 100);
                        const barColor = getGraphColor(status);

                        return (
                          <div key={status}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px', fontSize: '13px', fontWeight: 'bold', color: '#333' }}>
                              <span>{status}</span>
                              <span style={{ color: '#777' }}>{percent}% ({count} מוסדות)</span>
                            </div>
                            <div style={{ width: '100%', backgroundColor: '#eee', height: '20px', borderRadius: '10px', overflow: 'hidden' }}>
                              <div style={{ width: `${percent}%`, backgroundColor: barColor, height: '100%', transition: 'width 0.5s ease-in-out' }}></div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* 2. ניהול מוסדות - טבלה */}
            {adminTab === 'institutions' && !selectedInstId && (
              <div style={{ backgroundColor: 'white', borderRadius: '8px', padding: '20px', boxShadow: '0 2px 5px rgba(0,0,0,0.05)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '20px' }}>
                  <div>
                    <h2 style={{ margin: 0, color: '#2c3e50' }}>רשימת מוסדות הארגון</h2>
                    <div style={{ marginTop: '8px', fontSize: '14px', color: '#555', backgroundColor: '#f8f9fa', padding: '5px 10px', borderRadius: '5px', display: 'inline-block', border: '1px solid #e0e0e0' }}>
                      סה"כ מוסדות: <strong style={{color: '#1a73e8'}}>{institutions.length}</strong> | סה"כ תלמידות: <strong style={{color: '#f39c12'}}>{totalStudentsInSystem}</strong>
                    </div>
                  </div>
                </div>
                
                <table style={{ width: '100%', textAlign: 'right', borderCollapse: 'collapse', fontSize: '14px' }}>
                  <thead>
                    <tr style={{ backgroundColor: '#f8f9fa', borderBottom: '2px solid #dee2e6' }}>
                      <th className="clickable-th" onClick={() => requestSort('id')} style={{padding: '12px', color: '#495057'}}>מזהה {getSortIcon('id')}</th>
                      <th className="clickable-th" onClick={() => requestSort('name')} style={{padding: '12px', color: '#495057'}}>שם המוסד {getSortIcon('name')}</th>
                      <th className="clickable-th" onClick={() => requestSort('city')} style={{padding: '12px', color: '#495057'}}>עיר {getSortIcon('city')}</th>
                      <th className="clickable-th" onClick={() => requestSort('totalStudents')} style={{padding: '12px', color: '#495057'}}>תלמידות {getSortIcon('totalStudents')}</th>
                      <th className="clickable-th" onClick={() => requestSort('coordinator')} style={{padding: '12px', color: '#495057'}}>נציגה / רכזת {getSortIcon('coordinator')}</th>
                      <th className="clickable-th" onClick={() => requestSort('status')} style={{padding: '12px', color: '#495057'}}>סטטוס {getSortIcon('status')}</th>
                      <th style={{padding: '12px', color: '#495057'}}>פעולות</th>
                    </tr>
                  </thead>
                  <tbody>
                    {sortedInstitutions.map(inst => {
                      const statusStyle = getStatusStyle(inst.status);
                      return (
                        <tr key={inst.id} className="hover-row" style={{ borderBottom: '1px solid #eee' }}>
                          <td style={{padding: '12px', fontWeight: 'bold', color: '#777'}}>{inst.id}</td>
                          <td style={{padding: '12px', fontWeight: 'bold', color: '#333'}}>{inst.name}</td>
                          <td style={{padding: '12px'}}>{inst.city}</td>
                          <td style={{padding: '12px', fontWeight: 'bold', color: '#f39c12', fontSize: '15px'}}>👥 {inst.totalStudents || 0}</td>
                          <td style={{padding: '12px'}}>{inst.coordinator} <br/><span style={{fontSize:'12px', color:'#777'}}>{inst.phone}</span></td>
                          <td style={{padding: '12px'}}>
                            <select 
                              value={inst.status} 
                              onChange={(e) => handleInstStatusChange(inst.id, e.target.value)}
                              style={{ backgroundColor: statusStyle.bg, color: statusStyle.text, padding: '5px 10px', borderRadius: '15px', border: '1px solid transparent', fontSize: '12px', fontWeight: 'bold', cursor: 'pointer', outline: 'none' }}
                            >
                              {instStatusesList.map(s => <option key={s} value={s}>{s}</option>)}
                            </select>
                          </td>
                          <td style={{padding: '12px'}}>
                            <button onClick={() => {
                              setSelectedInstId(inst.id);
                              setEditInstData({ ...inst });
                            }} style={{ backgroundColor: '#f0f4f8', color: '#1a73e8', border: '1px solid #1a73e8', padding: '6px 12px', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}>
                              פתח כרטיס מלא ⚙️
                            </button>
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
            )}

            {/* כרטיס מוסד פנימי במצב עריכה */}
            {adminTab === 'institutions' && selectedInstId && editInstData && (
               <div style={{ backgroundColor: 'white', padding: '25px', borderRadius: '8px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>
               
               <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px', borderBottom: '2px solid #1a73e8', paddingBottom: '15px' }}>
                 <h2 style={{ margin: 0, display: 'flex', alignItems: 'center', gap: '10px' }}>
                   {editInstData.name} <span style={{fontSize: '16px', color: '#666', fontWeight: 'normal'}}>(מזהה: {editInstData.id})</span>
                 </h2>
                 <div style={{ display: 'flex', gap: '10px' }}>
                   <button onClick={() => setSelectedInstId(null)} style={{ background: '#f8d7da', color: '#721c24', border: '1px solid #f5c6cb', padding: '8px 20px', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold' }}>
                     ✖️ ביטול
                   </button>
                   <button onClick={saveInstitutionChanges} style={{ background: '#2ecc71', color: 'white', border: 'none', padding: '8px 25px', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold', fontSize: '15px', boxShadow: '0 2px 5px rgba(0,0,0,0.2)' }}>
                     💾 שמור שינויים
                   </button>
                 </div>
               </div>
 
               <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px' }}>
                 
                 <div style={{ border: '1px solid #eee', padding: '15px', borderRadius: '8px' }}>
                   <h3 style={{ color: '#1a73e8', marginTop: 0 }}>📋 פרטי מוסד וצוות</h3>
                   <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '14px' }}>
                     <label><b>עיר:</b> <input type="text" value={editInstData.city || ''} onChange={e => handleEditChange('city', e.target.value)} style={{padding:'5px', border:'1px solid #ccc', borderRadius:'4px'}} /></label>
                     <label><b>רחוב/כתובת:</b> <input type="text" value={editInstData.street || ''} onChange={e => handleEditChange('street', e.target.value)} style={{width: '60%', padding:'5px', border:'1px solid #ccc', borderRadius:'4px'}} /></label>
                     <label><b>מגזר:</b> <select value={editInstData.sector} onChange={e => handleEditChange('sector', e.target.value)} style={{padding:'5px'}}>
                       <option>חרדי</option><option>דתי לאומי</option><option>אחר</option>
                     </select></label>
                     <hr style={{width: '100%', borderTop: '1px solid #eee'}}/>
                     <label><b>מנהלת המוסד:</b> <input type="text" value={editInstData.managerName || ''} onChange={e => handleEditChange('managerName', e.target.value)} style={{padding:'5px', border:'1px solid #ccc', borderRadius:'4px'}} /></label>
                     <label><b>פלאפון מנהלת:</b> <input type="text" value={editInstData.managerPhone || ''} onChange={e => handleEditChange('managerPhone', e.target.value)} style={{padding:'5px', border:'1px solid #ccc', borderRadius:'4px'}} /></label>
                     <label><b>נציגה/רכזת:</b> <input type="text" value={editInstData.coordinator || ''} onChange={e => handleEditChange('coordinator', e.target.value)} style={{padding:'5px', border:'1px solid #ccc', borderRadius:'4px'}} /></label>
                     <label><b>פלאפון נציגה:</b> <input type="text" value={editInstData.phone || ''} onChange={e => handleEditChange('phone', e.target.value)} style={{padding:'5px', border:'1px solid #ccc', borderRadius:'4px'}} /></label>
                   </div>
                 </div>
 
                 <div style={{ border: '1px solid #eee', padding: '15px', borderRadius: '8px', backgroundColor: '#f0f9ff' }}>
                   <h3 style={{ color: '#0056b3', marginTop: 0 }}>💰 ניהול כספים</h3>
                   <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', fontSize: '14px' }}>
                     <label><b>סה"כ תלמידות:</b> <input type="number" value={editInstData.totalStudents || 0} onChange={e => handleEditChange('totalStudents', parseInt(e.target.value) || 0)} style={{padding:'5px', border:'1px solid #ccc', borderRadius:'4px', width:'80px'}} /></label>
                     <label><b>עלות לתלמידה (₪):</b> <input type="number" value={editInstData.costPerStudent || 0} onChange={e => handleEditChange('costPerStudent', parseInt(e.target.value) || 0)} style={{padding:'5px', border:'1px solid #ccc', borderRadius:'4px', width:'80px'}} /></label>
                     
                     <div style={{ padding: '15px', background: '#fff', border: '1px solid #cce5ff', borderRadius: '8px', marginTop: '10px' }}>
                       <div style={{ fontSize: '16px', marginBottom: '10px' }}><b>סה"כ לתשלום מחושב:</b> {(editInstData.totalStudents || 0) * (editInstData.costPerStudent || 0)} ₪</div>
                       <div style={{ color: '#2ecc71', fontSize: '16px', marginBottom: '10px' }}>
                         <b>שולם בפועל (₪):</b> <input type="number" value={editInstData.paidAmount || 0} onChange={e => handleEditChange('paidAmount', parseInt(e.target.value) || 0)} style={{padding:'5px', border:'1px solid #ccc', borderRadius:'4px', width:'100px'}} />
                       </div>
                       <div style={{ color: '#e74c3c', fontSize: '18px', fontWeight: 'bold', borderTop: '2px dashed #eee', paddingTop: '10px', marginBottom: '15px' }}>
                         יתרה חוב לתשלום: {((editInstData.totalStudents || 0) * (editInstData.costPerStudent || 0)) - (editInstData.paidAmount || 0)} ₪
                       </div>
                       <label style={{display:'block'}}><b>סטטוס תשלום:</b> 
                         <select value={editInstData.paymentStatus} onChange={e => handleEditChange('paymentStatus', e.target.value)} style={{marginLeft:'10px', padding:'5px', backgroundColor: '#f8f9fa'}}>
                           {paymentStatusesList.map(s => <option key={s} value={s}>{s}</option>)}
                         </select>
                       </label>
                     </div>
                   </div>
                 </div>
 
                 <div style={{ border: '1px solid #eee', padding: '15px', borderRadius: '8px', gridColumn: 'span 2', backgroundColor: '#fffdf4' }}>
                   <h3 style={{ color: '#f39c12', marginTop: 0 }}>📦 לוגיסטיקה ואריזה</h3>
                   <div style={{ display: 'flex', gap: '40px', fontSize: '14px' }}>
                     <div style={{ flex: 1 }}>
                       <label style={{display:'block', marginBottom:'10px'}}><b>חברת משלוחים:</b> 
                         <select value={editInstData.shippingCompany} onChange={e => handleEditChange('shippingCompany', e.target.value)} style={{marginRight:'10px', padding:'5px'}}>
                           <option>ד'בסט</option><option>אחר</option><option>איסוף עצמי</option>
                         </select>
                       </label>
                       <label style={{display:'block', marginBottom:'10px'}}><b>סטטוס משלוח חודשי:</b> 
                         <select value={editInstData.deliveryStatus} onChange={e => handleEditChange('deliveryStatus', e.target.value)} style={{marginRight:'10px', padding:'5px', backgroundColor: '#fff3cd'}}>
                           {deliveryStatusesList.map(s => <option key={s} value={s}>{s}</option>)}
                         </select>
                       </label>
                     </div>
                     <div style={{ flex: 1, backgroundColor: '#fff', padding: '15px', borderRadius: '8px', border: '1px solid #fdecb7' }}>
                       <p style={{margin: '0 0 10px 0'}}><b>🤖 מחשבון אריזה אוטומטי:</b></p>
                       <div>כמות עלונים נדרשת: {editInstData.totalStudents || 0}</div>
                       <div style={{ color: '#d35400', fontSize: '18px', marginTop: '10px' }}>
                         סה"כ חבילות (לפי 25 לערימה): <b>{Math.ceil((editInstData.totalStudents || 0) / 25)} חבילות</b>
                       </div>
                     </div>
                   </div>
                 </div>
               </div>
             </div>
            )}

            {/* 3. משלוחים */}
            {adminTab === 'deliveries' && (
              <div style={{ backgroundColor: 'white', borderRadius: '8px', padding: '20px', boxShadow: '0 2px 5px rgba(0,0,0,0.05)' }}>
                <h2 style={{ margin: '0 0 20px 0', color: '#2c3e50' }}>מרכז לוגיסטיקה ומשלוחים</h2>
                
                <table style={{ width: '100%', textAlign: 'right', borderCollapse: 'collapse', fontSize: '14px', marginBottom: '40px' }}>
                  <thead>
                    <tr style={{ backgroundColor: '#fffdf4', borderBottom: '2px solid #fdecb7' }}>
                      <th className="clickable-th" onClick={() => requestSort('id')} style={{padding: '12px'}}>מזהה {getSortIcon('id')}</th>
                      <th className="clickable-th" onClick={() => requestSort('name')} style={{padding: '12px'}}>שם המוסד {getSortIcon('name')}</th>
                      <th className="clickable-th" onClick={() => requestSort('city')} style={{padding: '12px'}}>עיר וכתובת {getSortIcon('city')}</th>
                      <th className="clickable-th" onClick={() => requestSort('shippingCompany')} style={{padding: '12px'}}>חברת משלוחים {getSortIcon('shippingCompany')}</th>
                      <th style={{padding: '12px'}}>חבילות לאריזה (לפי 25)</th>
                      <th className="clickable-th" onClick={() => requestSort('deliveryStatus')} style={{padding: '12px'}}>סטטוס משלוח {getSortIcon('deliveryStatus')}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {sortedInstitutions.map(inst => {
                      return (
                        <tr key={inst.id} className="hover-row" style={{ borderBottom: '1px solid #eee' }}>
                          <td style={{padding: '12px', fontWeight: 'bold', color: '#777'}}>{inst.id}</td>
                          <td style={{padding: '12px', fontWeight: 'bold'}}>{inst.name}</td>
                          <td style={{padding: '12px'}}>{inst.city}, {inst.street}</td>
                          <td style={{padding: '12px'}}>{inst.shippingCompany}</td>
                          <td style={{padding: '12px', fontWeight: 'bold', color: '#d35400'}}>{Math.ceil((inst.totalStudents || 0) / 25)} חבילות</td>
                          <td style={{padding: '12px'}}>
                            <select 
                              value={inst.deliveryStatus} 
                              onChange={(e) => handleInstDeliveryStatusChange(inst.id, e.target.value)}
                              style={{ backgroundColor: getDeliveryColor(inst.deliveryStatus), color: inst.deliveryStatus === 'בהכנה' ? '#fff' : 'white', padding: '6px 12px', borderRadius: '20px', border: 'none', fontSize: '13px', fontWeight: 'bold', cursor: 'pointer', outline: 'none' }}
                            >
                              {deliveryStatusesList.map(s => <option key={s} value={s}>{s}</option>)}
                            </select>
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>

                <div style={{ display: 'flex', gap: '40px', alignItems: 'center', backgroundColor: '#fafbfc', padding: '30px', borderRadius: '8px', border: '1px solid #eee' }}>
                  <div style={{ width: '200px', height: '200px', borderRadius: '50%', background: generatePieChartGradient(), boxShadow: '0 4px 10px rgba(0,0,0,0.1)' }}></div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                    <h3 style={{marginTop: 0, color: '#333'}}>התפלגות סטטוס משלוחים:</h3>
                    {deliveryStatusesList.map(status => {
                      const count = institutions.filter(i => i.deliveryStatus === status).length;
                      const percent = institutions.length > 0 ? Math.round((count / institutions.length) * 100) : 0;
                      return (
                        <div key={status} style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '15px' }}>
                          <div style={{ width: '15px', height: '15px', backgroundColor: getDeliveryColor(status), borderRadius: '3px' }}></div>
                          <strong style={{ width: '100px' }}>{status}:</strong> 
                          <span>{count} מוסדות ({percent}%)</span>
                        </div>
                      )
                    })}
                  </div>
                </div>
              </div>
            )}

            {/* 4. תשלומים (המסך החדש המלא!) */}
            {adminTab === 'payments' && (
              <div style={{ backgroundColor: 'white', borderRadius: '8px', padding: '20px', boxShadow: '0 2px 5px rgba(0,0,0,0.05)' }}>
                <h2 style={{ margin: '0 0 20px 0', color: '#2c3e50' }}>מרכז גבייה ותשלומים</h2>
                
                {/* שורת סיכום כספית עליונה */}
                <div style={{ display: 'flex', gap: '20px', marginBottom: '30px' }}>
                  <div style={{ flex: 1, backgroundColor: '#f8f9fa', padding: '15px', borderRadius: '8px', border: '1px solid #e0e0e0', borderRight: '4px solid #3498db' }}>
                    <div style={{ fontSize: '14px', color: '#555' }}>צפי הכנסות כולל (שנתי)</div>
                    <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#2c3e50' }}>
                      {institutions.reduce((sum, inst) => sum + ((inst.totalStudents || 0) * (inst.costPerStudent || 0)), 0)} ₪
                    </div>
                  </div>
                  <div style={{ flex: 1, backgroundColor: '#f8f9fa', padding: '15px', borderRadius: '8px', border: '1px solid #e0e0e0', borderRight: '4px solid #2ecc71' }}>
                    <div style={{ fontSize: '14px', color: '#555' }}>סה"כ נגבה בפועל</div>
                    <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#27ae60' }}>
                      {institutions.reduce((sum, inst) => sum + (inst.paidAmount || 0), 0)} ₪
                    </div>
                  </div>
                  <div style={{ flex: 1, backgroundColor: '#f8f9fa', padding: '15px', borderRadius: '8px', border: '1px solid #e0e0e0', borderRight: '4px solid #e74c3c' }}>
                    <div style={{ fontSize: '14px', color: '#555' }}>יתרת חובות פתוחים</div>
                    <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#c0392b' }}>
                      {institutions.reduce((sum, inst) => sum + (((inst.totalStudents || 0) * (inst.costPerStudent || 0)) - (inst.paidAmount || 0)), 0)} ₪
                    </div>
                  </div>
                </div>

                <table style={{ width: '100%', textAlign: 'right', borderCollapse: 'collapse', fontSize: '14px', marginBottom: '40px' }}>
                  <thead>
                    <tr style={{ backgroundColor: '#f0f9ff', borderBottom: '2px solid #cce5ff' }}>
                      <th className="clickable-th" onClick={() => requestSort('id')} style={{padding: '12px'}}>מזהה {getSortIcon('id')}</th>
                      <th className="clickable-th" onClick={() => requestSort('name')} style={{padding: '12px'}}>שם המוסד {getSortIcon('name')}</th>
                      <th className="clickable-th" onClick={() => requestSort('totalStudents')} style={{padding: '12px'}}>תלמידות {getSortIcon('totalStudents')}</th>
                      <th style={{padding: '12px'}}>סה"כ לתשלום</th>
                      <th style={{padding: '12px'}}>שולם בפועל</th>
                      <th style={{padding: '12px'}}>יתרה לתשלום (חוב)</th>
                      <th className="clickable-th" onClick={() => requestSort('paymentStatus')} style={{padding: '12px'}}>סטטוס תשלום {getSortIcon('paymentStatus')}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {sortedInstitutions.map(inst => {
                      const totalPay = (inst.totalStudents || 0) * (inst.costPerStudent || 0);
                      const balance = totalPay - (inst.paidAmount || 0);
                      return (
                        <tr key={inst.id} className="hover-row" style={{ borderBottom: '1px solid #eee' }}>
                          <td style={{padding: '12px', fontWeight: 'bold', color: '#777'}}>{inst.id}</td>
                          <td style={{padding: '12px', fontWeight: 'bold'}}>{inst.name}</td>
                          <td style={{padding: '12px'}}>👥 {inst.totalStudents || 0}</td>
                          <td style={{padding: '12px', fontWeight: 'bold'}}>{totalPay} ₪</td>
                          <td style={{padding: '12px', color: '#2ecc71', fontWeight: 'bold'}}>{inst.paidAmount || 0} ₪</td>
                          <td style={{padding: '12px', color: balance > 0 ? '#e74c3c' : '#777', fontWeight: 'bold'}}>{balance > 0 ? balance : 0} ₪</td>
                          <td style={{padding: '12px'}}>
                            <select 
                              value={inst.paymentStatus} 
                              onChange={(e) => handleInstPaymentStatusChange(inst.id, e.target.value)}
                              style={{ backgroundColor: getPaymentColor(inst.paymentStatus), color: 'white', padding: '6px 12px', borderRadius: '20px', border: 'none', fontSize: '13px', fontWeight: 'bold', cursor: 'pointer', outline: 'none' }}
                            >
                              {paymentStatusesList.map(s => <option key={s} value={s}>{s}</option>)}
                            </select>
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>

                {/* אזור העוגה הפיננסי (שודרג להראות סכומים ואחוזים!) */}
                <div style={{ display: 'flex', gap: '40px', alignItems: 'center', backgroundColor: '#fafbfc', padding: '30px', borderRadius: '8px', border: '1px solid #eee' }}>
                  <div style={{ width: '200px', height: '200px', borderRadius: '50%', background: generatePaymentPieChartGradient(), boxShadow: '0 4px 10px rgba(0,0,0,0.1)' }}></div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                    <h3 style={{marginTop: 0, color: '#333'}}>התפלגות גבייה (לפי סכומי כסף צפויים):</h3>
                    {paymentStatusesList.map(status => {
                      const instsInStatus = institutions.filter(i => i.paymentStatus === status);
                      const count = instsInStatus.length;
                      
                      // סוכם כמה כסף (צפי) יושב בתוך הסטטוס הזה
                      const sumInStatus = instsInStatus.reduce((sum, inst) => sum + ((inst.totalStudents || 0) * (inst.costPerStudent || 0)), 0);
                      const totalExpectedRevenue = institutions.reduce((sum, inst) => sum + ((inst.totalStudents || 0) * (inst.costPerStudent || 0)), 0);
                      const percent = totalExpectedRevenue > 0 ? Math.round((sumInStatus / totalExpectedRevenue) * 100) : 0;
                      
                      return (
                        <div key={status} style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '15px' }}>
                          <div style={{ width: '15px', height: '15px', backgroundColor: getPaymentColor(status), borderRadius: '3px' }}></div>
                          <strong style={{ width: '120px' }}>{status}:</strong> 
                          <span style={{ fontWeight: 'bold', color: '#2c3e50', width: '80px' }}>{sumInStatus} ₪</span>
                          <span style={{ color: '#e67e22', fontWeight: 'bold', width: '50px' }}>({percent}%)</span>
                          <span style={{ fontSize: '13px', color: '#777' }}>- מתוך {count} מוסדות</span>
                        </div>
                      )
                    })}
                  </div>
                </div>
              </div>
            )}

            {/* 5. פניות */}
            {adminTab === 'requests' && (
              <div style={{ backgroundColor: 'white', borderRadius: '8px', padding: '20px', boxShadow: '0 2px 5px rgba(0,0,0,0.05)' }}>
                <h2 style={{ margin: '0 0 20px 0', color: '#2c3e50' }}>פניות פתוחות מכל הארץ</h2>
                <table style={{ width: '100%', textAlign: 'right', borderCollapse: 'collapse', fontSize: '14px' }}>
                  <thead>
                    <tr style={{ backgroundColor: '#f8f9fa', borderBottom: '2px solid #dee2e6' }}>
                      <th style={{padding: '12px'}}>תאריך</th>
                      <th style={{padding: '12px'}}>מוסד שפנה</th>
                      <th style={{padding: '12px'}}>נושא הפנייה</th>
                      <th style={{padding: '12px'}}>סטטוס טיפול</th>
                    </tr>
                  </thead>
                  <tbody>
                    {allRequests.map(req => {
                      const statusStyle = getStatusStyle(req.status);
                      return (
                        <tr key={req.id} style={{ borderBottom: '1px solid #eee' }}>
                          <td style={{padding: '12px'}}>{req.date}</td>
                          <td style={{padding: '12px', fontWeight: 'bold'}}>{req.instName}</td>
                          <td style={{padding: '12px'}}>{req.title}</td>
                          <td style={{padding: '12px'}}>
                            <select 
                              value={req.status} 
                              onChange={(e) => handleReqStatusChange(req.id, e.target.value)}
                              style={{ backgroundColor: statusStyle.bg, color: statusStyle.text, padding: '5px 10px', borderRadius: '15px', border: '1px solid transparent', fontSize: '12px', fontWeight: 'bold', cursor: 'pointer', outline: 'none' }}
                            >
                              <option value="חדש">חדש</option>
                              <option value="בתהליך">בתהליך</option>
                              <option value="הושלם">הושלם</option>
                            </select>
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}

      {/* חלון הוספת מוסד חדש */}
      {isInstModalOpen && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000 }}>
          <div style={{ backgroundColor: 'white', padding: '30px', borderRadius: '10px', width: '400px', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }}>
            <h3 style={{ marginTop: 0, color: '#2c3e50', marginBottom: '20px' }}>הוספת מוסד חדש</h3>
            <form onSubmit={handleAddInstitution} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
              <input required placeholder="שם המוסד (לדוגמה: בית יעקב דרום)" value={newInst.name} onChange={e => setNewInst({...newInst, name: e.target.value})} style={{ padding: '12px', border: '1px solid #ddd', borderRadius: '5px', fontFamily: 'inherit' }} />
              <input required placeholder="עיר" value={newInst.city} onChange={e => setNewInst({...newInst, city: e.target.value})} style={{ padding: '12px', border: '1px solid #ddd', borderRadius: '5px', fontFamily: 'inherit' }} />
              <input required placeholder="שם רכזת/נציגה" value={newInst.coordinator} onChange={e => setNewInst({...newInst, coordinator: e.target.value})} style={{ padding: '12px', border: '1px solid #ddd', borderRadius: '5px', fontFamily: 'inherit' }} />
              <input required placeholder="טלפון רכזת" value={newInst.phone} onChange={e => setNewInst({...newInst, phone: e.target.value})} style={{ padding: '12px', border: '1px solid #ddd', borderRadius: '5px', fontFamily: 'inherit' }} />
              
              <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
                <button type="submit" style={{ flex: 1, backgroundColor: '#1a73e8', color: 'white', padding: '12px', border: 'none', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold' }}>שמור מוסד</button>
                <button type="button" onClick={() => setIsInstModalOpen(false)} style={{ flex: 1, backgroundColor: '#e0e0e0', color: '#333', padding: '12px', border: 'none', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold' }}>ביטול</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;