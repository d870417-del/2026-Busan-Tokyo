import React, { createContext, useContext, useState, useEffect, useMemo, useRef } from 'react';
import { 
  Map, Utensils, ShoppingBag, Home, Users, User, Settings, 
  Plane, Clock, Wallet, MapPin, Calendar, LogOut,
  ChevronRight, Plus, Edit2, Trash2, X, Check, Navigation, Camera, Delete, Calculator, CheckCircle2, UserCircle2, TrendingUp, TrendingDown, History, Download, FileText
} from 'lucide-react';

const appId = 'travel-pro-v42-final';

// ----------------------------------------------------------------------
// 1. 全局狀態管理 (MemberContext)
// ----------------------------------------------------------------------
const MemberContext = createContext();

export function MemberProvider({ children }) {
  const [initName, setInitName] = useState("");

  const [currentMember, setCurrentMember] = useState(() => {
    const saved = localStorage.getItem(`member_${appId}`);
    return saved ? JSON.parse(saved) : null;
  });

  const [allMembers, setAllMembers] = useState(() => {
    const saved = localStorage.getItem(`allMembers_${appId}`);
    return saved ? JSON.parse(saved) : [];
  });

  // 日期管理
  const [tripDates, setTripDates] = useState(["待安排", "06/06", "06/07", "06/08", "06/09", "06/10", "06/11", "06/12", "06/13", "06/14"]);
  const [walletDates, setWalletDates] = useState(["06/06", "06/07", "06/08", "06/09", "06/10", "06/11", "06/12", "06/13", "06/14"]);

  // 旅遊基本資訊
  const [trips, setTrips] = useState([{ id: 1, title: "釜山東京雙城遊", date: "2026-06-06" }]);

  const [flights, setFlights] = useState([
    { id: 1, no: "CI 0190", date: "06/06", from: "TPE", to: "PUS", dep: "06:15", arr: "09:30" },
    { id: 2, no: "BX 112", date: "06/10", from: "PUS", to: "NRT", dep: "07:50", arr: "10:00" },
    { id: 3, no: "CI 0101", date: "06/14", from: "NRT", to: "TPE", dep: "14:30", arr: "17:15" }
  ]);

  const [stays, setStays] = useState([
    { id: 1, name: "UH Continental CenterPoint", checkIn: "06/06", checkOut: "06/10", mapUrl: "https://maps.app.goo.gl/tniUPpQDWuPtW4oQ6" },
    { id: 2, name: "三井花園飯店五反田", checkIn: "06/10", checkOut: "06/14", mapUrl: "https://maps.app.goo.gl/Zw8Apv464GyRTnKG9" }
  ]);

  // 全域行程資料
  const [globalItinerary, setGlobalItinerary] = useState([
    { id: 101, date: "06/06", time: "10:30", name: "抵達飯店 & 寄放行李", category: "住宿", mapUrl: "https://maps.app.goo.gl/tniUPpQDWuPtW4oQ6", note: "從機場叫兩台計程車直達 UH Continental。飯店位置極佳，寄完行李可以先在沙灘前拍第一組 6 人合照。", lastEdited: "管理員", photos: [] },
    { id: 102, date: "06/06", time: "12:00", name: "午餐：海雲台傳統市場", category: "美食", mapUrl: "", note: "必吃推薦： 尚國家飯捲 (Sang-guk-ine) 的辣炒年糕與炸物、釜山道地的豬肉湯飯。", lastEdited: "管理員", photos: [] },
    { id: 103, date: "06/06", time: "14:00", name: "Centum City 購物 & Spa Land", category: "購物", mapUrl: "", note: "Spa Land： 號稱「汗蒸幕界的愛馬仕」。新世界百貨： B2 樓層最多韓系潮牌，8 樓是免稅店。", lastEdited: "管理員", photos: [] },
    { id: 104, date: "06/06", time: "19:00", name: "廣安里海水浴場", category: "景點", mapUrl: "", note: "必做清單： 廣安大橋夜景、在沙灘上玩仙女棒。", lastEdited: "管理員", photos: [] },
    { id: 105, date: "06/06", time: "20:00", name: "廣安里 M 無人機秀", category: "景點", mapUrl: "", note: "必看提醒： 這是釜山週六最大的重頭戲，數百台無人機會在空中變換圖案。20:00與22:00各一場。", lastEdited: "管理員", photos: [] },
    { id: 106, date: "06/06", time: "21:00", name: "晚餐：廣安里炸雞配啤酒", category: "美食", mapUrl: "", note: "推薦： BHC 炸雞或橋村炸雞。", lastEdited: "管理員", photos: [] },
    { id: 201, date: "06/07", time: "10:00", name: "慢活早晨：海理團路", category: "景點", mapUrl: "", note: "穿過海雲台車站後方，有許多老宅改建的歐式早午餐店、肉桂捲名店。", lastEdited: "管理員", photos: [] },
    { id: 202, date: "06/07", time: "13:00", name: "海邊散步：海雲台沙灘 ➡️ 尾浦站", category: "景點", mapUrl: "", note: "從飯店沿著沙灘往左邊散步約 15 分鐘即可到達藍線公園起點。", lastEdited: "管理員", photos: [] },
    { id: 203, date: "06/07", time: "15:30", name: "天空膠囊列車", category: "交通", mapUrl: "", note: "尾浦 ➡️ 青沙浦。拍照攻略： 膠囊火車行駛很慢，6 個人可以分兩台車，彼此互拍窗外的海景。", lastEdited: "管理員", photos: [] },
    { id: 204, date: "06/07", time: "16:10", name: "青沙浦漫步", category: "景點", mapUrl: "", note: "必拍景點： 紅白燈塔、灌籃高手場景平交道。", lastEdited: "管理員", photos: [] },
    { id: 205, date: "06/07", time: "18:30", name: "晚餐：青沙浦烤貝類一條街", category: "美食", mapUrl: "", note: "必吃推薦： 海仙境或秀敏家。在海邊帳篷下大口吃現烤貝類與海鮮塔。", lastEdited: "管理員", photos: [] },
    { id: 301, date: "06/08", time: "09:30", name: "甘川洞文化村", category: "景點", mapUrl: "", note: "必拍清單： 找小王子與狐狸的背影拍 6 人合照、逛繽紛的彩繪階梯。", lastEdited: "管理員", photos: [] },
    { id: 302, date: "06/08", time: "12:30", name: "午餐：南浦洞或札嘎其市場", category: "美食", mapUrl: "", note: "必吃推薦： 南浦洞豬蹄街（生菜包豬蹄）、札嘎其市場的新鮮生魚片。", lastEdited: "管理員", photos: [] },
    { id: 303, date: "06/08", time: "14:30", name: "松島海上纜車 & 龍宮雲橋", category: "景點", mapUrl: "", note: "搭乘水晶車廂 (地板全透明) 橫跨海洋。龍宮雲橋則是建在無人島上的懸空步道。", lastEdited: "管理員", photos: [] },
    { id: 304, date: "06/08", time: "17:00", name: "西面樂天免稅店 (8F)", category: "購物", mapUrl: "", note: "[衝刺時段] 免稅店 18:30 就會關門，請務必先衝這區，再去逛地下街。", lastEdited: "管理員", photos: [] },
    { id: 305, date: "06/08", time: "19:00", name: "晚餐：西面味贊王鹽烤肉", category: "美食", mapUrl: "", note: "必點推薦： 3.5cm 厚切豬五花，專人代烤，是釜山最具人氣的烤肉店。", lastEdited: "管理員", photos: [] },
    { id: 401, date: "06/09", time: "09:30", name: "海東龍宮寺", category: "景點", mapUrl: "", note: "全韓國唯一建在海邊斷崖上的寺廟，非常莊嚴壯觀。", lastEdited: "管理員", photos: [] },
    { id: 402, date: "06/09", time: "11:30", name: "Skyline Luge 斜坡滑車", category: "景點", mapUrl: "", note: "就在寺廟對面。操作手把順著山坡滑下，6 人分組競賽超級有趣。", lastEdited: "管理員", photos: [] },
    { id: 403, date: "06/09", time: "14:30", name: "Busan X the Sky (100F)", category: "景點", mapUrl: "", note: "就在飯店隔壁。有全透明玻璃步道與世界最高星巴克。", lastEdited: "管理員", photos: [] },
    { id: 404, date: "06/09", time: "17:00", name: "The Bay 101 夜景", category: "景點", mapUrl: "", note: "在碼頭空地拍摩天大樓在積水上的倒影（專業攝影師必拍角度）。", lastEdited: "管理員", photos: [] },
    { id: 405, date: "06/09", time: "19:30", name: "樂天超市最後補貨", category: "購物", mapUrl: "", note: "必買推薦： HBAF 堅果、樂天巧克力派、海苔。超市內有紙箱區可打包。", lastEdited: "管理員", photos: [] },
    { id: 501, date: "06/10", time: "04:30", name: "飯店退房集合", category: "住宿", mapUrl: "", note: "因為 07:50 飛機很早，這天要辛苦大家 04:30 集合。", lastEdited: "管理員", photos: [] },
    { id: 502, date: "06/10", time: "05:30", name: "金海機場報到與免稅品領取", category: "交通", mapUrl: "", note: "重要提醒： 進候機室後，先去領取前幾天在百貨買的國際精品。", lastEdited: "管理員", photos: [] }
  ]);

  const [shoppingList, setShoppingList] = useState([]);
  const [sharedTodos, setSharedTodos] = useState([]);
  const [sharedWallet, setSharedWallet] = useState([]);
  const [sharedNotes, setSharedNotes] = useState([]);
  const [personalWallet, setPersonalWallet] = useState([]);
  const [personalNotes, setPersonalNotes] = useState([]);

  useEffect(() => {
    localStorage.setItem(`allMembers_${appId}`, JSON.stringify(allMembers));
  }, [allMembers]);

  const login = (m) => { 
    setCurrentMember(m); 
    localStorage.setItem(`member_${appId}`, JSON.stringify(m)); 
  };
  
  const logout = () => { 
    setCurrentMember(null); 
    localStorage.removeItem(`member_${appId}`); 
  };

  const updateMember = (updatedData) => {
    const updatedMember = { ...currentMember, ...updatedData };
    setCurrentMember(updatedMember);
    setAllMembers(prev => prev.map(m => m.id === currentMember.id ? updatedMember : m));
    localStorage.setItem(`member_${appId}`, JSON.stringify(updatedMember));
  };

  const createInitialAdmin = () => {
    if (!initName.trim()) return;
    const admin = {
      id: "admin-" + Date.now(),
      name: initName.trim(),
      role: '管理員',
      avatarColor: '#3b82f6',
      photo: null
    };
    setAllMembers([admin]);
    setInitName("");
  };

  const value = {
    currentMember, allMembers, setAllMembers, login, logout, updateMember,
    createInitialAdmin, initName, setInitName,
    globalItinerary, setGlobalItinerary,
    tripDates, setTripDates, walletDates, setWalletDates,
    trips, setTrips, flights, setFlights, stays, setStays,
    shoppingList, setShoppingList, 
    sharedTodos, setSharedTodos, 
    sharedWallet, setSharedWallet, sharedNotes, setSharedNotes,
    personalWallet, setPersonalWallet, personalNotes, setPersonalNotes
  };
  return <MemberContext.Provider value={value}>{children}</MemberContext.Provider>;
}

export const useMember = () => useContext(MemberContext);

// ----------------------------------------------------------------------
// 2. 通用 UI 組件
// ----------------------------------------------------------------------

const Modal = ({ isOpen, onClose, title, children }) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={onClose}></div>
      <div className="relative bg-white rounded-[2.5rem] w-[95vw] max-w-md p-6 sm:p-8 max-h-[90vh] overflow-y-auto no-scrollbar flex flex-col shadow-2xl animate-in zoom-in duration-200">
        <div className="flex justify-between items-center mb-4 shrink-0 border-b border-slate-50 pb-3">
           <h3 className="text-lg font-black text-slate-800 tracking-tight">{title}</h3>
           <button onClick={onClose} className="p-1.5 bg-slate-50 rounded-full text-slate-400 active:scale-90"><X size={18}/></button>
        </div>
        <div className="flex-1 w-full flex flex-col gap-1">
          {children}
        </div>
      </div>
    </div>
  );
};

const FormField = ({ label, type = "text", value, onChange, placeholder, options }) => {
  return (
    <div className="mb-3 w-full shrink-0">
      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1 block">{label}</label>
      {type === 'textarea' ? (
         <textarea value={value || ''} onChange={e => onChange(e.target.value)} placeholder={placeholder} className="w-full bg-slate-50 border border-slate-100 rounded-xl p-3 font-bold text-slate-700 focus:ring-2 focus:ring-blue-100 outline-none resize-none min-h-[60px]" />
      ) : type === 'select' ? (
        <select value={value || ''} onChange={e => onChange(e.target.value)} className="w-full bg-slate-50 border border-slate-100 rounded-xl p-3 font-bold text-slate-700 focus:ring-2 focus:ring-blue-100 outline-none appearance-none">
           <option value="" disabled>請選擇</option>
           {options?.map(o => <option key={o} value={o}>{o}</option>)}
        </select>
      ) : type === 'date' ? (
        <input type="date" value={value || ''} onChange={e => onChange(e.target.value)} className="w-full bg-slate-50 border border-slate-100 rounded-xl h-11 px-3 font-bold text-blue-600 outline-none text-sm" />
      ) : type === 'time' ? (
        <input type="time" value={value || ''} onChange={e => onChange(e.target.value)} className="w-full bg-slate-50 border border-slate-100 rounded-xl h-11 px-3 font-bold text-blue-600 outline-none text-sm" />
      ) : (
        <input type="text" value={value || ''} onChange={e => onChange(e.target.value)} placeholder={placeholder} className="w-full bg-slate-50 border border-slate-100 rounded-xl p-3 font-bold text-slate-700 focus:ring-2 focus:ring-blue-100 outline-none" />
      )}
    </div>
  );
};

