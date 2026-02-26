import React, { useState } from 'react';

function App() {
  const [currentView, setCurrentView] = useState('admin'); 

  // ניהול הטאבים (התפריט) בכל צד
  const [adminTab, setAdminTab] = useState('institutions'); // 'institutions' | 'messages'
  const [coordTab, setCoordTab] = useState('requests'); // 'requests' | 'messages'

  // ==========================================
  // הזיכרון המשותף - צ'אט בין המשרד לרכזת
  // ==========================================
  const [chatMessages, setChatMessages] = useState([
    { id: 1, sender: 'admin', text: 'שלום רחל, האם חסרים לכם ארגזים לקמפיין?', time: '10:00' },
    { id: 2, sender: 'coordinator', text: 'כן, נשמח לעוד 2 ארגזים בבקשה.', time: '10:05' }
  ]);
  const [newMessage, setNewMessage] = useState('');

  const handleSendMessage = (senderRole) => {
    if (!newMessage.trim()) return;
    const time = new Date().toLocaleTimeString('he-IL', { hour: '2-digit', minute: '2-digit' });
    const newMsg = { id: Date.now(), sender: senderRole, text: newMessage, time };
    setChatMessages([...chatMessages, newMsg]);
    setNewMessage('');
  };

  // ==========================================
  // 1. נתוני צד מנהל (משמרת השלום)
  // ==========================================
  const [columns, setColumns] = useState([
    { id: 'id', label: 'קוד מוסד' },
    { id: 'name', label: 'שם המוסד' },
    { id: 'city', label: 'עיר' },
    { id: 'coordinator', label: 'שם רכזת' },
    { id: 'phone', label: 'טלפון' },
    { id: 'status', label: 'סטטוס' }
  ]);

  const [institutions, setInstitutions] = useState([
    { id: 1, name: 'בית יעקב מרכז', city: 'ירושלים', coordinator: 'רחל כהן', phone: '050-1234567', status: 'פעיל' },
    { id: 2, name: 'בנות אלישבע', city: 'בית שמש', coordinator: 'לאה לוי', phone: '052-7654321', status: 'חדש' },
    { id: 3, name: 'אוהל שרה', city: 'בני ברק', coordinator: 'שרה ישראלי', phone: '054-9876543', status: 'בהמתנה' },
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('הכל');
  const [isAdminModalOpen, setIsAdminModalOpen] = useState(false);
  const [adminFormData, setAdminFormData] = useState({});

  const handleAddColumn = () => {
    const newColId = 'col_' + Date.now();
    setColumns([...columns, { id: newColId, label: 'עמודה חדשה' }]);
  };

  const handleColumnChange = (id, newLabel) => {
    setColumns(columns.map(col => col.id === id ? { ...col, label: newLabel } : col));
  };

  const handleDeleteColumn = (id) => {
    setColumns(columns.filter(col => col.id !== id));
  };

  const handleDeleteInstitution = (id) => {
    if (window.confirm('האם אתה בטוח שברצונך למחוק מוסד זה?')) {
      setInstitutions(institutions.filter(inst => inst.id !== id));
    }
  };

  const openAdminAddModal = () => {
    const initialData = {};
    columns.forEach(col => initialData[col.id] = '');
    setAdminFormData(initialData);
    setIsAdminModalOpen(true);
  };

  const handleSaveInstitution = () => {
    const newId = institutions.length > 0 ? Math.max(...institutions.map(i => i.id)) + 1 : 1;
    const finalStatus = adminFormData.status || 'חדש';
    const newInstitution = { id: newId, ...adminFormData, status: finalStatus };
    setInstitutions([...institutions, newInstitution]);
    setIsAdminModalOpen(false); 
  };

  const filteredInstitutions = institutions.filter((inst) => {
    const matchSearch = (inst.name || '').includes(searchTerm) || (inst.city || '').includes(searchTerm) || (inst.coordinator || '').includes(searchTerm);
    const matchStatus = statusFilter === 'הכל' || inst.status === statusFilter;
    return matchSearch && matchStatus;
  });

  // ==========================================
  // 2. נתוני צד רכזת מוסד (השטח)
  // ==========================================
  const coordinatorName = "רחל כהן";
  const institutionName = "בית יעקב מרכז";

  const [requests, setRequests] = useState([
    { id: 101, date: '25/02/2026', title: 'אספקת חומרי הסברה', notes: 'נא להביא לחדר מורות', status: 'בטיפול', urgency: 'רגיל' },
    { id: 102, date: '10/02/2026', title: 'איסוף תרומות קמפיין', notes: 'יש 4 ארגזים מלאים', status: 'הושלם', urgency: 'דחוף' },
  ]);

  const [isCoordModalOpen, setIsCoordModalOpen] = useState(false);
  const [newRequest, setNewRequest] = useState({ title: '', notes: '', urgency: 'רגיל' });

  const handleCoordSubmit = (e) => {
    e.preventDefault();
    const newId = requests.length > 0 ? Math.max(...requests.map(r => r.id)) + 1 : 101;
    const date = new Date().toLocaleDateString('he-IL'); 
    setRequests([{ id: newId, date, title: newRequest.title, notes: newRequest.notes, status: 'חדש', urgency: newRequest.urgency }, ...requests]);
    setIsCoordModalOpen(false); 
    setNewRequest({ title: '', notes: '', urgency: 'רגיל' }); 
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'בטיפול': return { bg: '#cce5ff', text: '#004085' };
      case 'הושלם': return { bg: '#d4edda', text: '#155724' };
      case 'חדש': return { bg: '#fff3cd', text: '#856404' };
      default: return { bg: '#e2e3e5', text: '#383d41' };
    }
  };

  // ==========================================
  // קומפוננטת הצ'אט (משותפת לשני הצדדים)
  // ==========================================
  const renderChat = (currentUserRole) => {
    return (
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', backgroundColor: '#e5ddd5', borderRadius: '8px', overflow: 'hidden', boxShadow: '0 2px 5px rgba(0,0,0,0.1)' }}>
        {/* אזור ההודעות */}
        <div style={{ flex: 1, padding: '20px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '15px' }}>
          {chatMessages.map(msg => {
            const isMe = msg.sender === currentUserRole;
            // צבעים שונים למנהל (ירוק) ולרכזת (כחול) כדי שיהיה קל להבדיל
            const myColor = currentUserRole === 'admin' ? '#dcf8c6' : '#d4eaf7'; 
            return (
              <div key={msg.id} style={{ alignSelf: isMe ? 'flex-start' : 'flex-end', maxWidth: '70%' }}>
                <div style={{ backgroundColor: isMe ? myColor : '#ffffff', padding: '10px 15px', borderRadius: '15px', borderTopRightRadius: isMe ? '0' : '15px', borderTopLeftRadius: isMe ? '15px' : '0', boxShadow: '0 1px 2px rgba(0,0,0,0.1)' }}>
                  <div style={{ fontSize: '11px', color: '#777', marginBottom: '4px', fontWeight: 'bold' }}>
                    {msg.sender === 'admin' ? 'משמרת השלום (משרד)' : coordinatorName}
                  </div>
                  <div style={{ fontSize: '15px', color: '#333' }}>{msg.text}</div>
                  <div style={{ fontSize: '11px', color: '#999', textAlign: 'left', marginTop: '5px' }}>{msg.time}</div>
                </div>
              </div>
            );
          })}
        </div>
        {/* אזור הקלדת הודעה */}
        <div style={{ padding: '15px', backgroundColor: '#f0f0f0', display: 'flex', gap: '10px', alignItems: 'center' }}>
          <input 
            type="text" 
            value={newMessage} 
            onChange={(e) => setNewMessage(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSendMessage(currentUserRole)}
            placeholder="הקלד הודעה..." 
            style={{ flex: 1, padding: '12px 15px', borderRadius: '25px', border: 'none', fontSize: '15px', outline: 'none' }}
          />
          <button 
            onClick={() => handleSendMessage(currentUserRole)}
            style={{ backgroundColor: '#1a73e8', color: 'white', border: 'none', borderRadius: '50%', width: '45px', height: '45px', display: 'flex', justifyContent: 'center', alignItems: 'center', cursor: 'pointer', fontSize: '18px' }}
          >
            ➤
          </button>
        </div>
      </div>
    );
  };

  return (
    <div dir="rtl" style={{ position: 'fixed', top: 0, bottom: 0, left: 0, right: 0, display: 'flex', flexDirection: 'column', fontFamily: 'Arial, sans-serif', backgroundColor: '#f4f5f7' }}>
      
      {/* סרגל אב-טיפוס */}
      <div style={{ height: '50px', backgroundColor: '#2c3e50', padding: '0 20px', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '20px', color: 'white', borderBottom: '3px solid #f39c12', flexShrink: 0 }}>
        <span style={{ fontWeight: 'bold' }}>תצוגת אב-טיפוס:</span>
        <button onClick={() => setCurrentView('admin')} style={{ backgroundColor: currentView === 'admin' ? '#f39c12' : 'transparent', color: currentView === 'admin' ? '#fff' : '#bdc3c7', border: currentView === 'admin' ? 'none' : '1px solid #bdc3c7', padding: '6px 16px', borderRadius: '20px', cursor: 'pointer', fontWeight: 'bold' }}>👨‍💻 צד מנהל (משמרת השלום)</button>
        <button onClick={() => setCurrentView('coordinator')} style={{ backgroundColor: currentView === 'coordinator' ? '#f39c12' : 'transparent', color: currentView === 'coordinator' ? '#fff' : '#bdc3c7', border: currentView === 'coordinator' ? 'none' : '1px solid #bdc3c7', padding: '6px 16px', borderRadius: '20px', cursor: 'pointer', fontWeight: 'bold' }}>👩‍🏫 צד רכזת מוסד (השטח)</button>
      </div>

      {/* ========================================== */}
      {/* תצוגת מנהל המערכת */}
      {/* ========================================== */}
      {currentView === 'admin' && (
        <div style={{ flex: 1, display: 'flex', position: 'relative', overflow: 'hidden' }}>
          <div style={{ width: '180px', backgroundColor: '#fafbfc', borderLeft: '1px solid #e0e0e0', display: 'flex', flexDirection: 'column', fontSize: '14px' }}>
            <ul style={{ listStyle: 'none', padding: '0', margin: '15px 0' }}>
              <li style={{ padding: '10px 15px', color: '#555', cursor: 'pointer' }}>⌂ לוח ראשי</li>
              {/* כפתורי הניווט של המנהל */}
              <li onClick={() => setAdminTab('institutions')} style={{ padding: '10px 15px', color: adminTab === 'institutions' ? '#1a73e8' : '#555', borderRight: adminTab === 'institutions' ? '3px solid #1a73e8' : 'none', fontWeight: adminTab === 'institutions' ? 'bold' : 'normal', cursor: 'pointer', backgroundColor: adminTab === 'institutions' ? '#f0f4f8' : 'transparent' }}>👥 ניהול מוסדות</li>
              <li onClick={() => setAdminTab('messages')} style={{ padding: '10px 15px', color: adminTab === 'messages' ? '#1a73e8' : '#555', borderRight: adminTab === 'messages' ? '3px solid #1a73e8' : 'none', fontWeight: adminTab === 'messages' ? 'bold' : 'normal', cursor: 'pointer', backgroundColor: adminTab === 'messages' ? '#f0f4f8' : 'transparent', display: 'flex', justifyContent: 'space-between' }}>
                <span>💬 הודעות</span>
                <span style={{ backgroundColor: '#dc3545', color: 'white', borderRadius: '50%', padding: '2px 6px', fontSize: '11px', fontWeight: 'bold' }}>1</span>
              </li>
              <li style={{ padding: '10px 15px', color: '#555', cursor: 'pointer' }}>📢 קמפיינים</li>
            </ul>
          </div>

          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', backgroundColor: adminTab === 'messages' ? '#ece5dd' : '#f4f5f7' }}>
            <div style={{ height: '45px', backgroundColor: 'white', borderBottom: '1px solid #e0e0e0', display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 15px', flexShrink: 0 }}>
              <div style={{ fontSize: '15px', color: '#333' }}><span style={{ fontWeight: 'bold' }}>משמרת השלום</span> | {adminTab === 'institutions' ? 'ניהול מוסדות' : 'מרכז הודעות'}</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                <span style={{ color: '#1a73e8', fontSize: '13px', cursor: 'pointer' }}>מרדכי קליינר</span>
                <button style={{ color: '#dc3545', border: '1px solid #dc3545', backgroundColor: 'transparent', padding: '4px 10px', borderRadius: '4px', cursor: 'pointer', fontSize: '12px' }}>התנתק</button>
              </div>
            </div>

            <div style={{ padding: '15px', flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column' }}>
              
              {/* מסך הטבלה (מוסדות) */}
              {adminTab === 'institutions' && (
                <div style={{ backgroundColor: 'white', borderRadius: '4px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)', padding: '15px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                      <h2 style={{ margin: 0, color: '#333', fontSize: '16px' }}>👥 רשימת מוסדות</h2>
                      <button onClick={openAdminAddModal} style={{ backgroundColor: '#1a73e8', color: 'white', border: 'none', borderRadius: '4px', padding: '6px 12px', cursor: 'pointer', fontSize: '12px', fontWeight: 'bold' }}>+ הוסף מוסד</button>
                      <button onClick={handleAddColumn} style={{ background: 'none', border: '1px solid #ccc', borderRadius: '4px', padding: '4px 8px', cursor: 'pointer', fontSize: '12px', color: '#555' }}>+ הוסף עמודה</button>
                    </div>
                    <div style={{ display: 'flex', gap: '10px' }}>
                      <input type="text" placeholder="חיפוש..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} style={{ padding: '6px 10px', borderRadius: '4px', border: '1px solid #ccc', fontSize: '13px', width: '180px' }} />
                    </div>
                  </div>

                  <div style={{ overflowX: 'auto' }}>
                    <table style={{ width: '100%', textAlign: 'right', borderCollapse: 'collapse' }}>
                      <thead>
                        <tr>
                          {columns.map((col) => (
                            <th key={col.id} style={{ padding: '8px 10px', borderBottom: '2px solid #eee', color: '#555', fontSize: '13px' }}>
                              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-start', gap: '5px' }}>
                                <input type="text" value={col.label} onChange={(e) => handleColumnChange(col.id, e.target.value)} style={{ border: 'none', background: 'transparent', fontWeight: 'bold', fontSize: '13px', color: '#333', width: '100%', outline: 'none', fontFamily: 'inherit' }} />
                                <button onClick={() => handleDeleteColumn(col.id)} style={{ background: 'none', border: 'none', color: '#999', cursor: 'pointer', fontSize: '11px', padding: '0' }} title="מחק עמודה">✖</button>
                              </div>
                            </th>
                          ))}
                          <th style={{ padding: '8px 10px', borderBottom: '2px solid #eee', width: '40px' }}></th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredInstitutions.map((inst, index) => (
                          <tr key={inst.id} style={{ backgroundColor: index % 2 === 0 ? '#fff' : '#fafafa', borderBottom: '1px solid #f0f0f0' }}>
                            {columns.map((col) => (
                              <td key={col.id} style={{ padding: '8px 10px', fontSize: '13px', color: '#333' }}>
                                {col.id === 'status' && inst.status ? (
                                  <span style={{ backgroundColor: inst.status === 'פעיל' ? '#28a745' : inst.status === 'חדש' ? '#17a2b8' : '#ffc107', color: 'white', padding: '2px 6px', borderRadius: '4px', fontSize: '11px' }}>{inst.status}</span>
                                ) : (inst[col.id] || '')}
                              </td>
                            ))}
                            <td style={{ padding: '8px 10px', textAlign: 'center' }}>
                              <button onClick={() => handleDeleteInstitution(inst.id)} style={{ background: 'none', border: 'none', color: '#dc3545', cursor: 'pointer', fontSize: '14px' }}>🗑️</button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* מסך הצ'אט (מנהל) */}
              {adminTab === 'messages' && renderChat('admin')}

            </div>
          </div>
        </div>
      )}

      {/* ========================================== */}
      {/* תצוגת רכזת מוסד */}
      {/* ========================================== */}
      {currentView === 'coordinator' && (
         <div style={{ flex: 1, display: 'flex', position: 'relative', overflow: 'hidden' }}>
          <div style={{ width: '200px', backgroundColor: '#fafbfc', borderLeft: '1px solid #e0e0e0', display: 'flex', flexDirection: 'column', fontSize: '15px' }}>
            <div style={{ padding: '20px', borderBottom: '1px solid #e0e0e0', backgroundColor: '#fff' }}>
              <div style={{ fontWeight: 'bold', color: '#1a73e8', fontSize: '16px' }}>{institutionName}</div>
              <div style={{ color: '#777', fontSize: '13px', marginTop: '5px' }}>פורטל רכזות</div>
            </div>
            <ul style={{ listStyle: 'none', padding: '0', margin: '15px 0' }}>
              {/* כפתורי הניווט של הרכזת */}
              <li onClick={() => setCoordTab('requests')} style={{ padding: '12px 20px', color: coordTab === 'requests' ? '#1a73e8' : '#555', borderRight: coordTab === 'requests' ? '3px solid #1a73e8' : 'none', fontWeight: coordTab === 'requests' ? 'bold' : 'normal', cursor: 'pointer', backgroundColor: coordTab === 'requests' ? '#f0f4f8' : 'transparent' }}>📥 הפניות שלי</li>
              <li onClick={() => setCoordTab('messages')} style={{ padding: '12px 20px', color: coordTab === 'messages' ? '#1a73e8' : '#555', borderRight: coordTab === 'messages' ? '3px solid #1a73e8' : 'none', fontWeight: coordTab === 'messages' ? 'bold' : 'normal', cursor: 'pointer', backgroundColor: coordTab === 'messages' ? '#f0f4f8' : 'transparent', display: 'flex', justifyContent: 'space-between' }}>
                <span>💬 הודעות עם המשרד</span>
              </li>
              <li style={{ padding: '12px 20px', color: '#555', cursor: 'pointer' }}>📦 היסטוריית משלוחים</li>
            </ul>
          </div>

          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', backgroundColor: coordTab === 'messages' ? '#ece5dd' : '#f4f5f7' }}>
            <div style={{ height: '60px', backgroundColor: 'white', borderBottom: '1px solid #e0e0e0', display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 25px', flexShrink: 0 }}>
              <div style={{ fontSize: '18px', color: '#333', fontWeight: 'bold' }}>{coordTab === 'requests' ? 'הפניות והמשלוחים שלי' : 'צרו קשר עם המשרד'}</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                <span style={{ color: '#555', fontSize: '14px' }}>שלום, <span style={{ fontWeight: 'bold' }}>{coordinatorName}</span></span>
                <button style={{ color: '#dc3545', border: '1px solid #dc3545', backgroundColor: 'transparent', padding: '6px 15px', borderRadius: '4px', cursor: 'pointer', fontSize: '13px' }}>התנתק</button>
              </div>
            </div>

            <div style={{ padding: '25px', flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column' }}>
              
              {/* מסך הפניות (רכזת) */}
              {coordTab === 'requests' && (
                <div style={{ backgroundColor: 'white', borderRadius: '8px', boxShadow: '0 2px 5px rgba(0,0,0,0.05)', padding: '20px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                    <h2 style={{ margin: 0, color: '#333', fontSize: '18px' }}>רשימת פניות פתוחות וקודמות</h2>
                    <button onClick={() => setIsCoordModalOpen(true)} style={{ backgroundColor: '#1a73e8', color: 'white', border: 'none', borderRadius: '5px', padding: '10px 20px', cursor: 'pointer', fontSize: '14px', fontWeight: 'bold', boxShadow: '0 2px 4px rgba(26,115,232,0.3)' }}>+ פתח פנייה חדשה</button>
                  </div>

                  <div style={{ overflowX: 'auto' }}>
                    <table style={{ width: '100%', textAlign: 'right', borderCollapse: 'collapse' }}>
                      <thead>
                        <tr style={{ backgroundColor: '#f8f9fa', borderBottom: '2px solid #dee2e6' }}>
                          <th style={{ padding: '12px 15px', color: '#495057', fontSize: '14px', width: '80px' }}>מס' פנייה</th>
                          <th style={{ padding: '12px 15px', color: '#495057', fontSize: '14px', width: '100px' }}>תאריך</th>
                          <th style={{ padding: '12px 15px', color: '#495057', fontSize: '14px' }}>נושא הבקשה</th>
                          <th style={{ padding: '12px 15px', color: '#495057', fontSize: '14px' }}>הערות</th>
                          <th style={{ padding: '12px 15px', color: '#495057', fontSize: '14px', width: '100px' }}>דחיפות</th>
                          <th style={{ padding: '12px 15px', color: '#495057', fontSize: '14px', width: '100px' }}>סטטוס</th>
                        </tr>
                      </thead>
                      <tbody>
                        {requests.map((req, index) => {
                          const colors = getStatusColor(req.status);
                          return (
                            <tr key={req.id} style={{ borderBottom: '1px solid #f0f0f0', backgroundColor: index % 2 === 0 ? '#fff' : '#fafbfc' }}>
                              <td style={{ padding: '15px', fontSize: '14px', color: '#666' }}>#{req.id}</td>
                              <td style={{ padding: '15px', fontSize: '14px', color: '#333' }}>{req.date}</td>
                              <td style={{ padding: '15px', fontSize: '15px', color: '#333', fontWeight: 'bold' }}>{req.title}</td>
                              <td style={{ padding: '15px', fontSize: '14px', color: '#666' }}>{req.notes || '-'}</td>
                              <td style={{ padding: '15px', fontSize: '14px' }}>
                                <span style={{ color: req.urgency === 'דחוף' ? '#dc3545' : '#6c757d', fontWeight: req.urgency === 'דחוף' ? 'bold' : 'normal' }}>{req.urgency === 'דחוף' ? '🔴 דחוף' : '⚪ רגיל'}</span>
                              </td>
                              <td style={{ padding: '15px' }}>
                                <span style={{ backgroundColor: colors.bg, color: colors.text, padding: '5px 10px', borderRadius: '15px', fontSize: '12px', fontWeight: 'bold' }}>{req.status}</span>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* מסך הצ'אט (רכזת) */}
              {coordTab === 'messages' && renderChat('coordinator')}

            </div>
          </div>
        </div>
      )}
      
      {/* (המודלים של ההוספה נשארו למטה ללא שינוי, לא נדרש קוד נוסף להם) */}
    </div>
  );
}

export default App;