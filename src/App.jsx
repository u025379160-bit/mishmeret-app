import React, { useState } from 'react';

function App() {
  const queryParams = new URLSearchParams(window.location.search);
  const urlId = queryParams.get('id'); 
  
  const [currentView, setCurrentView] = useState(urlId ? 'coordinator' : 'admin'); 
  const [adminTab, setAdminTab] = useState('dashboard'); 
  
  const [selectedInstId, setSelectedInstId] = useState(null); 
  // הוספנו משתנה חדש ששומר את ה"טיוטה" של העריכה עד שלוחצים שמור
  const [editInstData, setEditInstData] = useState(null); 

  const logoUrl = "/logo.png";

  const [institutions, setInstitutions] = useState([
    { 
      id: 1, name: 'בית יעקב מרכז', city: 'ירושלים', street: 'חנה 12', 
      coordinator: 'רחל כהן', phone: '050-1234567', phone2: '050-1112223',
      email: 'rachel@example.com', sector: 'חרדי', language: 'עברית',
      managerName: 'שרה לוי', managerPhone: '052-4445556',
      totalStudents: 83,
      status: 'פעיל', joinMonth: 'ינואר', costPerStudent: 10, paidAmount: 500,
      deliveryStatus: 'מוכן', shippingCompany: "ד'בסט"
    },
    { 
      id: 2, name: 'בנות אלישבע', city: 'בית שמש', street: 'הירדן 4',
      coordinator: 'לאה לוי', phone: '052-7654321', phone2: '',
      email: 'lea@bnot.com', sector: 'חרדי', language: 'עברית',
      managerName: 'רבקה דן', managerPhone: '054-1231234',
      totalStudents: 120, 
      status: 'בתהליך', joinMonth: 'פברואר', costPerStudent: 12, paidAmount: 0,
      deliveryStatus: 'בהכנה', shippingCompany: "אחר"
    },
    { 
      id: 3, name: 'אוהל שרה', city: 'בני ברק', street: 'רבי עקיבא 100',
      coordinator: 'שרה ישראלי', phone: '054-9876543', phone2: '',
      email: 'sara@ohel.com', sector: 'חרדי', language: 'עברית',
      managerName: 'חנה כהן', managerPhone: '050-9998887',
      totalStudents: 50, 
      status: 'לחזור אליה', joinMonth: 'פברואר', costPerStudent: 10, paidAmount: 500,
      deliveryStatus: 'סופק', shippingCompany: "ד'בסט"
    },
  ]);

  const [allRequests, setAllRequests] = useState([
    { id: 101, instName: 'בית יעקב מרכז', date: '25/02/2026', title: 'אספקת חומרי הסברה', status: 'בתהליך' },
    { id: 102, instName: 'בנות אלישבע', date: '10/02/2026', title: 'איסוף תרומות קמפיין', status: 'הושלם' },
  ]);

  const handleInstStatusChange = (id, newStatus) => {
    setInstitutions(institutions.map(inst => inst.id === id ? { ...inst, status: newStatus } : inst));
  };
  
  const handleReqStatusChange = (id, newStatus) => {
    setAllRequests(allRequests.map(req => req.id === id ? { ...req, status: newStatus } : req));
  };

  const [isInstModalOpen, setIsInstModalOpen] = useState(false);
  const [newInst, setNewInst] = useState({ name: '', city: '', coordinator: '', phone: '', status: 'חדש', joinMonth: 'מרץ', totalStudents: 0, costPerStudent: 10, paidAmount: 0 });

  const handleAddInstitution = (e) => {
    e.preventDefault();
    const newId = institutions.length > 0 ? Math.max(...institutions.map(i => i.id)) + 1 : 1;
    setInstitutions([...institutions, { id: newId, ...newInst }]);
    setIsInstModalOpen(false); 
    setNewInst({ name: '', city: '', coordinator: '', phone: '', status: 'חדש', joinMonth: 'מרץ', totalStudents: 0, costPerStudent: 10, paidAmount: 0 }); 
  };

  // פונקציה לעדכון ה"טיוטה" בזמן ההקלדה (לפני השמירה)
  const handleEditChange = (field, value) => {
    setEditInstData(prev => ({ ...prev, [field]: value }));
  };

  // פונקציה לשמירת השינויים באופן סופי למערכת
  const saveInstitutionChanges = () => {
    setInstitutions(institutions.map(inst => inst.id === editInstData.id ? editInstData : inst));
    setSelectedInstId(null); // סוגר את הכרטיס אחרי השמירה
  };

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

  const instStatusesList = ['חדש', 'בתהליך', 'לחזור אליה', 'אישרו הצטרפות', 'פעיל', 'סגור'];
  const totalStudentsInSystem = institutions.reduce((sum, inst) => sum + (inst.totalStudents || 0), 0);

  return (
    <div dir="rtl" style={{ position: 'fixed', top: 0, bottom: 0, left: 0, right: 0, display: 'flex', flexDirection: 'column', fontFamily: 'Arial, sans-serif', backgroundColor: '#f4f5f7' }}>
      
      <div style={{ height: '55px', backgroundColor: 'white', borderBottom: '1px solid #e0e0e0', display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 20px', flexShrink: 0, boxShadow: '0 2px 4px rgba(0,0,0,0.05)', zIndex: 10 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <img src={logoUrl} alt="לוגו" style={{ height: '35px', objectFit: 'contain' }} />
          <div style={{ fontSize: '18px', color: '#333' }}><span style={{ fontWeight: 'bold', color: '#1a73e8' }}>משמרת השלום</span> | מגדל פיקוח ERP</div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
          <button onClick={() => setCurrentView(currentView === 'admin' ? 'coordinator' : 'admin')} style={{ backgroundColor: '#f39c12', color: 'white', border: 'none', padding: '6px 15px', borderRadius: '5px', cursor: 'pointer', fontSize: '12px', fontWeight: 'bold' }}>
            החלף לתצוגת {currentView === 'admin' ? 'רכזת' : 'מנהל'}
          </button>
          <div style={{ color: '#555', fontSize: '14px', fontWeight: 'bold', borderRight: '2px solid #eee', paddingRight: '15px' }}>מרדכי קליינר 👨‍💼</div>
        </div>
      </div>

      {currentView === 'admin' && (
        <div style={{ flex: 1, display: 'flex', overflow: 'hidden' }}>
          
          <div style={{ width: '220px', backgroundColor: '#2c3e50', color: 'white', display: 'flex', flexDirection: 'column', fontSize: '15px', paddingTop: '20px' }}>
             <ul style={{ listStyle: 'none', padding: '0', margin: '0' }}>
              <li onClick={() => {setAdminTab('dashboard'); setSelectedInstId(null);}} style={{ padding: '15px 20px', color: adminTab === 'dashboard' ? '#fff' : '#bdc3c7', borderRight: adminTab === 'dashboard' ? '4px solid #f39c12' : '4px solid transparent', backgroundColor: adminTab === 'dashboard' ? '#34495e' : 'transparent', cursor: 'pointer' }}>📊 לוח בקרה וגרפים</li>
              <li onClick={() => {setAdminTab('institutions'); setSelectedInstId(null);}} style={{ padding: '15px 20px', color: adminTab === 'institutions' ? '#fff' : '#bdc3c7', borderRight: adminTab === 'institutions' ? '4px solid #f39c12' : '4px solid transparent', backgroundColor: adminTab === 'institutions' ? '#34495e' : 'transparent', cursor: 'pointer' }}>🏫 ניהול מוסדות (ERP)</li>
              <li onClick={() => {setAdminTab('requests'); setSelectedInstId(null);}} style={{ padding: '15px 20px', color: adminTab === 'requests' ? '#fff' : '#bdc3c7', borderRight: adminTab === 'requests' ? '4px solid #f39c12' : '4px solid transparent', backgroundColor: adminTab === 'requests' ? '#34495e' : 'transparent', cursor: 'pointer' }}>📥 כל הפניות</li>
            </ul>
          </div>

          <div style={{ flex: 1, padding: '20px', overflowY: 'auto' }}>
            
            {/* לוח בקרה */}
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
                    <div style={{ fontSize: '32px', fontWeight: 'bold', color: '#2c3e50' }}>
                      {totalStudentsInSystem}
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '20px' }}>
                  <div style={{ flex: 1, backgroundColor: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 5px rgba(0,0,0,0.05)' }}>
                    <h3 style={{ marginTop: 0, fontSize: '16px', color: '#555' }}>סטטוס מוסדות (מעודכן בזמן אמת)</h3>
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

            {/* טבלה ראשית */}
            {adminTab === 'institutions' && !selectedInstId && (
              <div style={{ backgroundColor: 'white', borderRadius: '8px', padding: '20px', boxShadow: '0 2px 5px rgba(0,0,0,0.05)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '20px' }}>
                  <div>
                    <h2 style={{ margin: 0, color: '#2c3e50' }}>רשימת מוסדות הארגון</h2>
                    <div style={{ marginTop: '8px', fontSize: '14px', color: '#555', backgroundColor: '#f8f9fa', padding: '5px 10px', borderRadius: '5px', display: 'inline-block', border: '1px solid #e0e0e0' }}>
                      סה"כ מוסדות: <strong style={{color: '#1a73e8'}}>{institutions.length}</strong> | סה"כ תלמידות: <strong style={{color: '#f39c12'}}>{totalStudentsInSystem}</strong>
                    </div>
                  </div>
                  <button onClick={() => setIsInstModalOpen(true)} style={{ backgroundColor: '#1a73e8', color: 'white', border: 'none', padding: '10px 20px', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold' }}>+ הוסף מוסד חדש</button>
                </div>
                
                <table style={{ width: '100%', textAlign: 'right', borderCollapse: 'collapse', fontSize: '14px' }}>
                  <thead>
                    <tr style={{ backgroundColor: '#f8f9fa', borderBottom: '2px solid #dee2e6' }}>
                      <th style={{padding: '12px', color: '#495057'}}>מזהה</th>
                      <th style={{padding: '12px', color: '#495057'}}>שם המוסד</th>
                      <th style={{padding: '12px', color: '#495057'}}>עיר</th>
                      <th style={{padding: '12px', color: '#495057'}}>תלמידות</th>
                      <th style={{padding: '12px', color: '#495057'}}>נציגה / רכזת</th>
                      <th style={{padding: '12px', color: '#495057'}}>סטטוס</th>
                      <th style={{padding: '12px', color: '#495057'}}>פעולות</th>
                    </tr>
                  </thead>
                  <tbody>
                    {institutions.map(inst => {
                      const statusStyle = getStatusStyle(inst.status);
                      return (
                        <tr key={inst.id} style={{ borderBottom: '1px solid #eee' }}>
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
                            {/* פתיחת הכרטיס ויצירת הטיוטה */}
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

            {/* כרטיס פנימי במצב עריכה */}
            {adminTab === 'institutions' && selectedInstId && editInstData && (
               <div style={{ backgroundColor: 'white', padding: '25px', borderRadius: '8px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>
               
               {/* כותרת וכפתורי שמירה/ביטול */}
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
                     <label><b>אימייל:</b> <input type="text" value={editInstData.email || ''} onChange={e => handleEditChange('email', e.target.value)} style={{width: '60%', padding:'5px', border:'1px solid #ccc', borderRadius:'4px'}} /></label>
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
                       <div style={{ color: '#e74c3c', fontSize: '18px', fontWeight: 'bold', borderTop: '2px dashed #eee', paddingTop: '10px' }}>
                         יתרה חוב לתשלום: {((editInstData.totalStudents || 0) * (editInstData.costPerStudent || 0)) - (editInstData.paidAmount || 0)} ₪
                       </div>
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
                           <option>בהכנה</option><option>מוכן לאיסוף</option><option>נשלח</option><option>סופק</option>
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

      {currentView === 'coordinator' && (
        <div style={{ flex: 1, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
          <h2>העברנו את המיקוד למנהל! לחץ על הכפתור הכתום למעלה כדי לחזור.</h2>
        </div>
      )}

    </div>
  );
}

export default App;