const Avatar = ({ member, className = "w-10 h-10" }) => {
  if (!member) return null;
  return member.photo ? (
    <img src={member.photo} alt={member.name} className={`${className} object-cover rounded-2xl border-2 border-white shadow-sm`} />
  ) : (
    <div className={`${className} rounded-2xl flex items-center justify-center text-white font-black shadow-sm border-2 border-white`} style={{ backgroundColor: member.avatarColor }}>
      {member.name.charAt(0).toUpperCase()}
    </div>
  );
};

const downloadTextFile = (content, filename) => {
  const element = document.createElement("a");
  const file = new Blob([content], {type: 'text/plain;charset=utf-8'});
  element.href = URL.createObjectURL(file);
  element.download = `${filename}.txt`;
  document.body.appendChild(element);
  element.click();
  document.body.removeChild(element);
};

// 智慧日期定位
const getSmartDate = (datesArray) => {
  if (!datesArray || datesArray.length === 0) return "待安排";
  const todayStr = new Date().toLocaleDateString('en-US', { month: '2-digit', day: '2-digit' }).replace('/', '/');
  const sortedDates = [...datesArray].filter(d => d !== "待安排").sort();
  
  if (sortedDates.includes(todayStr)) return todayStr;
  const futureDates = sortedDates.filter(d => d > todayStr);
  if (futureDates.length > 0) return futureDates[0];
  if (sortedDates.length > 0) return sortedDates[sortedDates.length - 1];
  return "待安排";
}; // ----------------------------------------------------------------------
// 3. 頁面組件: HomePage
// ----------------------------------------------------------------------

const HomePage = ({ onNavigate }) => {
  const { trips, setTrips, flights, setFlights, stays, setStays, globalItinerary, sharedWallet, personalWallet, currentMember } = useMember();
  const [modal, setModal] = useState({ type: null, data: null });
  const isAdmin = currentMember?.role === "管理員";

  const walletBalances = useMemo(() => {
    const totals = { JPY: 0, KRW: 0, TWD: 0 };
    [...sharedWallet, ...personalWallet].forEach(item => {
      const amt = Number(item.amount) || 0;
      if (item.type === "存入") totals[item.currency] += amt;
      else totals[item.currency] -= amt;
    });
    return totals;
  }, [sharedWallet, personalWallet]);

  const nextTripItem = useMemo(() => {
    const now = new Date().setHours(0, 0, 0, 0);
    return [...globalItinerary]
      .filter(i => i.date !== "待安排")
      .sort((a, b) => a.date.localeCompare(b.date) || a.time.localeCompare(b.time))
      .find(i => new Date(`2026/${i.date}`).getTime() >= now);
  }, [globalItinerary]);

  const getDDay = (targetDate) => {
    const diff = new Date(targetDate) - new Date().setHours(0, 0, 0, 0);
    return Math.ceil(diff / 86400000);
  };

  const handleSave = (data) => {
    if (modal.type === 'trip') {
      if (data.id) setTrips(trips.map(t => t.id === data.id ? data : t));
      else setTrips([...trips, { ...data, id: Date.now() }]);
    } else if (modal.type === 'flight') {
      if (data.id) setFlights(flights.map(f => f.id === data.id ? data : f));
      else setFlights([...flights, { ...data, id: Date.now() }]);
    } else if (modal.type === 'stay') {
      if (data.id) setStays(stays.map(s => s.id === data.id ? data : s));
      else setStays([...stays, { ...data, id: Date.now() }]);
    }
    setModal({ type: null, data: null });
  };

  return (
    <div className="px-4 pt-4 space-y-6 animate-in fade-in duration-500 pb-10">
      <section className="grid grid-cols-3 gap-2 px-1">
        <div className="bg-rose-50 border-2 border-rose-100 p-4 rounded-[2rem] text-center shadow-sm">
          <p className="text-[10px] font-black text-rose-400 mb-1 uppercase tracking-tighter">JPY</p>
          <p className="text-sm font-black text-rose-600">{walletBalances.JPY >= 0 ? '+' : ''}{walletBalances.JPY.toLocaleString()}</p>
        </div>
        <div className="bg-indigo-50 border-2 border-indigo-100 p-4 rounded-[2rem] text-center shadow-sm">
          <p className="text-[10px] font-black text-indigo-400 mb-1 uppercase tracking-tighter">KRW</p>
          <p className="text-sm font-black text-indigo-600">{walletBalances.KRW >= 0 ? '+' : ''}{walletBalances.KRW.toLocaleString()}</p>
        </div>
        <div className="bg-emerald-50 border-2 border-emerald-100 p-4 rounded-[2rem] text-center shadow-sm">
          <p className="text-[10px] font-black text-emerald-400 mb-1 uppercase tracking-tighter">TWD</p>
          <p className="text-sm font-black text-emerald-600">{walletBalances.TWD >= 0 ? '+' : ''}{walletBalances.TWD.toLocaleString()}</p>
        </div>
      </section>

      <section>
        <div className="flex justify-between items-center mb-3 px-1 text-[10px] font-black text-slate-400 uppercase tracking-widest">
          <span><Clock size={12} className="inline mr-1 mb-0.5"/> 旅遊倒數計時</span>
          {isAdmin && <button onClick={() => setModal({ type: 'trip', data: {} })} className="text-blue-500 active:scale-90"><Plus size={16}/></button>}
        </div>
        {trips.map(t => (
          <div key={t.id} className="relative bg-gradient-to-br from-blue-600 to-sky-400 p-6 rounded-[2.5rem] text-white shadow-xl shadow-blue-100 overflow-hidden mb-3 group">
            {isAdmin && (
              <div className="absolute top-4 right-5 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <button onClick={() => setModal({ type: 'trip', data: t })} className="p-1.5 bg-white/20 rounded-full"><Edit2 size={12}/></button>
                <button onClick={() => setTrips(p => p.filter(x => x.id !== t.id))} className="p-1.5 bg-white/20 rounded-full"><Trash2 size={12}/></button>
              </div>
            )}
            <h2 className="text-sm font-bold mb-3 pr-10 opacity-90 tracking-tight">{t.title}</h2>
            <div className="flex items-end gap-2">
              <span className="text-5xl font-black tracking-tighter">D-{getDDay(t.date)}</span>
              <span className="text-blue-100 text-[10px] font-bold mb-1.5 uppercase tracking-widest">Days Left</span>
            </div>
          </div>
        ))}
      </section>

      <section>
        <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3 px-1">即將到來的行程</div>
        <div onClick={() => onNavigate('trip')} className="bg-white border-2 border-slate-50 p-5 rounded-[2.5rem] flex items-center gap-5 active:scale-[0.98] transition-all cursor-pointer shadow-xl shadow-blue-50/20">
          <div className="w-12 h-12 bg-blue-600 text-white rounded-2xl flex items-center justify-center font-black text-xs shadow-lg shadow-blue-100 shrink-0">
            {nextTripItem ? nextTripItem.time : "--:--"}
          </div>
          <div className="flex-1 pr-2">
            <p className="text-[9px] font-black text-blue-400 uppercase mb-1 tracking-widest">Next Stop</p>
            <h4 className="text-base font-bold text-slate-800 tracking-tight leading-tight line-clamp-2">
              {nextTripItem ? nextTripItem.name : "目前暫無即將到來的行程"}
            </h4>
          </div>
          <div className="bg-blue-50 p-2 rounded-full text-blue-500 shrink-0"><ChevronRight size={20} /></div>
        </div>
      </section>

      <section className="space-y-5">
        <div className="flex justify-between items-center px-1 font-black text-slate-400 text-[9px] uppercase tracking-widest">
          <span>航班資訊 (Boarding Pass)</span>
          {isAdmin && <button onClick={() => setModal({ type: 'flight', data: {} })} className="text-blue-500"><Plus size={16}/></button>}
        </div>
        {flights.map(f => (
          <div key={f.id} className="relative bg-white border-2 border-blue-50 rounded-[2.5rem] overflow-hidden shadow-xl mb-4 group">
            {isAdmin && (
              <div className="absolute top-5 right-6 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <button onClick={() => setModal({ type: 'flight', data: f })} className="p-1 text-slate-300"><Edit2 size={12}/></button>
                <button onClick={() => setFlights(p => p.filter(x => x.id !== f.id))} className="p-1 text-red-100"><Trash2 size={12}/></button>
              </div>
            )}
            <div className="p-5">
              <div className="flex items-center gap-3 mb-4">
                <span className="bg-blue-600 text-white px-3 py-1 rounded-full font-black text-[10px] tracking-widest">{f.no}</span>
                <span className="text-slate-300 text-[10px] font-bold tracking-widest">{f.date}</span>
              </div>
              <div className="flex justify-between items-center px-2">
                <p className="text-3xl font-black text-slate-700 tracking-tighter">{f.from}</p>
                <div className="flex-1 border-b-2 border-dotted border-blue-100 mx-5 relative mb-2">
                  <Plane size={16} className="absolute -top-2.5 left-1/2 -translate-x-1/2 text-blue-200 rotate-90 bg-white px-1" />
                </div>
                <p className="text-3xl font-black text-slate-700 tracking-tighter">{f.to}</p>
              </div>
            </div>
            <div className="p-4 bg-blue-50/40 flex justify-between text-[11px] font-black px-8 border-t border-white shadow-inner">
              <div><span className="text-blue-300 mr-2 uppercase">Dep</span><span className="text-blue-600">{f.dep}</span></div>
              <div><span className="text-blue-300 mr-2 uppercase">Arr</span><span className="text-blue-600">{f.arr}</span></div>
            </div>
          </div>
        ))}
        
        <div className="flex justify-between items-center px-1 font-black text-slate-400 text-[9px] uppercase tracking-widest pt-2">
          <span>下榻飯店 (Stay)</span>
          {isAdmin && <button onClick={() => setModal({ type: 'stay', data: {} })} className="text-blue-500"><Plus size={16}/></button>}
        </div>
        {stays.map(s => (
          <div key={s.id} className="relative bg-white border-2 border-slate-50 p-5 rounded-[2.5rem] shadow-lg flex items-center justify-between group">
            {isAdmin && (
              <div className="absolute top-2 right-6 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <button onClick={() => setModal({ type: 'stay', data: s })} className="p-1 text-slate-300"><Edit2 size={8}/></button>
                <button onClick={() => setStays(p => p.filter(x => x.id !== s.id))} className="p-1 text-red-100"><Trash2 size={8}/></button>
              </div>
            )}
            <div className="flex-1 pr-4">
              <h4 className="text-base font-bold text-slate-800 mb-1.5 leading-tight">{s.name}</h4>
              <p className="text-[10px] font-bold text-blue-400 tracking-widest uppercase flex items-center gap-1"><Calendar size={10}/> {s.checkIn} — {s.checkOut}</p>
            </div>
            {s.mapUrl && (
              <a href={s.mapUrl} target="_blank" rel="noreferrer" className="w-12 h-12 bg-blue-50 text-blue-500 rounded-3xl flex flex-col items-center justify-center active:scale-90 border border-blue-100 shrink-0">
                <Navigation size={18} />
              </a>
            )}
          </div>
        ))}
      </section>

      <Modal isOpen={!!modal.type} onClose={() => setModal({ type: null, data: null })} title="首頁內容編輯">
         {modal.type === 'trip' && (
           <>
             <FormField label="旅行計畫名稱" value={modal.data?.title} onChange={v => setModal({...modal, data: {...modal.data, title: v}})} placeholder="如：釜山之旅" />
             <FormField label="出發日期" type="date" value={modal.data?.date} onChange={v => setModal({...modal, data: {...modal.data, date: v}})} />
           </>
         )}
         {modal.type === 'flight' && (
           <>
             <div className="grid grid-cols-2 gap-3">
                <FormField label="航班號" value={modal.data?.no} onChange={v => setModal({...modal, data: {...modal.data, no: v}})} />
                <FormField label="日期" value={modal.data?.date} onChange={v => setModal({...modal, data: {...modal.data, date: v}})} />
             </div>
             <div className="grid grid-cols-2 gap-3">
                <FormField label="出發代碼" value={modal.data?.from} onChange={v => setModal({...modal, data: {...modal.data, from: v}})} />
                <FormField label="抵達代碼" value={modal.data?.to} onChange={v => setModal({...modal, data: {...modal.data, to: v}})} />
             </div>
             <div className="grid grid-cols-2 gap-3">
                <FormField label="起飛時間" type="time" value={modal.data?.dep} onChange={v => setModal({...modal, data: {...modal.data, dep: v}})} />
                <FormField label="抵達時間" type="time" value={modal.data?.arr} onChange={v => setModal({...modal, data: {...modal.data, arr: v}})} />
             </div>
           </>
         )}
         {modal.type === 'stay' && (
           <>
             <FormField label="飯店名稱" value={modal.data?.name} onChange={v => setModal({...modal, data: {...modal.data, name: v}})} />
             <div className="grid grid-cols-2 gap-3">
                <FormField label="入住日期" value={modal.data?.checkIn} onChange={v => setModal({...modal, data: {...modal.data, checkIn: v}})} />
                <FormField label="退房日期" value={modal.data?.checkOut} onChange={v => setModal({...modal, data: {...modal.data, checkOut: v}})} />
             </div>
             <FormField label="Map 連結" value={modal.data?.mapUrl} onChange={v => setModal({...modal, data: {...modal.data, mapUrl: v}})} />
           </>
         )}
         <button onClick={() => handleSave(modal.data)} className="w-full bg-blue-600 text-white font-black py-4 rounded-[1.5rem] shadow-xl shadow-blue-100 active:scale-95 transition-all mt-2">確認儲存</button>
      </Modal>
    </div>
  );
};

