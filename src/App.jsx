import React, { useState } from 'react';

function App() {
  const queryParams = new URLSearchParams(window.location.search);
  const urlId = queryParams.get('id'); 
  
  const [currentView, setCurrentView] = useState(urlId ? 'coordinator' : 'admin'); 
  const [adminTab, setAdminTab] = useState('dashboard'); 
  const [coordTab, setCoordTab] = useState('requests'); 

  const logoUrl = "/logo.png";

  const [institutions, setInstitutions] = useState([
    { id: 1, name: 'בית יעקב מרכז', city: 'ירושלים', coordinator: 'רחל כהן', phone: '050-1234567', status: 'פעיל', joinMonth: 'ינואר' },
    { id: 2, name: 'בנות אלישבע', city: 'בית שמש', coordinator: 'לאה לוי', phone: '052-7654321', status: 'בתהליך', joinMonth: 'פברואר' },
    { id: 3, name: 'אוהל שרה', city: 'בני ברק', coordinator: 'שרה ישראלי', phone: '054-9876543', status: 'פעיל', joinMonth: 'פברואר' },
    { id: 4, name: 'תומר דבורה', city: 'אלעד', coordinator: 'מיכל דוד', phone: '053-1122334', status: 'סגור', joinMonth: 'מרץ' },
  ]);

  const [allRequests, setAllRequests] = useState([
    { id: 101, instName: 'בית יעקב מרכז', date: '25/02/2026', title: 'אספקת חומרי הסברה', status: 'בתהליך' },
    { id: 102, instName: 'בנות אלישבע', date: '10/02/2026', title: 'איסוף תרומות קמפיין', status: 'הושלם' },
    { id: 103, instName: 'אוהל שרה', date: '26/02/2026', title: 'בקשה לפגישת זום', status: 'חדש' },
    { id: 104, instName: 'בית יעקב מרכז', date: '27/02/2026', title: 'בעיה בגישה למערכת', status: 'חדש' },
  ]);

  // פונקציות לשינוי סטטוס
  const handleInstStatusChange = (id, newStatus) => {
    setInstitutions(institutions.map(inst => inst.id === id ? { ...inst, status: newStatus } : inst));
  };

  const handleReqStatusChange = (id, newStatus) => {
    setAllRequests(allRequests.map(req => req.id === id ? { ...req, status: newStatus } : req));
  };

  // משתנים ופונקציות להוספת מוסד חדש
  const [isInstModalOpen, setIsInstModalOpen] = useState(false);
  const [newInst, setNewInst] = useState({ name: '', city: '', coordinator: '', phone: '', status: 'חדש', joinMonth: 'מרץ' });

  const handleAddInstitution = (e) => {
    e.preventDefault();
    const newId = institutions.length > 0 ? Math.max(...institutions.map(i => i.id)) + 1 : 1;
    setInstitutions([...institutions, { id: newId, ...newInst }]);
    setIsInstModalOpen(false); 
    setNewInst({ name: '', city: '', coordinator: '', phone: '', status: 'חדש', joinMonth: 'מרץ' }); 
  };

  const currentInstitution = urlId ? institutions.find(inst => inst.id === parseInt(urlId)) : null;

  // עיצוב לתגיות בטבלה
  const getStatusStyle = (status) => {
    switch(status) {
      case 'פעיל': return { bg: '#d4edda', text: '#155724' };
      case 'בתהליך': return { bg: '#cce5ff', text: '#004085' };
      case 'סגור': return { bg: '#f8d7da', text: '#721c24' };
      case 'חדש': return { bg: '#fff3cd', text: '#856404' };
      case 'הושלם': return { bg: '#d4edda', text: '#155724' };
      default: return { bg: '#e2e3e5', text: '#383d41' };
    }
  };

  // צבעים מודגשים במיוחד לגרפים
  const getGraphColor = (status) => {
    switch(status) {
      case 'פעיל': return '#2ecc71'; // ירוק
      case 'הושלם': return '#2ecc71'; // ירוק
      case 'בתהליך': return '#3498db'; // כחול
      case 'חדש': return '#f39c12'; // כתום
      case 'סגור': return '#e74c3c'; // אדום
      default: return '#95a5a6'; // אפור
    }
  };

  // בניית נתונים לגרפים אוטומטית (4 הסטטוסים של המוסדות)
  const instStatusesList = ['חדש', 'בתהליך', 'פעיל', 'סגור'];

  return (
    <div dir="rtl" style={{ position: 'fixed', top: 0, bottom: 0, left: 0, right: 0, display: 'flex', flexDirection: 'column', fontFamily: 'Arial, sans-serif', backgroundColor: '#f4f5f7' }}>
      
      {/* סרגל עליון */}
      <div style={{ height: '55px', backgroundColor: 'white', borderBottom: '1px solid #e0e0e0', display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 20px', flexShrink: 0, boxShadow: '0 2px 4px rgba(0,0,0,0.05)', zIndex: 10 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <img src={logoUrl} alt="לוגו" style={{ height: '35px', objectFit: 'contain' }} />
          <div style={{ fontSize: '18px', color: '#333' }}><span style={{ fontWeight: 'bold', color: '#1a73e8' }}>משמרת השלום</span> | מגדל פיקוח</div>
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
          
          {/* תפריט צד */}
          <div style={{ width: '220px', backgroundColor: '#2c3e50', color: 'white', display: 'flex', flexDirection: 'column', fontSize: '15px', paddingTop: '20px' }}>
             <ul style={{ listStyle: 'none', padding: '0', margin: '0' }}>
              <li onClick={() => setAdminTab('dashboard')} style={{ padding: '15px 20px', color: adminTab === 'dashboard' ? '#fff' : '#bdc3c7', borderRight: adminTab === 'dashboard' ? '4px solid #f39c12' : '4px solid transparent', backgroundColor: adminTab === 'dashboard' ? '#34495e' : 'transparent', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '10px' }}>📊 לוח בקרה וגרפים</li>
              <li onClick={() => setAdminTab('institutions')} style={{ padding: '15px 20px', color: adminTab === 'institutions' ? '#fff' : '#bdc3c7', borderRight: adminTab === 'institutions' ? '4px solid #f39c12' : '4px solid transparent', backgroundColor: adminTab === 'institutions' ? '#34495e' : 'transparent', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '10px' }}>🏫 ניהול מוסדות</li>
              <li onClick={() => setAdminTab('requests')} style={{ padding: '15px 20px', color: adminTab === 'requests' ? '#fff' : '#bdc3c7', borderRight: adminTab === 'requests' ? '4px solid #f39c12' : '4px solid transparent', backgroundColor: adminTab === 'requests' ? '#34495e' : 'transparent', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '10px' }}>📥 כל הפניות (מרכז ארצי)</li>
              <li onClick={() => setAdminTab('messages')} style={{ padding: '15px 20px', color: adminTab === 'messages' ? '#fff' : '#bdc3c7', borderRight: adminTab === 'messages' ? '4px solid #f39c12' : '4px solid transparent', backgroundColor: adminTab === 'messages' ? '#34495e' : 'transparent', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '10px' }}>💬 הודעות כלליות</li>
            </ul>
          </div>

          {/* אזור מרכזי */}
          <div style={{ flex: 1, padding: '20px', overflowY: 'auto' }}>
            
            {adminTab === 'dashboard' && (
              <div>
                <h2 style={{ marginTop: 0, color: '#2c3e50' }}>לוח בקרה וסטטיסטיקות</h2>
                <div style={{ display: 'flex', gap: '20px', marginBottom: '30px' }}>
                  <div style={{ flex: 1, backgroundColor: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 5px rgba(0,0,0,0.05)', borderBottom: '4px solid #3498db' }}>
                    <div style={{ fontSize: '14px', color: '#7f8c8d' }}>סה"כ מוסדות במערכת</div>
                    <div style={{ fontSize: '32px', fontWeight: 'bold', color: '#2c3e50' }}>{institutions.length}</div>
                  </div>
                  <div style={{ flex: 1, backgroundColor: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 5px rgba(0,0,0,0.05)', borderBottom: '4px solid #f39c12' }}>
                    <div style={{ fontSize: '14px', color: '#7f8c8d' }}>פניות פתוחות (חדש/בתהליך)</div>
                    <div style={{ fontSize: '32px', fontWeight: 'bold', color: '#2c3e50' }}>{allRequests.filter(r => r.status !== 'הושלם').length}</div>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '20px' }}>
                  
                  {/* גרף דינמי אמיתי - מוסדות */}
                  <div style={{ flex: 1, backgroundColor: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 5px rgba(0,0,0,0.05)' }}>
                    <h3 style={{ marginTop: 0, fontSize: '16px', color: '#555' }}>סטטוס מוסדות (מעודכן בזמן אמת)</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', marginTop: '20px' }}>
                      {instStatusesList.map(status => {
                        const count = institutions.filter(i => i.status === status).length;
                        const total = institutions.length || 1; // מניעת שגיאה אם הרשימה ריקה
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

            {adminTab === 'institutions' && (
              <div style={{ backgroundColor: 'white', borderRadius: '8px', padding: '20px', boxShadow: '0 2px 5px rgba(0,0,0,0.05)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                  <h2 style={{ margin: 0, color: '#2c3e50' }}>רשימת מוסדות הארגון</h2>
                  <button onClick={() => setIsInstModalOpen(true)} style={{ backgroundColor: '#1a73e8', color: 'white', border: 'none', padding: '10px 20px', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold' }}>+ הוסף מוסד חדש</button>
                </div>
                
                <table style={{ width: '100%', textAlign: 'right', borderCollapse: 'collapse', fontSize: '14px' }}>
                  <thead>
                    <tr style={{ backgroundColor: '#f8f9fa', borderBottom: '2px solid #dee2e6' }}>
                      <th style={{padding: '12px', color: '#495057'}}>ID / לינק</th>
                      <th style={{padding: '12px', color: '#495057'}}>שם המוסד</th>
                      <th style={{padding: '12px', color: '#495057'}}>רכזת</th>
                      <th style={{padding: '12px', color: '#495057'}}>טלפון</th>
                      <th style={{padding: '12px', color: '#495057'}}>סטטוס (ניתן לשינוי)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {institutions.map(inst => {
                      const statusStyle = getStatusStyle(inst.status);
                      return (
                        <tr key={inst.id} style={{ borderBottom: '1px solid #eee' }}>
                          <td style={{padding: '12px'}}><a href={`/?id=${inst.id}`} style={{ color: '#1a73e8', fontWeight: 'bold', textDecoration: 'none' }}>קפוץ למוסד ({inst.id}) 🔗</a></td>
                          <td style={{padding: '12px', fontWeight: 'bold', color: '#333'}}>{inst.name}</td>
                          <td style={{padding: '12px'}}>{inst.coordinator}</td>
                          <td style={{padding: '12px'}}>{inst.phone}</td>
                          <td style={{padding: '12px'}}>
                            <select 
                              value={inst.status} 
                              onChange={(e) => handleInstStatusChange(inst.id, e.target.value)}
                              style={{ backgroundColor: statusStyle.bg, color: statusStyle.text, padding: '5px 10px', borderRadius: '15px', border: '1px solid transparent', fontSize: '12px', fontWeight: 'bold', cursor: 'pointer', outline: 'none' }}
                            >
                              <option value="חדש">חדש</option>
                              <option value="בתהליך">בתהליך</option>
                              <option value="פעיל">פעיל</option>
                              <option value="סגור">סגור</option>
                            </select>
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
            )}

            {adminTab === 'requests' && (
              <div style={{ backgroundColor: 'white', borderRadius: '8px', padding: '20px', boxShadow: '0 2px 5px rgba(0,0,0,0.05)' }}>
                <h2 style={{ margin: '0 0 20px 0', color: '#2c3e50' }}>שולחן עבודה: פניות פתוחות מכל הארץ</h2>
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
              <input required placeholder="שם רכזת" value={newInst.coordinator} onChange={e => setNewInst({...newInst, coordinator: e.target.value})} style={{ padding: '12px', border: '1px solid #ddd', borderRadius: '5px', fontFamily: 'inherit' }} />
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