// ----------------------------------------------------------------------
// 4. 頁面組件: TripPage (行程)
// ----------------------------------------------------------------------

const getCategoryColor = (cat) => {
  const map = {
    '景點': 'bg-teal-50 text-teal-600 border-teal-100',
    '美食': 'bg-orange-50 text-orange-600 border-orange-100',
    '購物': 'bg-pink-50 text-pink-600 border-pink-100',
    '交通': 'bg-purple-50 text-purple-600 border-purple-100',
    '住宿': 'bg-blue-50 text-blue-600 border-blue-100',
    '換匯': 'bg-rose-50 text-rose-600 border-rose-100',
    '其他': 'bg-slate-50 text-slate-600 border-slate-100',
  };
  return map[cat] || map['其他'];
};

const TripPage = ({ onDownload }) => {
  const { globalItinerary, setGlobalItinerary, tripDates, setTripDates, currentMember } = useMember();
  const [selectedDate, setSelectedDate] = useState(() => getSmartDate(tripDates));
  const [isMapMode, setIsMapMode] = useState(false);
  const [modal, setModal] = useState({ type: null, data: null });
  const [tempPhotos, setTempPhotos] = useState([]);
  const isAdmin = currentMember?.role === "管理員";

  const filteredItems = useMemo(() => 
    globalItinerary.filter(i => i.date === selectedDate).sort((a,b) => a.time.localeCompare(b.time))
  , [globalItinerary, selectedDate]);

  useEffect(() => {
    onDownload(() => () => {
      let text = `行程清單 - ${selectedDate}\n\n`;
      filteredItems.forEach(i => {
        text += `[${i.time}] ${i.name} (${i.category})\n`;
        if(i.note) text += `備註: ${i.note}\n`;
        if(i.mapUrl) text += `地圖: ${i.mapUrl}\n`;
        text += `---------------------------\n`;
      });
      downloadTextFile(text, `Trip_${selectedDate.replace('/','-')}`);
    });
  }, [filteredItems, selectedDate, onDownload]);

  return (
    <div className="relative animate-in fade-in pb-10">
      <div className="sticky top-0 z-30 px-4 pt-3 pb-3 bg-white/95 backdrop-blur-md border-b border-blue-50 shadow-sm">
        <div className="flex justify-between items-center mb-3 px-1">
          <h3 className="text-[10px] font-black text-blue-500 uppercase tracking-widest">詳細時間軸</h3>
          <button onClick={() => setIsMapMode(!isMapMode)} className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold active:scale-95 shadow-sm transition-all border ${isMapMode ? 'bg-blue-600 text-white border-blue-600' : 'bg-blue-50 text-blue-600 border-blue-100'}`}>
            <Map size={12}/> {isMapMode ? "列表模式" : "地圖模式"}
          </button>
        </div>
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 px-1">
          {tripDates.map((d) => (
            <button key={d} onClick={() => setSelectedDate(d)} className={`flex-shrink-0 px-5 py-2.5 rounded-2xl text-[11px] font-bold transition-all border flex items-center gap-1.5 ${selectedDate === d ? 'bg-blue-600 text-white border-blue-600 shadow-md scale-105' : 'bg-white text-blue-300 border-blue-50'}`}>
              {d} {isAdmin && d !== "待安排" && <X size={10} onClick={(e) => { e.stopPropagation(); setTripDates(p=>p.filter(it=>it!==d)); }} className="hover:text-white" />}
            </button>
          ))}
          {isAdmin && <button onClick={() => { const nd = prompt("輸入日期(MM/DD):"); if(nd && !tripDates.includes(nd)) setTripDates([...tripDates, nd].sort()); }} className="flex-shrink-0 w-9 h-9 bg-blue-50 text-blue-400 rounded-xl flex items-center justify-center border-dashed border-2 border-blue-100 active:scale-95"><Plus size={16}/></button>}
        </div>
      </div>

      {isMapMode ? (
        <div className="mt-4 mx-4 bg-slate-100 rounded-[2.5rem] p-4 min-h-[400px] flex flex-col items-center justify-center border-2 border-blue-50 shadow-inner relative overflow-hidden">
           <MapPin size={48} className="text-blue-200 mb-2" />
           <p className="text-xs font-bold text-slate-400">地圖預覽模式</p>
           <div className="absolute inset-4 pointer-events-none">
             {filteredItems.filter(i => i.mapUrl).map((item, idx) => (
                <div key={item.id} className="absolute bg-white/90 backdrop-blur p-2 rounded-xl shadow-lg border border-blue-100 flex items-center gap-2 pointer-events-auto" style={{ top: `${20 + (idx*15)}%`, left: `${10 + (idx%2)*40}%` }}>
                   <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center text-white text-[8px] font-bold">{idx+1}</div>
                   <div className="text-[10px] font-bold text-slate-700 max-w-[80px] truncate">{item.name}</div>
                </div>
             ))}
           </div>
        </div>
      ) : (
        <div className="space-y-4 mt-5 px-4">
          {filteredItems.map(item => (
            <div key={item.id} className="relative bg-white border border-blue-50 p-6 rounded-[2.5rem] shadow-xl group animate-in slide-in-from-bottom-2">
              {isAdmin && (
                <div className="absolute top-5 right-6 flex gap-1.5 opacity-40 group-hover:opacity-100 z-10">
                  <button onClick={() => { setModal({ type: 'item', data: item }); setTempPhotos(item.photos || []); }} className="p-1 text-slate-400 bg-slate-100 rounded-lg"><Edit2 size={12}/></button>
                  <button onClick={() => setGlobalItinerary(p => p.filter(it => it.id !== item.id))} className="p-1 text-red-400 bg-red-50 rounded-lg"><Trash2 size={12}/></button>
                </div>
              )}
              <div className="flex items-center gap-2 mb-4 font-bold text-[9px]">
                <span className="bg-blue-600 text-white px-2.5 py-0.5 rounded-lg shadow-md">{item.time}</span>
                <span className={`px-2.5 py-0.5 rounded-lg border uppercase tracking-widest ${getCategoryColor(item.category)}`}>{item.category}</span>
              </div>
              <div className="flex justify-between items-start gap-6">
                <div className="flex-1 pr-14">
                  <h4 className="text-base font-bold text-slate-800 leading-tight mb-3">{item.name}</h4>
                  {item.note && <div className="bg-blue-50/50 border-l-4 border-blue-500 p-3.5 mb-3 text-xs text-slate-600 italic rounded-r-2xl whitespace-pre-wrap">{item.note}</div>}
                  {item.photos?.length > 0 && (
                     <div className="flex gap-2 mb-3 overflow-x-auto no-scrollbar">
                        {item.photos.map((p, i) => <img key={i} src={p} className="w-16 h-16 object-cover rounded-xl border border-slate-100 shadow-sm shrink-0" alt="pic"/>)}
                     </div>
                  )}
                  <div className="flex items-center gap-1.5 text-[10px] font-bold text-slate-300 uppercase tracking-widest"><UserCircle2 size={10}/> 編輯：{item.lastEdited}</div>
                </div>
                {item.mapUrl && <a href={item.mapUrl} target="_blank" rel="noreferrer" className="w-12 h-12 bg-blue-50 text-blue-500 rounded-3xl flex items-center justify-center active:scale-90 shadow-sm border border-blue-100 shrink-0"><Navigation size={18} /></a>}
              </div>
            </div>
          ))}
          {filteredItems.length === 0 && <div className="py-20 text-center text-blue-200 text-xs font-bold uppercase tracking-widest italic">尚未安排行程</div>}
        </div>
      )}

      {isAdmin && <button onClick={() => { setModal({ type: 'item', data: { category: '景點', time: '12:00', date: selectedDate } }); setTempPhotos([]); }} className="fixed bottom-24 right-8 w-14 h-14 bg-blue-600 text-white rounded-3xl shadow-xl flex items-center justify-center active:scale-90 z-[60] border-4 border-white shadow-blue-200"><Plus size={30} strokeWidth={3} /></button>}
      
      <Modal isOpen={!!modal.type} onClose={() => setModal({ type: null, data: null })} title="編輯行程">
         <div className="grid grid-cols-2 gap-3">
           <FormField label="日期" type="select" options={tripDates} value={modal.data?.date} onChange={v => setModal({...modal, data: {...modal.data, date: v}})} />
           <FormField label="時間" type="time" value={modal.data?.time} onChange={v => setModal({...modal, data: {...modal.data, time: v}})} />
         </div>
         <FormField label="類別" type="select" options={['景點', '美食', '購物', '交通', '住宿', '換匯', '其他']} value={modal.data?.category} onChange={v => setModal({...modal, data: {...modal.data, category: v}})} />
         <FormField label="項目名稱" value={modal.data?.name} onChange={v => setModal({...modal, data: {...modal.data, name: v}})} />
         <FormField label="Map 連結 (選填)" value={modal.data?.mapUrl} onChange={v => setModal({...modal, data: {...modal.data, mapUrl: v}})} />
         <FormField label="備註 (選填)" type="textarea" value={modal.data?.note} onChange={v => setModal({...modal, data: {...modal.data, note: v}})} />
         
         <div className="mb-4">
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5 block">相片紀錄 (最多 5 張)</label>
            <div className="flex flex-wrap gap-2">
              {tempPhotos.map((url, idx) => (
                <div key={idx} className="relative w-14 h-14 rounded-xl overflow-hidden border border-slate-100"><img src={url} className="w-full h-full object-cover" alt="tmp" /><button onClick={() => setTempPhotos(p => p.filter((_, i) => i !== idx))} className="absolute top-0 right-0 p-1 bg-red-500/80 text-white"><X size={10}/></button></div>
              ))}
              {tempPhotos.length < 5 && (
                <button onClick={() => document.getElementById('trip-photo-up').click()} className="w-14 h-14 bg-slate-50 border-2 border-dashed border-slate-200 rounded-xl flex items-center justify-center text-slate-300"><Camera size={18}/></button>
              )}
            </div>
            <input type="file" id="trip-photo-up" className="hidden" multiple accept="image/*" onChange={(e) => {
              Array.from(e.target.files).forEach(file => {
                const r = new FileReader();
                r.onloadend = () => setTempPhotos(p => p.length < 5 ? [...p, r.result] : p);
                r.readAsDataURL(file);
              });
            }} />
         </div>

         <button onClick={() => {
           if(!modal.data.name) return;
           const finalData = { ...modal.data, photos: tempPhotos, lastEdited: currentMember.name };
           if(modal.data.id) setGlobalItinerary(p => p.map(it => it.id === modal.data.id ? finalData : it));
           else setGlobalItinerary(p => [...p, { ...finalData, id: Date.now() }]);
           setModal({type:null});
         }} className="w-full bg-blue-600 text-white font-black py-4 rounded-3xl shadow-xl active:scale-95 mt-1">確認儲存</button>
      </Modal>
    </div>
  );
}; // ----------------------------------------------------------------------
// 5. 頁面組件: FoodPage (美食)
// ----------------------------------------------------------------------

const FoodPage = ({ onDownload }) => {
  const { globalItinerary, setGlobalItinerary, tripDates, currentMember } = useMember();
  const [arrangedStatus, setArrangedStatus] = useState("待安排"); 
  const [subTab, setSubTab] = useState("釜山");
  const [isMapMode, setIsMapMode] = useState(false);
  const [modal, setModal] = useState({ type: null, data: null });
  const [tempPhotos, setTempPhotos] = useState([]);
  const isAdmin = currentMember?.role === "管理員";

  useEffect(() => {
    if (arrangedStatus === "已安排") setSubTab(getSmartDate(tripDates));
    else setSubTab("釜山");
  }, [arrangedStatus, tripDates]);

  const foodList = useMemo(() => globalItinerary.filter(i => {
    const isFood = i.category === "美食";
    if (arrangedStatus === "待安排") return isFood && i.date === "待安排" && i.city === subTab;
    return isFood && i.date === subTab && i.date !== "待安排";
  }), [globalItinerary, arrangedStatus, subTab]);

  useEffect(() => {
    onDownload(() => () => {
      let text = `美食清單 - ${arrangedStatus} (${subTab})\n\n`;
      foodList.forEach(i => {
        text += `[${i.time || '無時間'}] ${i.name}\n`;
        if(i.note) text += `備註: ${i.note}\n`;
        if(i.mapUrl) text += `地圖: ${i.mapUrl}\n`;
        text += `---------------------------\n`;
      });
      downloadTextFile(text, `Food_${subTab.replace('/','-')}`);
    });
  }, [foodList, arrangedStatus, subTab, onDownload]);

  return (
    <div className="relative animate-in fade-in pb-10">
      <div className="sticky top-0 z-30 px-4 pt-3 pb-2 bg-white/95 backdrop-blur-md border-b border-orange-50 shadow-sm flex flex-col gap-3">
        <div className="flex justify-between items-center px-1">
          <div className="flex bg-orange-50/50 p-1 rounded-3xl shadow-inner border border-white">
            {["待安排", "已安排"].map(t => (
              <button key={t} onClick={() => setArrangedStatus(t)} className={`px-5 py-2 text-[11px] font-bold rounded-2xl transition-all ${arrangedStatus === t ? 'bg-white text-orange-600 shadow-md' : 'text-slate-400'}`}>{t}</button>
            ))}
          </div>
          <button onClick={() => setIsMapMode(!isMapMode)} className={`flex items-center gap-1.5 px-3 py-2 rounded-full text-[10px] font-bold active:scale-95 shadow-sm border transition-all ${isMapMode ? 'bg-orange-500 text-white border-orange-500' : 'bg-orange-50 text-orange-600 border-orange-100'}`}>
            <Map size={12}/> {isMapMode ? "列表模式" : "地圖模式"}
          </button>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 px-1">
          {(arrangedStatus === "待安排" ? ["釜山", "東京"] : tripDates.filter(d => d !== "待安排")).map(tab => (
            <button key={tab} onClick={() => setSubTab(tab)} className={`flex-shrink-0 px-6 py-2 rounded-2xl text-[11px] font-bold transition-all border ${subTab === tab ? 'bg-orange-600 text-white border-orange-600 shadow-lg scale-105' : 'bg-white text-orange-300 border-orange-50'}`}>{tab}</button>
          ))}
        </div>
      </div>

      {isMapMode ? (
        <div className="mt-4 mx-4 bg-slate-100 rounded-[2.5rem] p-4 min-h-[400px] flex flex-col items-center justify-center border-2 border-orange-50 shadow-inner relative overflow-hidden">
           <MapPin size={48} className="text-orange-200 mb-2" />
           <p className="text-xs font-bold text-slate-400">地圖預覽模式</p>
           <div className="absolute inset-4 pointer-events-none">
             {foodList.filter(i => i.mapUrl).map((item, idx) => (
                <div key={item.id} className="absolute bg-white/90 backdrop-blur p-2 rounded-xl shadow-lg border border-orange-100 flex items-center gap-2 pointer-events-auto" style={{ top: `${10 + (idx*20)}%`, left: `${20 + (idx%2)*30}%` }}>
                   <div className="w-6 h-6 bg-orange-500 rounded-full flex items-center justify-center text-white text-[8px] font-bold">{idx+1}</div>
                   <div className="text-[10px] font-bold text-slate-700 truncate max-w-[80px]">{item.name}</div>
                </div>
             ))}
           </div>
        </div>
      ) : (
        <div className="space-y-4 mt-5 px-4">
          {foodList.map(item => (
            <div key={item.id} className="relative bg-white border border-orange-50 p-6 rounded-[2.5rem] shadow-xl group animate-in slide-in-from-bottom-2">
              {isAdmin && (
                <div className="absolute top-4 right-6 flex gap-1.5 opacity-40 group-hover:opacity-100 z-10">
                  <button onClick={() => { setModal({ type: 'food', data: item }); setTempPhotos(item.photos || []); }} className="p-1.5 text-slate-400 bg-slate-100 rounded-lg"><Edit2 size={12}/></button>
                  <button onClick={() => setGlobalItinerary(p => p.filter(it => it.id !== item.id))} className="p-1.5 text-red-400 bg-red-50 rounded-lg"><Trash2 size={12}/></button>
                </div>
              )}
              <div className="flex justify-between items-start gap-6">
                <div className="flex-1 pr-14">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="bg-orange-100 text-orange-600 px-3 py-0.5 rounded-lg font-bold text-[9px] uppercase border border-orange-200">美食口袋</span>
                    {item.date !== "待安排" && <span className="bg-blue-50 text-blue-500 px-2 py-0.5 rounded-lg font-bold text-[9px] border border-blue-100">{item.time}</span>}
                  </div>
                  <h4 className="text-base font-bold text-slate-800 leading-tight mb-3">{item.name}</h4>
                  {item.note && <p className="bg-orange-50/50 p-3.5 rounded-2xl text-xs text-slate-600 border-l-4 border-orange-300 italic leading-relaxed mb-3 whitespace-pre-wrap">{item.note}</p>}
                  
                  {item.photos?.length > 0 && (
                     <div className="flex gap-2 mb-3 overflow-x-auto no-scrollbar">
                        {item.photos.map((p, i) => <img key={i} src={p} className="w-16 h-16 object-cover rounded-xl border border-slate-100 shadow-sm shrink-0" alt="pic"/>)}
                     </div>
                  )}

                  <p className="text-[10px] font-bold text-slate-300 uppercase tracking-widest"><UserCircle2 size={10} className="inline mr-1"/>編輯者：{item.lastEdited}</p>
                </div>
                {item.mapUrl && <a href={item.mapUrl} target="_blank" rel="noreferrer" className="w-12 h-12 bg-orange-50 text-orange-500 rounded-3xl flex items-center justify-center active:scale-90 shadow-sm border border-orange-100 shrink-0"><Navigation size={18}/></a>}
              </div>
            </div>
          ))}
          {foodList.length === 0 && <div className="py-24 text-center text-orange-200 text-xs font-bold uppercase tracking-widest italic opacity-60">尚無美食清單</div>}
        </div>
      )}
      
      {isAdmin && <button onClick={() => { setModal({ type: 'food', data: { category: '美食', date: arrangedStatus === "已安排" ? subTab : "待安排", city: arrangedStatus === "待安排" ? subTab : "釜山", time: "12:00" } }); setTempPhotos([]); }} className="fixed bottom-24 right-8 w-14 h-14 bg-orange-500 text-white rounded-3xl shadow-xl flex items-center justify-center active:scale-90 z-[60] border-4 border-white"><Plus size={30} strokeWidth={3} /></button>}

      <Modal isOpen={!!modal.type} onClose={() => setModal({ type: null, data: null })} title="編輯美食">
         <div className="grid grid-cols-2 gap-3">
           <FormField label="日期" type="select" options={tripDates} value={modal.data?.date} onChange={v => setModal({...modal, data: {...modal.data, date: v}})} />
           {modal.data?.date !== "待安排" ? (
             <FormField label="時間" type="time" value={modal.data?.time} onChange={v => setModal({...modal, data: {...modal.data, time: v}})} />
           ) : (
             <FormField label="城市" type="select" options={['釜山', '東京']} value={modal.data?.city} onChange={v => setModal({...modal, data: {...modal.data, city: v}})} />
           )}
         </div>
         
         <FormField label="美食名稱" value={modal.data?.name} onChange={v => setModal({...modal, data: {...modal.data, name: v}})} />
         <FormField label="Map 連結 (選填)" value={modal.data?.mapUrl} onChange={v => setModal({...modal, data: {...modal.data, mapUrl: v}})} />
         <FormField label="備註 (選填)" type="textarea" value={modal.data?.note} onChange={v => setModal({...modal, data: {...modal.data, note: v}})} />
         
         <div className="mb-4">
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5 block">相片紀錄 (最多 5 張)</label>
            <div className="flex flex-wrap gap-2">
              {tempPhotos.map((url, idx) => (
                <div key={idx} className="relative w-14 h-14 rounded-xl overflow-hidden border border-slate-100"><img src={url} className="w-full h-full object-cover" alt="tmp" /><button onClick={() => setTempPhotos(p => p.filter((_, i) => i !== idx))} className="absolute top-0 right-0 p-1 bg-red-500/80 text-white"><X size={10}/></button></div>
              ))}
              {tempPhotos.length < 5 && (
                <button onClick={() => document.getElementById('food-photo-up').click()} className="w-14 h-14 bg-slate-50 border-2 border-dashed border-slate-200 rounded-xl flex items-center justify-center text-slate-300"><Camera size={18}/></button>
              )}
            </div>
            <input type="file" id="food-photo-up" className="hidden" multiple accept="image/*" onChange={(e) => {
              Array.from(e.target.files).forEach(file => {
                const r = new FileReader();
                r.onloadend = () => setTempPhotos(p => p.length < 5 ? [...p, r.result] : p);
                r.readAsDataURL(file);
              });
            }} />
         </div>

         <button onClick={() => {
           if(!modal.data.name) return;
           const finalData = { ...modal.data, photos: tempPhotos, lastEdited: currentMember.name, category: '美食' };
           if(modal.data.id) setGlobalItinerary(p => p.map(it => it.id === modal.data.id ? finalData : it));
           else setGlobalItinerary(p => [...p, { ...finalData, id: Date.now() }]);
           setModal({type:null});
         }} className="w-full bg-orange-500 text-white font-black py-4 rounded-[1.5rem] shadow-xl mt-1 active:scale-95">確認儲存</button>
      </Modal>
    </div>
  );
};

// ----------------------------------------------------------------------
// 6. 頁面組件: ShoppingPage (購物) & 連動記帳
// ----------------------------------------------------------------------

const CurrencyBadge = ({ amount, currency }) => {
  const config = {
    JPY: { sym: '¥', text: 'text-rose-500', bg: 'bg-rose-50', border: 'border-rose-100' },
    KRW: { sym: '₩', text: 'text-indigo-500', bg: 'bg-indigo-50', border: 'border-indigo-100' },
    TWD: { sym: '$', text: 'text-emerald-600', bg: 'bg-emerald-50', border: 'border-emerald-100' }
  };
  const c = config[currency] || config.TWD;
  return (
    <div className={`flex items-center gap-1.5 px-3 py-1 rounded-full border ${c.bg} ${c.border} shadow-sm w-fit`}>
      <span className={`text-[10px] font-black ${c.text}`}>{c.sym}</span>
      <span className={`text-sm font-black tracking-tight ${c.text}`}>{Number(amount).toLocaleString()}</span>
    </div>
  );
};

const ShoppingPage = ({ onDownload }) => {
  const { 
    allMembers, currentMember, 
    shoppingList, setShoppingList, 
    sharedWallet, setSharedWallet, 
    personalWallet, setPersonalWallet,
    walletDates, setWalletDates 
  } = useMember();
  
  const [viewMemberId, setViewMemberId] = useState(currentMember?.id);
  const [cityTab, setCityTab] = useState("釜山");
  const [isMapMode, setIsMapMode] = useState(false);
  const [modal, setModal] = useState({ type: null, data: null });
  const [tempPhotos, setTempPhotos] = useState([]);
  const [boughtModal, setBoughtModal] = useState(null);

  const sortedList = useMemo(() => {
    const list = shoppingList.filter(s => s.memberId === viewMemberId && s.city === cityTab);
    return [...list.filter(i => !i.isBought), ...list.filter(i => i.isBought)];
  }, [shoppingList, viewMemberId, cityTab]);

  const isOwner = viewMemberId === currentMember?.id;

  useEffect(() => {
    onDownload(() => () => {
      let text = `購物清單 - ${cityTab}\n\n`;
      sortedList.forEach(i => {
        text += `[${i.isBought?'已買':'未買'}] ${i.name}\n`;
        if(i.isBought && i.price && i.price !== "0") text += `價格: ${i.price} ${i.currency}\n`;
        if(i.note) text += `備註: ${i.note}\n`;
        text += `---------------------------\n`;
      });
      downloadTextFile(text, `Shopping_${cityTab}`);
    });
  }, [sortedList, cityTab, onDownload]);

  const handleDeleteShoppingItem = (item) => {
    if (item.recordedIn === "共用錢包" && item.walletRecordId) {
       setSharedWallet(p => p.filter(w => w.id !== item.walletRecordId));
    } else if (item.recordedIn === "個人記帳" && item.walletRecordId) {
       setPersonalWallet(p => p.filter(w => w.id !== item.walletRecordId));
    }
    setShoppingList(p => p.filter(s => s.id !== item.id));
  };

  const handleConfirmBought = (price, currency, target) => {
    const now = new Date();
    const dateStr = `${(now.getMonth()+1).toString().padStart(2,'0')}/${now.getDate().toString().padStart(2,'0')}`;
    const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false });
    
    let walletRecordId = null;

    if (target !== "略過不記帳" && price && price !== "0") {
      walletRecordId = Date.now();
      const record = {
        id: walletRecordId,
        name: `購買: ${boughtModal.name}`,
        type: "支出",
        amount: price,
        currency,
        date: dateStr,
        note: `自購物清單連動`,
        lastEdited: currentMember.name,
        shoppingItemId: boughtModal.id
      };

      if (!walletDates.includes(dateStr)) setWalletDates(prev => [...prev, dateStr].sort());
      if (target === "共用錢包") setSharedWallet(p => [...p, record]);
      else if (target === "個人記帳") setPersonalWallet(p => [...p, record]);
    }

    setShoppingList(p => p.map(s => s.id === boughtModal.id ? { 
      ...s, 
      isBought: true, 
      boughtAt: `${dateStr} ${timeStr}`, 
      completedBy: currentMember.name,
      price: target === "略過不記帳" ? null : price, 
      currency: target === "略過不記帳" ? null : currency, 
      recordedIn: target === "略過不記帳" ? null : target,
      walletRecordId
    } : s));
    
    setBoughtModal(null);
  };

  const handleUncheckBought = (item) => {
    if (item.recordedIn === "共用錢包" && item.walletRecordId) {
      setSharedWallet(p => p.filter(w => w.id !== item.walletRecordId));
    } else if (item.recordedIn === "個人記帳" && item.walletRecordId) {
      setPersonalWallet(p => p.filter(w => w.id !== item.walletRecordId));
    }
    setShoppingList(p => p.map(s => s.id === item.id ? {
      ...s, isBought: false, completedBy: null, boughtAt: null, price: null, currency: null, recordedIn: null, walletRecordId: null
    } : s));
  };

  return (
    <div className="relative animate-in fade-in pb-10">
      <div className="sticky top-0 z-30 px-4 pt-3 pb-2 bg-white/95 backdrop-blur-md border-b border-pink-50 shadow-sm flex flex-col gap-3">
        <div className="flex items-center gap-3 overflow-x-auto no-scrollbar px-1">
          {allMembers.map(m => (
            <button key={m.id} onClick={() => setViewMemberId(m.id)} className={`flex-shrink-0 flex flex-col items-center gap-1.5 transition-all ${viewMemberId === m.id ? 'scale-110' : 'opacity-30 grayscale'}`}>
              <Avatar member={m} className="w-10 h-10" />
              <span className="text-[8px] font-bold text-pink-500 uppercase tracking-widest">{m.name}</span>
            </button>
          ))}
        </div>

        <div className="flex justify-between items-center px-1">
          <div className="flex items-center gap-2">
            {["釜山", "東京"].map(tab => (
              <button key={tab} onClick={() => setCityTab(tab)} className={`px-5 py-2 rounded-2xl text-[11px] font-bold transition-all border ${cityTab === tab ? 'bg-pink-500 text-white border-pink-500 shadow-md' : 'bg-white text-pink-300 border-pink-50'}`}>{tab}</button>
            ))}
          </div>
          <button onClick={() => setIsMapMode(!isMapMode)} className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[10px] font-bold active:scale-95 shadow-sm border transition-all ${isMapMode ? 'bg-pink-500 text-white border-pink-500' : 'bg-pink-50 text-pink-500 border-pink-100'}`}>
            <MapPin size={12}/> {isMapMode ? "列表模式" : "地圖模式"}
          </button>
        </div>
      </div>

      {isMapMode ? (
        <div className="mt-4 mx-4 bg-slate-100 rounded-[2.5rem] p-4 min-h-[400px] flex flex-col items-center justify-center border-2 border-pink-50 shadow-inner relative overflow-hidden">
           <MapPin size={48} className="text-pink-200 mb-2" />
           <p className="text-xs font-bold text-slate-400">地圖預覽模式</p>
           <div className="absolute inset-4 pointer-events-none">
             {sortedList.filter(i => i.mapUrl).map((item, idx) => (
                <div key={item.id} className="absolute bg-white/90 backdrop-blur p-2 rounded-xl shadow-lg border border-pink-100 flex items-center gap-2 pointer-events-auto" style={{ top: `${15 + (idx*15)}%`, left: `${15 + (idx%3)*20}%` }}>
                   <div className="w-6 h-6 bg-pink-500 rounded-full flex items-center justify-center text-white text-[8px] font-bold">{idx+1}</div>
                   <div className="text-[10px] font-bold text-slate-700 truncate max-w-[80px]">{item.name}</div>
                </div>
             ))}
           </div>
        </div>
      ) : (
        <div className="space-y-4 mt-5 px-4">
          {sortedList.map(item => (
            <div key={item.id} className={`relative bg-white border border-pink-50 p-6 rounded-[2.5rem] shadow-xl group transition-all animate-in slide-in-from-bottom-2 ${item.isBought ? 'opacity-60 grayscale-[0.3] bg-slate-50/50' : ''}`}>
               <div className="absolute top-4 right-6 flex gap-1.5 opacity-40 group-hover:opacity-100 z-10">
                  {isOwner && <button onClick={() => { setModal({ type: 'edit', data: item }); setTempPhotos(item.photos || []); }} className="p-1 text-slate-300 hover:text-blue-500"><Edit2 size={12}/></button>}
                  {isOwner && <button onClick={() => handleDeleteShoppingItem(item)} className="p-1 text-red-100 hover:text-red-500"><Trash2 size={12}/></button>}
               </div>

               <div className="flex justify-between items-start gap-6">
                  <div className="flex-1 pr-2">
                     <div className="flex items-center gap-3 mb-3">
                        <button onClick={() => isOwner && (item.isBought ? handleUncheckBought(item) : setBoughtModal(item))} className={`w-7 h-7 rounded-xl flex items-center justify-center border-2 transition-all shadow-sm shrink-0 ${item.isBought ? 'bg-pink-500 border-pink-500 text-white' : 'border-pink-100 bg-pink-50/20 text-transparent'}`}>
                          <Check size={16} strokeWidth={4}/>
                        </button>
                        <h4 className={`text-base font-bold text-slate-800 tracking-tight leading-tight ${item.isBought ? 'line-through text-slate-400' : ''}`}>{item.name}</h4>
                     </div>

                     <div className="space-y-1 mb-3">
                        <div className="flex items-center gap-1.5 text-[10px] font-bold text-slate-400 uppercase tracking-widest"><UserCircle2 size={10}/> 建立者：{item.createdBy || "管理員"}</div>
                        {item.isBought && (
                          <div className="flex items-center gap-1.5 text-[10px] font-black text-pink-500 uppercase bg-pink-100/50 w-fit px-2 py-0.5 rounded-lg border border-pink-100">
                             <CheckCircle2 size={10}/> {item.completedBy} 完成於 {item.boughtAt}
                             {item.recordedIn && <span className="ml-1 opacity-70">, 計入{item.recordedIn}</span>}
                          </div>
                        )}
                     </div>

                     {item.isBought && item.price && item.price !== "0" && <CurrencyBadge amount={item.price} currency={item.currency} />}

                     {item.note && <p className="bg-pink-50/50 p-3 rounded-2xl text-xs font-medium text-slate-500 border-l-4 border-pink-200 mt-3 italic leading-relaxed whitespace-pre-wrap">{item.note}</p>}
                     
                     {item.photos?.length > 0 && (
                       <div className="flex gap-2 mt-3 overflow-x-auto no-scrollbar">
                          {item.photos.map((p, i) => <img key={i} src={p} className="w-14 h-14 object-cover rounded-xl border border-white shadow-sm flex-shrink-0" alt="photo" />)}
                       </div>
                     )}
                  </div>

                  {item.mapUrl && (
                    <a href={item.mapUrl} target="_blank" rel="noreferrer" className="w-14 h-14 bg-slate-900 text-white rounded-3xl flex flex-col items-center justify-center active:scale-90 flex-shrink-0 transition-all border-2 border-white shadow-xl shadow-slate-200">
                      <Navigation size={22} fill="currentColor" className="opacity-20"/>
                      <span className="text-[8px] font-bold mt-1">MAP</span>
                    </a>
                  )}
               </div>
            </div>
          ))}
          {sortedList.length === 0 && <div className="py-24 text-center text-pink-200 text-[10px] font-bold uppercase tracking-widest italic opacity-40">Empty List</div>}
        </div>
      )}

      {isOwner && (
        <button onClick={() => { setModal({ type: 'add', data: {} }); setTempPhotos([]); }} className="fixed bottom-24 right-8 w-14 h-14 bg-pink-500 text-white rounded-3xl shadow-[0_20px_50px_rgba(236,72,153,0.3)] flex items-center justify-center active:scale-90 z-[60] border-4 border-white shadow-pink-200 transition-all">
          <Plus size={30} strokeWidth={3} />
        </button>
      )}

      <Modal isOpen={!!modal.type} onClose={() => setModal({ type: null, data: null })} title={modal.data?.id ? "修改購物內容" : "新增購物清單"}>
        <div className="w-full flex flex-col">
          <FormField label="商品名稱" value={modal.data?.name} onChange={v => setModal({...modal, data: {...modal.data, name: v}})} placeholder="輸入名稱 (如：各類藥妝)" />
          <FormField label="Map 連結 (選填)" value={modal.data?.mapUrl} onChange={v => setModal({...modal, data: {...modal.data, mapUrl: v}})} placeholder="貼上 Google Map 網址" />
          <FormField label="備註小細節" type="textarea" value={modal.data?.note} onChange={v => setModal({...modal, data: {...modal.data, note: v}})} placeholder="如：幫誰帶的、大約價格" />
          
          <div className="mb-4">
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1 mb-2 block">相片紀錄 (最多 5 張)</label>
            <div className="flex flex-wrap gap-2">
              {tempPhotos.map((url, idx) => (
                <div key={idx} className="relative w-14 h-14 rounded-xl overflow-hidden border border-slate-100 shadow-sm"><img src={url} className="w-full h-full object-cover" alt="temp" /><button onClick={() => setTempPhotos(tempPhotos.filter((_, i) => i !== idx))} className="absolute top-0 right-0 p-1 bg-red-500 text-white rounded-bl-lg shadow-sm"><X size={8}/></button></div>
              ))}
              {tempPhotos.length < 5 && (
                <button onClick={() => document.getElementById('shop-photo-up').click()} className="w-14 h-14 bg-slate-50 border-2 border-dashed border-slate-200 rounded-xl flex items-center justify-center text-slate-300 transition-all active:scale-95"><Camera size={18}/></button>
              )}
            </div>
            <input type="file" id="shop-photo-up" className="hidden" multiple accept="image/*" onChange={(e) => {
              const files = Array.from(e.target.files);
              files.forEach(file => {
                const r = new FileReader();
                r.onloadend = () => setTempPhotos(p => [...p, r.result]);
                r.readAsDataURL(file);
              });
            }} />
          </div>

          <button onClick={() => {
              if(!modal.data.name) return;
              const finalData = { 
                ...modal.data, photos: tempPhotos, isBought: modal.data.isBought || false, 
                memberId: currentMember.id, city: cityTab, createdBy: modal.data.createdBy || currentMember.name
              };
              if(modal.data.id) setShoppingList(p => p.map(s => s.id === modal.data.id ? finalData : s));
              else setShoppingList(p => [...p, { ...finalData, id: Date.now() }]);
              setModal({type:null}); setTempPhotos([]);
            }} className="w-full bg-pink-500 text-white font-bold py-4 rounded-3xl shadow-xl active:scale-95 shadow-pink-200 transition-all mt-1">
            確認儲存清單
          </button>
        </div>
      </Modal>

      <BoughtModal isOpen={!!boughtModal} onClose={() => setBoughtModal(null)} onConfirm={handleConfirmBought} />
    </div>
  );
};

const BoughtModal = ({ isOpen, onClose, onConfirm }) => {
  const [price, setPrice] = useState("");
  const [currency, setCurrency] = useState("JPY");
  const [isCalcOpen, setIsCalcOpen] = useState(false);
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-[250] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-pink-900/60 backdrop-blur-sm" onClick={onClose}></div>
      <div className="relative bg-white rounded-[2.5rem] w-full max-w-sm overflow-hidden shadow-2xl animate-in zoom-in duration-300 flex flex-col max-h-[90vh]">
        <div className="p-6 border-b border-pink-50 flex justify-between items-center shrink-0">
          <h3 className="text-lg font-bold text-pink-600 tracking-tight">紀錄購買價格</h3>
          <button onClick={onClose} className="p-1.5 bg-pink-50 rounded-full text-pink-400 active:scale-90 transition-all"><X size={16}/></button>
        </div>
        <div className="flex-1 overflow-y-auto p-6 space-y-4 no-scrollbar">
          <div className="bg-pink-50/50 p-4 rounded-3xl border-2 border-white shadow-inner flex justify-between items-end">
            <div className="flex-1">
              <p className="text-[10px] font-bold text-pink-300 mb-1 uppercase tracking-widest">金額輸入</p>
              <input type="text" value={price} onChange={e => setPrice(e.target.value)} className="bg-transparent text-3xl font-black text-slate-700 outline-none w-full" placeholder="0" />
            </div>
            <div className="flex flex-col gap-2 items-end">
              <button onClick={() => setIsCalcOpen(!isCalcOpen)} className={`p-2 rounded-xl shadow-sm ${isCalcOpen ? 'bg-pink-600 text-white' : 'bg-white text-pink-400 border border-pink-100'}`}><Calculator size={20}/></button>
              <select value={currency} onChange={e => setCurrency(e.target.value)} className="bg-pink-500 text-white text-xs font-bold px-3 py-1.5 rounded-xl border-none outline-none shadow-md">
                {["JPY", "KRW", "TWD"].map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
          </div>
          {isCalcOpen && (
            <div className="grid grid-cols-3 gap-2 animate-in slide-in-from-top duration-300">
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, '.', 0].map(n => (
                <button key={n} onClick={() => setPrice(p => p + n.toString())} className="h-12 bg-slate-50 border border-white rounded-2xl font-bold text-slate-600 shadow-sm active:scale-90 active:bg-pink-100 transition-all">{n}</button>
              ))}
              <button onClick={() => setPrice(p => p.slice(0, -1))} className="h-12 bg-pink-100 border border-white rounded-2xl font-bold text-pink-500 flex items-center justify-center active:scale-90 shadow-sm"><Delete size={20}/></button>
            </div>
          )}
          <div className="grid grid-cols-2 gap-3 pt-2">
            <button onClick={() => onConfirm(price || "0", currency, "共用錢包")} className="py-4 bg-pink-500 text-white rounded-2xl font-bold text-xs shadow-lg active:scale-95 shadow-pink-200">計入共用錢包</button>
            <button onClick={() => onConfirm(price || "0", currency, "個人記帳")} className="py-4 bg-slate-800 text-white rounded-2xl font-bold text-xs shadow-lg active:scale-95">計入個人記帳</button>
          </div>
          <button onClick={() => onConfirm(price || "0", currency, "略過不記帳")} className="w-full py-4 bg-slate-50 text-slate-400 rounded-2xl font-bold text-[10px] uppercase tracking-widest active:bg-slate-100 transition-all border border-slate-100 mt-2">略過不記帳 (僅標記已買)</button>
        </div>
      </div>
    </div>
  );
};

// ----------------------------------------------------------------------
// 記帳 (WalletTab) 
// ----------------------------------------------------------------------

const WalletTab = ({ onDownload }) => {
  const { currentMember, sharedWallet, setSharedWallet, personalWallet, setPersonalWallet, walletDates, setWalletDates, shoppingList, setShoppingList } = useMember();
  const [subTab, setSubTab] = useState("共用錢包"); 
  const [selectedDate, setSelectedDate] = useState(() => getSmartDate(walletDates));
  const [modal, setModal] = useState({ type: null, data: null });
  const [isCalcOpen, setIsCalcOpen] = useState(false);

  const activeWallet = subTab === "共用錢包" ? sharedWallet : personalWallet;
  const setActiveWallet = subTab === "共用錢包" ? setSharedWallet : setPersonalWallet;

  const walletTotals = useMemo(() => {
    const totals = { JPY: 0, KRW: 0, TWD: 0 };
    activeWallet.forEach(item => {
      const amt = Number(item.amount) || 0;
      if (item.type === "存入") totals[item.currency] += amt; else totals[item.currency] -= amt;
    });
    return totals;
  }, [activeWallet]);

  const dailySum = useMemo(() => {
    const sum = { JPY: 0, KRW: 0, TWD: 0 };
    activeWallet.filter(i => i.date === selectedDate).forEach(item => {
      const amt = Number(item.amount) || 0;
      if (item.type === "存入") sum[item.currency] += amt; else sum[item.currency] -= amt;
    });
    return sum;
  }, [activeWallet, selectedDate]);

  const filteredWalletItems = useMemo(() => {
    const list = activeWallet.filter(i => i.date === selectedDate);
    const order = { 'JPY': 1, 'KRW': 2, 'TWD': 3 };
    return [...list].sort((a, b) => order[a.currency] - order[b.currency]);
  }, [activeWallet, selectedDate]);

  useEffect(() => {
    onDownload(() => () => {
      let text = `${subTab} - ${selectedDate}\n\n`;
      filteredWalletItems.forEach(i => {
        text += `[${i.type}] ${i.name} : ${i.currency} ${i.amount}\n`;
        if(i.note) text += `備註: ${i.note}\n`;
        text += `---------------------------\n`;
      });
      downloadTextFile(text, `Wallet_${subTab}_${selectedDate.replace('/','-')}`);
    });
  }, [filteredWalletItems, subTab, selectedDate, onDownload]);

  const handleDeleteWalletItem = (item) => {
     if (item.shoppingItemId) {
        setShoppingList(p => p.map(s => s.id === item.shoppingItemId ? {
           ...s, isBought: false, boughtAt: null, completedBy: null, price: null, currency: null, recordedIn: null, walletRecordId: null
        } : s));
     }
     setActiveWallet(p => p.filter(w => w.id !== item.id));
  };

  const balanceConfig = {
    JPY: { bg: 'bg-rose-50', border: 'border-rose-100', textTitle: 'text-rose-400', textVal: 'text-rose-600', cardBorder: 'border-rose-300' },
    KRW: { bg: 'bg-indigo-50', border: 'border-indigo-100', textTitle: 'text-indigo-400', textVal: 'text-indigo-600', cardBorder: 'border-indigo-300' },
    TWD: { bg: 'bg-emerald-50', border: 'border-emerald-100', textTitle: 'text-emerald-400', textVal: 'text-emerald-600', cardBorder: 'border-emerald-300' }
  };

  return (
    <div className="relative animate-in fade-in pb-10">
       <div className="px-4 pt-4 mb-4">
         <div className="flex bg-slate-100 p-1.5 rounded-[2rem] shadow-inner border border-white mb-5 mx-1">
            {["共用錢包", "個人記帳"].map(t => (
              <button key={t} onClick={() => setSubTab(t)} className={`flex-1 py-2.5 text-[11px] font-bold rounded-2xl transition-all ${subTab === t ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-400'}`}>{t}</button>
            ))}
         </div>

         <div className="grid grid-cols-3 gap-2 px-1">
            {['JPY', 'KRW', 'TWD'].map(cur => {
              const conf = balanceConfig[cur];
              return (
                <div key={cur} className={`${conf.bg} border-2 ${conf.border} p-4 rounded-[2rem] text-center shadow-lg`}>
                  <p className={`text-[9px] font-black ${conf.textTitle} mb-1 uppercase`}>{cur} 結餘</p>
                  <p className={`text-sm font-black ${conf.textVal}`}>{walletTotals[cur] >= 0 ? '+' : ''}{walletTotals[cur].toLocaleString()}</p>
                </div>
              );
            })}
         </div>
       </div>

       <div className="sticky top-0 z-30 px-4 pt-3 pb-3 bg-white/95 backdrop-blur-md border-y border-slate-100 shadow-sm mb-5 flex flex-col gap-3">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
             {walletDates.map(d => (
                <button key={d} onClick={() => setSelectedDate(d)} className={`flex-shrink-0 px-5 py-2.5 rounded-2xl text-[11px] font-bold transition-all border flex items-center gap-1.5 ${selectedDate === d ? 'bg-slate-800 text-white border-slate-800 shadow-md scale-105' : 'bg-white text-slate-400 border-slate-100'}`}>
                   {d} {walletDates.length>1 && <X size={10} onClick={(e)=>{e.stopPropagation(); setWalletDates(p=>p.filter(it=>it!==d));}} className="hover:text-red-400" />}
                </button>
             ))}
             <button onClick={() => { const nd = prompt("輸入日期(MM/DD):"); if(nd && !walletDates.includes(nd)) setWalletDates([...walletDates, nd].sort()); }} className="flex-shrink-0 w-9 h-9 bg-slate-50 text-slate-400 rounded-xl flex items-center justify-center border-dashed border-2 border-slate-200 active:scale-95"><Plus size={16}/></button>
          </div>
          <div className="flex justify-end gap-3 text-[10px] font-black uppercase tracking-widest bg-white py-1.5 px-4 rounded-full border border-slate-100 shadow-sm w-fit ml-auto">
             {Object.entries(dailySum).map(([cur, val]) => (
                <span key={cur} className={val >= 0 ? 'text-red-500' : 'text-blue-500'}>{cur} {val > 0 ? '+' : ''}{val.toLocaleString()}</span>
             ))}
          </div>
       </div>

       <div className="space-y-4 px-4">
          {filteredWalletItems.map(item => {
            const conf = balanceConfig[item.currency] || balanceConfig.TWD;
            return (
              <div key={item.id} className={`relative bg-white border-2 p-6 rounded-[2.5rem] shadow-xl animate-in slide-in-from-bottom-2 group ${conf.cardBorder}`}>
                 <div className="absolute top-5 right-6 flex gap-1.5 opacity-40 group-hover:opacity-100 z-10">
                    <button onClick={() => setModal({ type: 'edit', data: item })} className="p-1.5 text-slate-400 bg-slate-100 rounded-lg"><Edit2 size={12}/></button>
                    <button onClick={() => handleDeleteWalletItem(item)} className="p-1.5 text-red-400 bg-red-50 rounded-lg"><Trash2 size={12}/></button>
                 </div>
                 <div className="flex justify-between items-start gap-4">
                    <div className="flex-1 pr-12">
                       <div className="flex items-center gap-3 mb-4">
                          <h4 className="text-base font-bold text-slate-800">{item.name}</h4>
                          <span className={`text-[9px] font-black px-2 py-0.5 rounded-md shadow-sm border border-white ${item.type === '存入' ? 'bg-red-50 text-red-500' : 'bg-blue-50 text-blue-500'}`}>{item.type}</span>
                       </div>
                       <p className={`text-3xl font-black tracking-tighter mb-4 ${item.type === '存入' ? 'text-red-500' : 'text-blue-500'}`}>
                          {item.type === '存入' ? '+' : '-'} {item.currency} {Number(item.amount).toLocaleString()}
                       </p>
                       {item.note && <p className="text-xs text-slate-500 italic bg-slate-50 p-3 rounded-2xl mb-3">{item.note}</p>}
                       <p className="text-[9px] text-slate-400 font-bold uppercase tracking-widest flex items-center gap-1"><History size={10}/>由 {item.lastEdited} 紀錄</p>
                    </div>
                    {item.type === '支出' ? <TrendingDown size={28} className="text-blue-200 mt-2 shrink-0"/> : <TrendingUp size={28} className="text-red-200 mt-2 shrink-0"/>}
                 </div>
              </div>
            );
          })}
          {filteredWalletItems.length === 0 && <div className="py-20 text-center text-slate-300 text-xs font-bold uppercase tracking-widest italic opacity-80">此日尚無帳目</div>}
       </div>

       <button onClick={() => setModal({ type: 'add', data: { type: '支出', currency: 'JPY', date: selectedDate } })} className="fixed bottom-24 right-8 w-14 h-14 bg-slate-800 text-white rounded-3xl shadow-xl flex items-center justify-center active:scale-90 z-[60] border-4 border-white"><Plus size={32} strokeWidth={3}/></button>

       <Modal isOpen={!!modal.type} onClose={() => setModal({ type: null, data: null })} title={modal.data?.id ? "編輯帳目" : "新增帳目"}>
          <div className="w-full flex flex-col gap-1">
             <FormField label="項目名稱" value={modal.data?.name} onChange={v => setModal({...modal, data: {...modal.data, name: v}})} placeholder="如：晚餐公費" />
             
             <div className="flex bg-slate-100 p-1.5 rounded-2xl mb-5 shrink-0 border border-white">
                {["存入", "支出"].map(t => (<button key={t} onClick={() => setModal({...modal, data: {...modal.data, type: t}})} className={`flex-1 py-2 text-[11px] font-bold rounded-xl transition-all ${modal.data?.type === t ? (t === '存入' ? 'bg-red-500 text-white shadow-md' : 'bg-blue-500 text-white shadow-md') : 'text-slate-400'}`}>{t}</button>))}
             </div>

             <div className="grid grid-cols-2 gap-3 w-full mb-3">
                <div className="bg-blue-50 p-4 rounded-2xl text-center border-2 border-white shadow-inner flex flex-col justify-center">
                   <p className="text-[10px] font-bold text-blue-300 mb-1.5 uppercase tracking-widest">選取日期</p>
                   <input type="date" value={modal.data?.date?.includes('/') ? `2026-${modal.data.date.replace('/','-')}` : modal.data?.date || ''} onChange={e => setModal({...modal, data: {...modal.data, date: e.target.value}})} className="bg-white border border-blue-100 rounded-xl h-10 w-full text-center font-bold text-slate-600 shadow-sm" />
                </div>
                <FormField label="使用幣別" type="select" options={['JPY', 'KRW', 'TWD']} value={modal.data?.currency} onChange={v => setModal({...modal, data: {...modal.data, currency: v}})} />
             </div>

             <div className="bg-slate-50 p-4 rounded-3xl border-2 border-white shadow-inner flex justify-between items-end mb-3 w-full shrink-0">
                <div className="flex-1">
                   <p className="text-[10px] font-bold text-slate-400 mb-1 uppercase tracking-widest">金額輸入</p>
                   <input type="text" value={modal.data?.amount || ""} onChange={e => setModal({...modal, data: {...modal.data, amount: e.target.value}})} className="bg-transparent text-3xl font-black text-slate-700 outline-none w-full" placeholder="0" />
                </div>
                <button onClick={() => setIsCalcOpen(!isCalcOpen)} className={`p-2.5 rounded-xl shadow-sm ${isCalcOpen ? 'bg-slate-800 text-white' : 'bg-white text-slate-400 border border-slate-200'}`}><Calculator size={22}/></button>
             </div>

             {isCalcOpen && (
                <div className="grid grid-cols-3 gap-2 mb-3 animate-in slide-in-from-top duration-300 w-full shrink-0">
                   {[1, 2, 3, 4, 5, 6, 7, 8, 9, '.', 0].map(n => (<button key={n} onClick={() => setModal({...modal, data: {...modal.data, amount: (modal.data?.amount || "") + n.toString()}})} className="h-10 bg-slate-50 border border-white rounded-2xl font-bold text-slate-600 shadow-sm active:bg-slate-200">{n}</button>))}
                   <button onClick={() => setModal({...modal, data: {...modal.data, amount: (modal.data?.amount || "").slice(0, -1)}})} className="h-10 bg-slate-200 border border-white rounded-2xl font-bold text-slate-600 flex items-center justify-center active:scale-90 shadow-sm"><Delete size={20}/></button>
                </div>
             )}

             <FormField label="補充備註 (選填)" type="textarea" value={modal.data?.note} onChange={v => setModal({...modal, data: {...modal.data, note: v}})} placeholder="輸入心得或詳情" />
             
             <button onClick={() => {
                if(!modal.data.amount || !modal.data.date) return;
                const formattedDate = modal.data.date.includes('-') ? modal.data.date.split('-').slice(1).join('/') : modal.data.date;
                if (!walletDates.includes(formattedDate)) setWalletDates(prev => [...prev, formattedDate].sort());
                
                const final = { ...modal.data, date: formattedDate, lastEdited: currentMember.name };
                if(modal.data.id) setActiveWallet(p => p.map(w => w.id === modal.data.id ? final : w));
                else setActiveWallet(p => [...p, { ...final, id: Date.now() }]);
                setModal({type:null});
                setIsCalcOpen(false);
             }} className="w-full bg-slate-800 text-white font-black py-4 rounded-[1.5rem] shadow-xl mt-1 active:scale-95 shrink-0">確認儲存更新</button>
          </div>
       </Modal>
    </div>
  );
}; // ----------------------------------------------------------------------
// 共用元件: ListTab (整合共用待辦/個人待辦)
// ----------------------------------------------------------------------

const ListTab = ({ onDownload }) => {
  const { allMembers, currentMember, sharedTodos, setSharedTodos } = useMember();
  const [subTab, setSubTab] = useState("共用清單"); 
  const [viewMemberId, setViewMemberId] = useState(currentMember.id);
  const [modal, setModal] = useState({ type: null, data: null });

  useEffect(() => { if (subTab === "個人清單") setViewMemberId(currentMember.id); }, [subTab, currentMember.id]);

  const sortedTodos = useMemo(() => {
    const targetList = sharedTodos.filter(t => subTab === "共用清單" ? t.type === "共用" : (t.type === "個人" && t.ownerId === viewMemberId));
    return [...targetList.filter(t => !t.status), ...targetList.filter(t => t.status)];
  }, [sharedTodos, subTab, viewMemberId]);

  const isOwner = subTab === "共用清單" || viewMemberId === currentMember.id;

  useEffect(() => {
    onDownload(() => () => {
      let text = `${subTab} \n\n`;
      sortedTodos.forEach(i => {
        text += `[${i.status?'V':' '}] ${i.content}\n`;
        if(i.note) text += `備註: ${i.note}\n`;
        text += `---------------------------\n`;
      });
      downloadTextFile(text, `List_${subTab}`);
    });
  }, [sortedTodos, subTab, onDownload]);

  const handleToggle = (todo) => {
    if(!isOwner) return;
    const now = new Date();
    const ts = `${(now.getMonth()+1).toString().padStart(2,'0')}/${now.getDate().toString().padStart(2,'0')} ${now.toLocaleTimeString([],{hour:'2-digit',minute:'2-digit',hour12:false})}`;
    setSharedTodos(p => p.map(it => it.id === todo.id ? { ...it, status: !it.status, completedBy: !it.status ? currentMember.name : null, completedAt: !it.status ? ts : null } : it));
  };

  return (
    <div className="relative animate-in fade-in pb-10">
       <div className="sticky top-0 z-30 px-4 pt-3 pb-3 bg-white/95 backdrop-blur-md border-b border-slate-100 shadow-sm flex flex-col gap-3">
          <div className="flex bg-slate-100 p-1.5 rounded-[2rem] shadow-inner border border-white mx-1">
             {["共用清單", "個人清單"].map(t => (
               <button key={t} onClick={() => setSubTab(t)} className={`flex-1 py-2 text-[11px] font-bold rounded-2xl transition-all ${subTab === t ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-400'}`}>{t}</button>
             ))}
          </div>

          {subTab === "個人清單" && (
            <div className="flex items-center gap-3 overflow-x-auto no-scrollbar px-1">
               {allMembers.map(m => (
                 <button key={m.id} onClick={() => setViewMemberId(m.id)} className={`flex-shrink-0 flex flex-col items-center gap-1.5 transition-all ${viewMemberId === m.id ? 'scale-110' : 'opacity-30 grayscale'}`}>
                   <Avatar member={m} className="w-10 h-10" />
                   <span className="text-[8px] font-bold text-slate-500 uppercase tracking-widest">{m.name}</span>
                 </button>
               ))}
            </div>
          )}
       </div>

       <div className="space-y-4 mt-5 px-4">
          {sortedTodos.map(todo => (
            <div key={todo.id} className={`relative bg-white border border-slate-100 p-6 rounded-[2.5rem] shadow-xl group animate-in slide-in-from-bottom-2 ${todo.status ? 'opacity-50 bg-slate-50' : ''}`}>
               {isOwner && (
                 <div className="absolute top-5 right-6 flex gap-1.5 opacity-40 group-hover:opacity-100 z-10">
                    <button onClick={() => setModal({ type: 'todo', data: todo })} className="p-1.5 text-slate-400 bg-slate-100 rounded-lg"><Edit2 size={12}/></button>
                    <button onClick={() => setSharedTodos(p => p.filter(t => t.id !== todo.id))} className="p-1.5 text-red-400 bg-red-50 rounded-lg"><Trash2 size={12}/></button>
                 </div>
               )}
               <div className="flex items-start gap-4">
                  <button onClick={() => handleToggle(todo)} className={`w-7 h-7 rounded-xl flex items-center justify-center border-2 transition-all mt-1 shrink-0 ${todo.status ? 'bg-emerald-500 border-emerald-500 text-white' : 'border-slate-200 bg-slate-50'}`}>
                    {todo.status && <Check size={16} strokeWidth={4}/>}
                  </button>
                  <div className="flex-1 pr-12">
                     <h4 className={`text-base font-bold text-slate-800 leading-tight ${todo.status ? 'line-through text-slate-400' : ''}`}>{todo.content}</h4>
                     {todo.note && <p className="text-xs text-slate-500 italic bg-slate-50 p-3 rounded-2xl mt-3 whitespace-pre-wrap">{todo.note}</p>}
                     <div className="mt-3 flex flex-wrap gap-2">
                        <span className="text-[9px] font-bold text-slate-400 uppercase bg-slate-50 px-2 py-0.5 rounded-md border border-slate-100"><History size={10} className="inline mr-1"/>編輯：{todo.lastEdited}</span>
                        {todo.status && <span className="text-[9px] font-black text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-100"><CheckCircle2 size={10} className="inline mr-1"/>{todo.completedBy} 完成於 {todo.completedAt}</span>}
                     </div>
                  </div>
               </div>
            </div>
          ))}
          {sortedTodos.length === 0 && <div className="py-20 text-center text-slate-300 text-xs font-bold uppercase tracking-widest italic opacity-80">尚無項目</div>}
       </div>

       {isOwner && <button onClick={() => setModal({ type: 'todo', data: {} })} className="fixed bottom-24 right-8 w-14 h-14 bg-emerald-500 text-white rounded-3xl shadow-xl flex items-center justify-center active:scale-90 z-[60] border-4 border-white"><Plus size={30} strokeWidth={3}/></button>}

       <Modal isOpen={!!modal.type} onClose={() => setModal({ type: null, data: null })} title={modal.data?.id ? "編輯清單" : "新增項目"}>
          <FormField label="內容" value={modal.data?.content} onChange={v => setModal({...modal, data: {...modal.data, content: v}})} />
          <FormField label="備註 (選填)" type="textarea" value={modal.data?.note} onChange={v => setModal({...modal, data: {...modal.data, note: v}})} />
          <button onClick={() => {
            if(!modal.data.content) return;
            const final = { ...modal.data, type: subTab === "共用清單" ? "共用" : "個人", ownerId: currentMember.id, lastEdited: currentMember.name, status: modal.data.status || false };
            if(modal.data.id) setSharedTodos(p => p.map(it => it.id === modal.data.id ? final : it));
            else setSharedTodos(p => [...p, { ...final, id: Date.now() }]);
            setModal({type:null});
          }} className="w-full bg-emerald-600 text-white font-black py-4 rounded-[1.5rem] shadow-xl mt-2 active:scale-95">確認儲存</button>
       </Modal>
    </div>
  );
};

// ----------------------------------------------------------------------
// 共用元件: NotesTab (整合共用記事/個人記事)
// ----------------------------------------------------------------------

const NotesTab = ({ onDownload }) => {
  const { currentMember, sharedNotes, setSharedNotes, personalNotes, setPersonalNotes } = useMember();
  const [subTab, setSubTab] = useState("共用記事"); 
  const [modal, setModal] = useState({ type: null, data: null });
  const [tempPhoto, setTempPhoto] = useState(null);

  const activeNotes = subTab === "共用記事" ? sharedNotes : personalNotes;
  const setActiveNotes = subTab === "共用記事" ? setSharedNotes : setPersonalNotes;

  useEffect(() => {
    onDownload(() => () => {
      let text = `${subTab}\n\n`;
      activeNotes.forEach(i => {
        text += `[${i.date}] ${i.content}\n`;
        text += `---------------------------\n`;
      });
      downloadTextFile(text, `Notes_${subTab}`);
    });
  }, [activeNotes, subTab, onDownload]);

  return (
    <div className="relative animate-in fade-in pb-10 px-4 pt-4">
       <div className="flex bg-slate-100 p-1.5 rounded-[2rem] shadow-inner border border-white mb-6 mx-1">
          {["共用記事", "個人記事"].map(t => (
            <button key={t} onClick={() => setSubTab(t)} className={`flex-1 py-2.5 text-[11px] font-bold rounded-2xl transition-all ${subTab === t ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-400'}`}>{t}</button>
          ))}
       </div>

       <div className="space-y-4">
          {activeNotes.map(note => (
            <div key={note.id} className="relative bg-white border border-slate-50 p-6 rounded-[2.5rem] shadow-xl animate-in slide-in-from-bottom-2 group">
               <div className="absolute top-4 right-6 flex gap-1.5 opacity-40 group-hover:opacity-100 z-10">
                  <button onClick={() => { setModal({ type: 'text', data: note }); setTempPhoto(note.photo || null); }} className="p-1.5 text-slate-400 bg-slate-100 rounded-lg"><Edit2 size={12}/></button>
                  <button onClick={() => setActiveNotes(p => p.filter(n => n.id !== note.id))} className="p-1.5 text-red-400 bg-red-50 rounded-lg"><Trash2 size={12}/></button>
               </div>
               
               {note.photo && <img src={note.photo} alt="note" className="w-full h-48 object-cover rounded-[1.5rem] mb-4 shadow-sm" />}
               {note.content && <p className="text-slate-700 whitespace-pre-wrap leading-relaxed text-sm">{note.content}</p>}
               
               <div className="mt-4 pt-3 border-t border-slate-100 flex justify-between items-center text-[9px] font-bold text-slate-300 uppercase tracking-widest">
                  <span>{note.date}</span>
                  <span>由 {note.lastEdited} 編輯</span>
               </div>
            </div>
          ))}
          {activeNotes.length === 0 && <div className="py-20 text-center text-slate-300 text-xs font-bold uppercase tracking-widest italic opacity-80">尚無記事</div>}
       </div>

       <div className="fixed bottom-24 right-8 flex flex-col gap-3 z-[60]">
          <button onClick={() => { setModal({ type: 'text', data: {} }); setTempPhoto(null); }} className="w-14 h-14 bg-slate-800 text-white rounded-3xl shadow-xl flex items-center justify-center active:scale-90 border-4 border-white"><FileText size={24}/></button>
          <button onClick={() => document.getElementById('note-photo-up').click()} className="w-14 h-14 bg-blue-500 text-white rounded-3xl shadow-xl flex items-center justify-center active:scale-90 border-4 border-white"><Camera size={24}/></button>
       </div>
       
       <input type="file" id="note-photo-up" className="hidden" accept="image/*" onChange={(e) => {
          const file = e.target.files[0];
          if(file){
            const r = new FileReader();
            r.onloadend = () => { setTempPhoto(r.result); setModal({ type: 'text', data: {} }); };
            r.readAsDataURL(file);
          }
       }} />

       <Modal isOpen={!!modal.type} onClose={() => setModal({ type: null, data: null })} title="編輯記事">
          {tempPhoto && (
             <div className="relative w-full h-40 rounded-2xl overflow-hidden mb-4 shrink-0 shadow-sm border border-slate-100">
                <img src={tempPhoto} className="w-full h-full object-cover" alt="tmp" />
                <button onClick={() => setTempPhoto(null)} className="absolute top-2 right-2 p-1.5 bg-red-500 text-white rounded-xl shadow-md"><X size={14}/></button>
             </div>
          )}
          <textarea value={modal.data?.content || ''} onChange={e => setModal({...modal, data: {...modal.data, content: e.target.value}})} placeholder="輸入你想記錄的心情或備忘錄..." className="w-full bg-slate-50 border-none rounded-2xl p-5 font-bold text-slate-700 focus:ring-2 focus:ring-blue-100 outline-none resize-none min-h-[150px] shrink-0" />
          <button onClick={() => {
             if(!modal.data.content && !tempPhoto) return;
             const now = new Date();
             const ts = `${(now.getMonth()+1).toString().padStart(2,'0')}/${now.getDate().toString().padStart(2,'0')} ${now.toLocaleTimeString([],{hour:'2-digit',minute:'2-digit',hour12:false})}`;
             const final = { ...modal.data, content: modal.data.content || '', photo: tempPhoto, date: modal.data.date || ts, lastEdited: currentMember.name };
             if(modal.data.id) setActiveNotes(p => p.map(n => n.id === modal.data.id ? final : n));
             else setActiveNotes(p => [{ ...final, id: Date.now() }, ...p]);
             setModal({type:null});
          }} className="w-full bg-slate-800 text-white font-black py-4 rounded-[1.5rem] shadow-xl mt-4 active:scale-95 shrink-0">確認儲存</button>
       </Modal>
    </div>
  );
};

// ----------------------------------------------------------------------
// 8. 系統初始化與核心框架
// ----------------------------------------------------------------------

const InitScreen = () => {
  const { createInitialAdmin, initName, setInitName } = useMember();
  return (
    <div className="h-screen max-w-md mx-auto relative flex flex-col justify-center px-8 bg-slate-50">
      <div className="text-center mb-10">
        <h1 className="text-3xl font-black text-slate-800 tracking-tighter mb-2">旅遊小助理</h1>
        <p className="text-xs font-bold text-slate-400 tracking-widest uppercase">系統初始化設定</p>
      </div>
      <div className="bg-white p-8 rounded-[2.5rem] shadow-xl border border-slate-100">
        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2 block text-center">請輸入第一位管理者名稱</label>
        <input type="text" value={initName} onChange={e => setInitName(e.target.value)} placeholder="您的名稱" className="w-full bg-slate-50 border-none rounded-2xl p-4 text-center font-bold text-slate-700 outline-none focus:ring-2 focus:ring-blue-200 mb-6" />
        <button onClick={createInitialAdmin} disabled={!initName.trim()} className="w-full bg-blue-600 text-white font-black py-4 rounded-[1.5rem] shadow-xl active:scale-95 disabled:bg-slate-200 transition-all">建立管理者</button>
      </div>
    </div>
  );
};

const AuthScreen = () => {
  const { login, allMembers } = useMember();
  return (
    <div className="h-screen max-w-md mx-auto relative flex flex-col justify-center px-8 bg-slate-50">
      <div className="text-center mb-10">
        <h1 className="text-3xl font-black text-slate-800 tracking-tighter mb-2">旅遊小助理</h1>
        <p className="text-xs font-bold text-slate-400 tracking-widest uppercase">選擇您的身分進入</p>
      </div>
      <div className="space-y-3">
        {allMembers.map(m => (
          <button key={m.id} onClick={() => login(m)} className="w-full bg-white border border-slate-50 p-4 rounded-[2.5rem] shadow-xl flex items-center gap-5 active:scale-95 transition-all text-left group">
            <Avatar member={m} className="w-14 h-14" />
            <div className="flex-1">
              <h3 className="text-lg font-black text-slate-800">{m.name}</h3>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{m.role}</p>
            </div>
            <ChevronRight size={20} className="text-slate-300 group-hover:text-blue-500" />
          </button>
        ))}
      </div>
    </div>
  );
};

const MainLayout = () => {
  const { currentMember, logout, allMembers, setAllMembers, updateMember } = useMember();
  const [activeTab, setActiveTab] = useState('home');
  const [showSettings, setShowSettings] = useState(false);
  const [showProfileEdit, setShowProfileEdit] = useState(false);
  
  // 使用 useRef 來取代 useState，切斷無窮迴圈的渲染觸發
  const downloadTriggerRef = useRef(null);
  const setDownloadTrigger = React.useCallback((fn) => {
    if (typeof fn === 'function') {
      const inner = fn();
      downloadTriggerRef.current = typeof inner === 'function' ? inner : fn;
    } else {
      downloadTriggerRef.current = fn;
    }
  }, []);
  
  const [editName, setEditName] = useState(currentMember?.name || "");
  const [editPhoto, setEditPhoto] = useState(currentMember?.photo || null);
  const [newMemberName, setNewMemberName] = useState("");
  
  const tabs = [
    { id: 'trip', label: '行程', icon: Map, color: 'text-blue-500', bgColor: 'bg-blue-600', pageBg: 'bg-slate-50' },
    { id: 'food', label: '美食', icon: Utensils, color: 'text-orange-500', bgColor: 'bg-orange-500', pageBg: 'bg-slate-50' },
    { id: 'shopping', label: '購物', icon: ShoppingBag, color: 'text-pink-500', bgColor: 'bg-pink-500', pageBg: 'bg-slate-50' },
    { id: 'home', label: '首頁', icon: Home, color: 'text-slate-900', bgColor: 'bg-slate-800', pageBg: 'bg-slate-50' },
    { id: 'list', label: '清單', icon: CheckCircle2, color: 'text-emerald-500', bgColor: 'bg-emerald-500', pageBg: 'bg-slate-50' },
    { id: 'wallet', label: '記帳', icon: Wallet, color: 'text-slate-500', bgColor: 'bg-slate-600', pageBg: 'bg-slate-50' },
    { id: 'notes', label: '記事', icon: FileText, color: 'text-indigo-500', bgColor: 'bg-indigo-500', pageBg: 'bg-slate-50' },
  ];

  const currentTab = tabs.find(t => t.id === activeTab);

  const handleAddMember = () => {
     if(!newMemberName.trim()) return;
     const color = ['#3b82f6', '#0ea5e9', '#6366f1', '#db2777', '#10b981', '#f59e0b'][Math.floor(Math.random() * 6)];
     setAllMembers(p => [...p, { id: Date.now().toString(), name: newMemberName.trim(), role: '成員', avatarColor: color, photo: null }]);
     setNewMemberName("");
  };

  const handleProfileSave = () => {
    updateMember({ name: editName, photo: editPhoto });
    setShowProfileEdit(false);
  };

  return (
    <div className={`h-screen max-w-md mx-auto relative flex flex-col font-sans shadow-2xl border-x border-slate-200 overflow-hidden bg-slate-50`}>
      
      {/* Header - 完全無縫貼合邊緣 */}
      <header className="px-5 pt-6 pb-4 flex items-center justify-between bg-white/95 backdrop-blur-md shrink-0 z-40 border-b border-slate-100">
        <button onClick={() => setShowProfileEdit(true)} className="active:scale-90 transition-transform">
           <Avatar member={currentMember} className="w-10 h-10" />
        </button>
        
        <div className="flex-1 text-center flex items-center justify-center gap-2">
           <h1 className="text-base font-black text-slate-800 tracking-tight">{currentTab.label}</h1>
           {activeTab !== 'home' && (
             <button onClick={() => downloadTriggerRef.current && downloadTriggerRef.current()} className="text-slate-400 hover:text-blue-500 active:scale-90"><Download size={16}/></button>
           )}
        </div>
        
        <div className="flex items-center gap-3">
           <button onClick={() => setShowSettings(true)} className="p-1.5 text-slate-400 hover:text-slate-700 active:scale-90"><Settings size={20}/></button>
           <button onClick={logout} className="p-1.5 text-slate-400 hover:text-red-500 active:scale-90"><LogOut size={20}/></button>
        </div>
      </header>

      {/* Main Content: 移除了外層的 padding，讓內部的 Sticky Header 可以完美無縫貼合頂部 */}
      <div className="flex-1 overflow-y-auto relative no-scrollbar">
        {activeTab === 'home' && <HomePage onNavigate={setActiveTab} />}
        {activeTab === 'trip' && <TripPage onDownload={setDownloadTrigger} />}
        {activeTab === 'food' && <FoodPage onDownload={setDownloadTrigger} />}
        {activeTab === 'shopping' && <ShoppingPage onDownload={setDownloadTrigger} />}
        {activeTab === 'list' && <ListTab onDownload={setDownloadTrigger} />}
        {activeTab === 'wallet' && <WalletTab onDownload={setDownloadTrigger} />}
        {activeTab === 'notes' && <NotesTab onDownload={setDownloadTrigger} />}
      </div>

      {/* Bottom Navigation Bar */}
      <nav className="bg-white border-t border-slate-100 px-2 pb-5 pt-3 flex justify-between items-end shrink-0 z-50 rounded-t-[2rem] shadow-[0_-10px_40px_rgba(0,0,0,0.03)] absolute bottom-0 w-full">
        {tabs.map(tab => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          if (tab.id === 'home') {
            return (
              <button key={tab.id} onClick={() => setActiveTab('home')} className="relative -top-3 transform transition-all active:scale-95 px-1">
                <div className={`w-14 h-14 rounded-[1.5rem] flex items-center justify-center text-white transition-all duration-300 shadow-xl ${isActive ? 'bg-blue-600 scale-105 shadow-blue-200' : 'bg-slate-800 shadow-slate-200'}`}>
                  <Icon size={24} strokeWidth={isActive ? 3 : 2} />
                </div>
              </button>
            );
          }
          return (
            <button key={tab.id} onClick={() => setActiveTab(tab.id)} className={`flex flex-col items-center justify-center flex-1 transition-all duration-300 ${isActive ? tab.color : 'text-slate-300 hover:text-slate-400'}`}>
              <div className={`p-2 rounded-2xl transition-all ${isActive ? 'bg-slate-50' : ''}`}>
                 <Icon size={22} strokeWidth={isActive ? 3 : 2} />
              </div>
              <span className={`text-[9px] font-bold mt-0.5 ${isActive ? 'opacity-100' : 'opacity-0'}`}>{tab.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Profile Edit Modal */}
      <Modal isOpen={showProfileEdit} onClose={() => setShowProfileEdit(false)} title="編輯個人檔案">
         <div className="flex flex-col items-center mb-6">
            <div className="relative group cursor-pointer mb-4" onClick={() => document.getElementById('profile-photo-up').click()}>
               <Avatar member={{...currentMember, photo: editPhoto}} className="w-24 h-24 text-4xl" />
               <div className="absolute inset-0 bg-black/40 rounded-2xl flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <Camera size={24} className="text-white"/>
               </div>
            </div>
            <input type="file" id="profile-photo-up" className="hidden" accept="image/*" onChange={(e) => {
               const file = e.target.files[0];
               if(file){
                  const r = new FileReader();
                  r.onloadend = () => setEditPhoto(r.result);
                  r.readAsDataURL(file);
               }
            }} />
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">點擊更換頭像</p>
         </div>
         <FormField label="顯示名稱" value={editName} onChange={setEditName} />
         <button onClick={handleProfileSave} className="w-full bg-slate-800 text-white font-black py-4 rounded-[1.5rem] shadow-xl mt-2 active:scale-95">儲存變更</button>
      </Modal>

      {/* User Management Modal */}
      <Modal isOpen={showSettings} onClose={() => setShowSettings(false)} title="使用者管理">
         <div className="space-y-2 mb-6">
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1 block">現有成員清單</label>
            {allMembers.map(m => (
               <div key={m.id} className="flex justify-between items-center bg-slate-50 p-3 rounded-2xl border border-white shadow-sm">
                  <div className="flex items-center gap-3">
                     <Avatar member={m} className="w-8 h-8 text-xs" />
                     <span className="text-sm font-bold text-slate-700">{m.name}</span>
                  </div>
                  <span className={`text-[10px] font-black px-2 py-1 rounded-md ${m.role === '管理員' ? 'bg-blue-100 text-blue-600' : 'bg-slate-200 text-slate-500'}`}>{m.role}</span>
               </div>
            ))}
         </div>
         
         {currentMember.role === '管理員' && (
            <div className="bg-blue-50/50 p-4 rounded-3xl border-2 border-white shadow-inner">
               <label className="text-[10px] font-bold text-blue-400 uppercase tracking-widest mb-2 block">新增同行成員</label>
               <div className="flex gap-2">
                  <input type="text" value={newMemberName} onChange={e => setNewMemberName(e.target.value)} placeholder="輸入新成員名稱" className="flex-1 bg-white border-none rounded-xl px-4 font-bold text-slate-700 outline-none shadow-sm text-sm" />
                  <button onClick={handleAddMember} disabled={!newMemberName.trim()} className="w-10 h-10 bg-blue-600 text-white rounded-xl flex items-center justify-center disabled:bg-blue-200 active:scale-95 shadow-md"><Plus size={18} strokeWidth={3}/></button>
               </div>
            </div>
         )}
      </Modal>
    </div>
  );
};

export default function App() {
  return (
    <MemberProvider>
       <MemberContext.Consumer>
          {({ allMembers, currentMember }) => {
             // 嚴格控制畫面進入邏輯
             if (allMembers.length === 0) return <InitScreen />;
             if (!currentMember) return <AuthScreen />;
             return <MainLayout />;
          }}
       </MemberContext.Consumer>
    </MemberProvider>
  );
}
