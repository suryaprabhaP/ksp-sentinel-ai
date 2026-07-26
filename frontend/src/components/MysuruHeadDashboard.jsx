import React, { useState, useEffect } from 'react';
import { ShieldAlert, LogOut, Shield, BarChart2, Share2, Crown, Building2, MapPin, Database, CheckCircle, Search, ShieldBan, UserX, TriangleAlert, Flame, Globe, Layers, Moon, MessageSquare, X, Compass, LayoutGrid, ZoomIn, ZoomOut, RefreshCw, FileText, PlusCircle, FolderKanban } from 'lucide-react';
import { MapContainer, TileLayer, Marker, Popup, Circle, GeoJSON } from 'react-leaflet';
import L from 'leaflet';
import DivisionStatisticsPanel from './DivisionStatisticsPanel';
import ComplaintPortal from './ComplaintPortal';
import ComplaintLogsModal from './ComplaintLogsModal';
import Chatbot from './Chatbot';

const MYSURU_OVERALL_STATS = {
  totalCases: 198450,
  disposalRate: '89.4%',
  pendingCases: 21020,
  highThreatCases: 54100
};

const MYSURU_ZONES_DATA = [
  { name: 'Mysuru City', username: 'ksp.mysuru.city', role: 'SHO - Police Inspector', coords: [12.2958, 76.6394], color: '#7c3aed', cases: 42100, sector: 'Palace City Central', disposalRate: '90.1%', pendingCases: 4160, highThreatCases: 11500, categories: [{ name: 'Cyber Crimes', cases: 11500, color: '#3b82f6' }, { name: 'Theft & Larceny', cases: 16200, color: '#10b981' }, { name: 'Robbery', cases: 5100, color: '#f59e0b' }, { name: 'Hurt', cases: 9300, color: '#8b5cf6' }] },
  { name: 'Chamarajanagara', username: 'ksp.chamarajanagara', role: 'SHO - Police Inspector', coords: [11.9261, 76.9437], color: '#10b981', cases: 18200, sector: 'Border Forest Sector', disposalRate: '85.4%', pendingCases: 2650, highThreatCases: 2400, categories: [{ name: 'Cyber Crimes', cases: 2400, color: '#3b82f6' }, { name: 'Theft & Larceny', cases: 8100, color: '#10b981' }, { name: 'Robbery', cases: 2800, color: '#f59e0b' }, { name: 'Hurt', cases: 4900, color: '#8b5cf6' }] },
  { name: 'Chikkamagaluru', username: 'ksp.chikkamagaluru', role: 'SP Command Officer', coords: [13.3161, 75.7720], color: '#84cc16', cases: 14540, sector: 'Hill Beat Sector', disposalRate: '89.8%', pendingCases: 1650, highThreatCases: 3100, categories: [{ name: 'Cyber Crimes', cases: 3100, color: '#3b82f6' }, { name: 'Theft & Larceny', cases: 6400, color: '#10b981' }, { name: 'Robbery', cases: 2100, color: '#f59e0b' }, { name: 'Hurt', cases: 2940, color: '#8b5cf6' }] },
  { name: 'Dakshina Kannada', username: 'ksp.dakshina.kannada', role: 'DySP / ACP Command', coords: [12.9141, 74.8560], color: '#06b6d4', cases: 24100, sector: 'Coastal Port Sector', disposalRate: '89.5%', pendingCases: 2530, highThreatCases: 7800, categories: [{ name: 'Cyber Crimes', cases: 7800, color: '#3b82f6' }, { name: 'Theft & Larceny', cases: 9200, color: '#10b981' }, { name: 'Robbery', cases: 3100, color: '#f59e0b' }, { name: 'Hurt', cases: 4000, color: '#8b5cf6' }] },
  { name: 'Hassan', username: 'ksp.hassan', role: 'SP Command Officer', coords: [13.0072, 76.1017], color: '#3b82f6', cases: 24800, sector: 'Malnad Hinterland Sector', disposalRate: '88.2%', pendingCases: 2920, highThreatCases: 4100, categories: [{ name: 'Cyber Crimes', cases: 4100, color: '#3b82f6' }, { name: 'Theft & Larceny', cases: 10800, color: '#10b981' }, { name: 'Robbery', cases: 3700, color: '#f59e0b' }, { name: 'Hurt', cases: 6200, color: '#8b5cf6' }] },
  { name: 'Kodagu', username: 'ksp.kodagu', role: 'Circle Inspector (CPI)', coords: [12.4244, 75.7382], color: '#ef4444', cases: 14600, sector: 'Coffee Hills Sector', disposalRate: '91.2%', pendingCases: 1285, highThreatCases: 2100, categories: [{ name: 'Cyber Crimes', cases: 2100, color: '#3b82f6' }, { name: 'Theft & Larceny', cases: 6400, color: '#10b981' }, { name: 'Robbery', cases: 2100, color: '#f59e0b' }, { name: 'Hurt', cases: 4000, color: '#8b5cf6' }] },
  { name: 'Mandya', username: 'ksp.mandya', role: 'SP Command Officer', coords: [12.5218, 76.8951], color: '#f59e0b', cases: 26150, sector: 'Sugar Belt Sector', disposalRate: '86.9%', pendingCases: 3420, highThreatCases: 4800, categories: [{ name: 'Cyber Crimes', cases: 4800, color: '#3b82f6' }, { name: 'Theft & Larceny', cases: 11200, color: '#10b981' }, { name: 'Robbery', cases: 3900, color: '#f59e0b' }, { name: 'Hurt', cases: 6250, color: '#8b5cf6' }] },
  { name: 'Udupi', username: 'ksp.udupi', role: 'SP Command Officer', coords: [13.3409, 74.7421], color: '#8b5cf6', cases: 20100, sector: 'Temple Coast Sector', disposalRate: '90.8%', pendingCases: 1850, highThreatCases: 6200, categories: [{ name: 'Cyber Crimes', cases: 6200, color: '#3b82f6' }, { name: 'Theft & Larceny', cases: 7800, color: '#10b981' }, { name: 'Robbery', cases: 2600, color: '#f59e0b' }, { name: 'Hurt', cases: 3500, color: '#8b5cf6' }] }
];

import SocialFeed from './SocialFeed';
import mysuruZonesData from '../data/mysuru_zones.json';

// General camera center showing all 8 Mysuru range districts clearly
const MYSURU_CENTER = [12.6500, 75.8500];

const MYSURU_HOTSPOTS = [
  { id: 'm_h1', coords: [12.3052, 76.6552], radius: 450, color: '#7c3aed', label: 'Palace Commercial Beat Sector' },
  { id: 'm_h2', coords: [12.9141, 74.8560], radius: 500, color: '#ef4444', label: 'Mangaluru Port High Vigilance Area' },
  { id: 'm_h3', coords: [12.5218, 76.8951], radius: 400, color: '#f59e0b', label: 'Mandya Highway Beat Sector' },
  { id: 'm_h4', coords: [13.3409, 74.7421], radius: 550, color: '#059669', label: 'Udupi Coastal Patrol Sector' }
];

// Zone Text Label Icon Generator for Mysuru Division Sectors
const createZoneTextIcon = (zoneName, color) => {
  return L.divIcon({
    className: 'zone-text-label',
    html: `
      <div style="
        background: rgba(255, 255, 255, 0.94);
        color: #0f172a;
        border: 2px solid ${color};
        padding: 3px 8px;
        border-radius: 6px;
        font-weight: 900;
        font-size: 10px;
        letter-spacing: 0.5px;
        white-space: nowrap;
        box-shadow: 0 4px 10px rgba(0,0,0,0.25);
        display: flex;
        align-items: center;
        gap: 4px;
        cursor: pointer;
      ">
        <span style="width:7px; height:7px; border-radius:50%; background:${color}; display:inline-block;"></span>
        ${zoneName}
      </div>
    `,
    iconSize: [120, 24],
    iconAnchor: [60, 12]
  });
};

// Custom Google Maps teardrop icon
const createGooglePinIcon = (color) => {
  return L.divIcon({
    className: 'google-map-pin',
    html: `
      <div style="position:relative; width:28px; height:34px; filter: drop-shadow(0 3px 6px rgba(0,0,0,0.35)); cursor:pointer;">
        <svg viewBox="0 0 24 32" width="28" height="34">
          <path d="M12 0 C5.373 0 0 5.373 0 12 C0 21 12 32 12 32 C12 32 24 21 24 12 C24 5.373 18.627 0 12 0 Z" fill="${color}" stroke="#ffffff" stroke-width="1.5"/>
          <circle cx="12" cy="11" r="4.5" fill="#ffffff" />
        </svg>
      </div>
    `,
    iconSize: [28, 34],
    iconAnchor: [14, 34],
    popupAnchor: [0, -34]
  });
};

const TILE_PROVIDERS = {
  google_street: {
    name: "Google Street",
    url: "https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
  },
  google_satellite: {
    name: "Google Satellite",
    url: "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
  },
  dark_tactical: {
    name: "Dark Tactical",
    url: "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
  }
};

function MysuruHeadDashboard({ currentUser, onLogout }) {
  const isHead = currentUser?.username === 'ksp.mysuru.head' || currentUser?.unitName?.includes('Division Head');

  const userUnitZone = MYSURU_ZONES_DATA.find(z =>
    (currentUser?.username && z.username === currentUser.username) ||
    (currentUser?.unitName && z.name.toLowerCase() === (currentUser.unitName || '').toLowerCase()) ||
    (currentUser?.unitName && (currentUser.unitName || '').toLowerCase().includes(z.name.toLowerCase()))
  ) || MYSURU_ZONES_DATA[0];

  const [panicActive, setPanicActive] = useState(false);
  const [leftTab, setLeftTab] = useState('insights');
  const [chatOpen, setChatOpen] = useState(false);
  const [selectedZone, setSelectedZone] = useState(() => isHead ? null : userUnitZone);
  const [mapStyle, setMapStyle] = useState('google_street');
  const [showZoneStructure, setShowZoneStructure] = useState(true);
  const [markers, setMarkers] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [mapCenter] = useState(MYSURU_CENTER);
  const [mapZoom] = useState(8.0);
  const [mapInstance, setMapInstance] = useState(null);
  const [activeFilters, setActiveFilters] = useState({
    cyber: true,
    theft: true,
    hazard: true,
    hotspots: true
  });

  useEffect(() => {
    if (!isHead && userUnitZone && mapInstance) {
      mapInstance.flyTo(userUnitZone.coords, 11);
    }
  }, [mapInstance, isHead, userUnitZone]);

  useEffect(() => {
    fetch('/api/map_markers')
      .then(res => res.json())
      .then(data => {
        if (data.success && data.markers) {
          const mysuruDistricts = ['mysuru', 'mandya', 'hassan', 'chamarajanagara', 'kodagu', 'dakshina', 'kannada', 'udupi', 'chikkamagaluru'];
          const filtered = data.markers.filter(m =>
            mysuruDistricts.some(d => m.district.toLowerCase().includes(d) || m.title.toLowerCase().includes(d))
          );
          setMarkers(filtered.length > 0 ? filtered : data.markers);
        }
      })
      .catch(err => console.error('Error fetching Mysuru markers:', err));
  }, []);

  const toggleFilter = (type) => {
    setActiveFilters(prev => ({ ...prev, [type]: !prev[type] }));
  };

  const handleSearch = (e) => {
    const val = e.target.value;
    setSearchQuery(val);
    if (!val) return;
    const match = markers.find(m =>
      m.title.toLowerCase().includes(val.toLowerCase()) ||
      m.subcategory.toLowerCase().includes(val.toLowerCase()) ||
      m.category.toLowerCase().includes(val.toLowerCase()) ||
      m.district.toLowerCase().includes(val.toLowerCase())
    );
    if (match && mapInstance) {
      mapInstance.flyTo(match.coords, 13);
    }
  };

  const resetMysuruHeadMap = () => {
    if (mapInstance) {
      if (isHead) {
        mapInstance.flyTo(MYSURU_CENTER, 8.0);
      } else if (userUnitZone) {
        mapInstance.flyTo(userUnitZone.coords, 11);
      }
    }
  };

  const handleZoomIn = () => {
    if (mapInstance) mapInstance.zoomIn();
  };

  const handleZoomOut = () => {
    if (mapInstance) mapInstance.zoomOut();
  };

  const [showComplaintPortal, setShowComplaintPortal] = useState(false);
  const [showComplaintLogs, setShowComplaintLogs] = useState(false);

  return (
    <div className="app-window" style={{ background: '#f8fafc' }}>
      <header style={{ borderBottom: '2px solid #7c3aed', background: 'rgba(255,255,255,0.95)' }}>
        <div className="header-logo">
          <img src="/ksp_police_logo.png" alt="KSP Crest" className="logo-image" />
          <div className="header-title">
            <h1 style={{ background: 'linear-gradient(to right, #6d28d9, #7c3aed)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              {isHead ? 'MYSURU DIVISION HEADQUARTERS COMMAND' : `${userUnitZone.name.toUpperCase()} POLICE STATION COMMAND`}
            </h1>
            <p style={{ color: '#7c3aed', fontWeight: 700 }}>
              KARNATAKA STATE POLICE • {isHead ? 'IGP / ADGP EXCLUSIVE DIVISIONAL CONSOLE' : `${userUnitZone.sector.toUpperCase()} • STATION UNIT RESTRICTED ACCESS`}
            </p>
          </div>
        </div>

        <div className="header-controls">
          <button
            onClick={() => setShowComplaintPortal(true)}
            style={{
              background: '#f3e8ff', color: '#6d28d9', border: '1.5px solid #ddd6fe',
              padding: '6px 12px', borderRadius: '8px', fontWeight: 800, fontSize: '0.72rem',
              cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '5px'
            }}
            title="Open Citizen e-Complaint / FIR Registration Wizard"
          >
            <PlusCircle size={14} style={{ color: '#7c3aed' }} /> File e-Complaint
          </button>

          <button
            onClick={() => setShowComplaintLogs(true)}
            style={{
              background: '#7c3aed', color: 'white', border: 'none',
              padding: '6px 12px', borderRadius: '8px', fontWeight: 800, fontSize: '0.72rem',
              cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '5px',
              boxShadow: '0 2px 8px rgba(124,58,237,0.25)'
            }}
            title={isHead ? "View all registered complaints across Mysuru division" : `View registered complaints for ${userUnitZone.name} Police Station`}
          >
            <FolderKanban size={14} /> Registered Complaints
          </button>

          <div style={{
            display: 'flex', alignItems: 'center', gap: '10px',
            padding: '6px 14px', borderRadius: '8px',
            background: isHead ? 'linear-gradient(135deg, rgba(124,58,237,0.1), rgba(109,40,217,0.15))' : 'linear-gradient(135deg, rgba(16,185,129,0.1), rgba(5,150,105,0.15))',
            border: `1px solid ${isHead ? '#7c3aed' : '#059669'}`
          }}>
            {isHead ? <Crown size={16} style={{ color: '#d97706' }} /> : <Building2 size={16} style={{ color: '#059669' }} />}
            <div style={{ display: 'flex', flexDirection: 'column', textAlign: 'left' }}>
              <span style={{ fontSize: '0.78rem', fontWeight: 800, color: isHead ? '#4c1d95' : '#064e3b', lineHeight: 1.1 }}>
                {isHead ? '👑 Mysuru Division Head (IGP)' : `🔒 ${userUnitZone.name} Station Unit`}
              </span>
              <span style={{ fontSize: '0.62rem', color: isHead ? '#7c3aed' : '#059669', fontWeight: 700 }}>
                {currentUser?.username || 'ksp.mysuru.head'} • {isHead ? 'All 8 Mysuru Units Active' : 'Restricted Station Access'}
              </span>
            </div>
            <button
              onClick={onLogout}
              style={{
                display: 'flex', alignItems: 'center', gap: '4px',
                fontSize: '0.68rem', background: isHead ? '#7c3aed' : '#059669', color: 'white',
                border: 'none', padding: '4px 10px', borderRadius: '6px',
                fontWeight: 700, cursor: 'pointer', marginLeft: '6px'
              }}
            >
              <LogOut size={12} /> Log Out
            </button>
          </div>

          <div className="status-container" style={{ background: '#f5f3ff', border: '1px solid #ddd6fe' }}>
            <div className="status-dot" style={{ background: '#7c3aed' }}></div>
            <span style={{ color: '#5b21b6', fontWeight: 700 }}>{isHead ? 'Mysuru Division Secure' : `${userUnitZone.name} Unit Active`}</span>
          </div>

          <button className="calc-trigger-btn" onClick={() => setPanicActive(true)}>
            <ShieldAlert size={14} /> Panic Mode
          </button>
        </div>
      </header>

      {panicActive && <PanicSOS onClose={() => setPanicActive(false)} />}

      <div className="dashboard-grid">
        
        <div className="dashboard-panel">
          <div style={{ display: 'flex', borderBottom: '1px solid var(--surface-border)', background: 'rgba(15, 23, 42, 0.02)' }}>
            <button
              onClick={() => setLeftTab('insights')}
              style={{
                flex: 1,
                padding: '12px',
                border: 'none',
                background: leftTab === 'insights' ? 'rgba(255,255,255,0.9)' : 'transparent',
                borderBottom: leftTab === 'insights' ? '2px solid #7c3aed' : '2px solid transparent',
                color: leftTab === 'insights' ? '#7c3aed' : 'var(--text-secondary)',
                fontWeight: 700,
                fontSize: '0.78rem',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '6px'
              }}
            >
              <BarChart2 size={14} /> Mysuru Division Analytics
            </button>
            <button
              onClick={() => setLeftTab('social')}
              style={{
                flex: 1,
                padding: '12px',
                border: 'none',
                background: leftTab === 'social' ? 'rgba(255,255,255,0.9)' : 'transparent',
                borderBottom: leftTab === 'social' ? '2px solid #7c3aed' : '2px solid transparent',
                color: leftTab === 'social' ? '#7c3aed' : 'var(--text-secondary)',
                fontWeight: 700,
                fontSize: '0.78rem',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '6px'
              }}
            >
              <Share2 size={14} /> Social MCP Feed
            </button>
          </div>

          {leftTab === 'insights' ? (
            <div style={{ padding: '16px', overflowY: 'auto', flex: 1 }}>
              <div 
                onClick={() => {
                  if (isHead) {
                    setSelectedZone(null);
                  } else {
                    alert(`Restricted Access: You are logged in as ${userUnitZone.name} Station Unit. Only the Division Head (IGP) can access Overall Division Statistics.`);
                  }
                }}
                style={{ 
                  background: (isHead && selectedZone) ? 'linear-gradient(135deg, #475569 0%, #334155 100%)' : 'linear-gradient(135deg, #6d28d9 0%, #7c3aed 100%)', 
                  padding: '16px', 
                  borderRadius: '12px', 
                  color: 'white', 
                  marginBottom: '16px', 
                  boxShadow: '0 4px 14px rgba(124,58,237,0.25)',
                  cursor: isHead ? 'pointer' : 'default',
                  opacity: (!isHead) ? 0.85 : 1,
                  transition: 'all 0.2s'
                }}
                title={isHead ? "Click to view Overall Division Statistics" : `Station Level Access: Restricted to ${userUnitZone.name}`}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
                  <span style={{ fontSize: '0.68rem', fontWeight: 800, background: 'rgba(255,255,255,0.2)', padding: '2px 8px', borderRadius: '4px', textTransform: 'uppercase' }}>
                    {isHead ? (selectedZone ? 'Click for Overall Division View' : 'Southern Range Summary (Active)') : `🔒 ${userUnitZone.name} Unit Lock`}
                  </span>
                  <Crown size={18} style={{ color: '#fef08a' }} />
                </div>
                <div style={{ fontSize: '1.6rem', fontWeight: 900, fontFamily: 'Outfit, sans-serif' }}>
                  {isHead ? '198,450' : userUnitZone.cases.toLocaleString()} <span style={{ fontSize: '0.8rem', fontWeight: 500, opacity: 0.9 }}>Cases Sourced</span>
                </div>
                <div style={{ fontSize: '0.72rem', marginTop: '4px', opacity: 0.95 }}>
                  {isHead ? 'Managing 8 Southern Range Units: Click any district below to inspect its dataset statistics' : `Viewing ${userUnitZone.name} Unit dataset • Other 7 division stations locked`}
                </div>
              </div>

              <div style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span>MYSURU DIVISION SECTOR STRUCTURE:</span>
                <span style={{ fontSize: '0.65rem', color: isHead ? '#7c3aed' : '#dc2626' }}>
                  {isHead ? 'Click zone for dataset stats' : `🔒 Locked to ${userUnitZone.name}`}
                </span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                {MYSURU_ZONES_DATA.map((item, idx) => {
                  const isSelected = selectedZone?.name === item.name;
                  const isAllowed = isHead || item.name === userUnitZone.name;

                  return (
                    <div 
                      key={idx} 
                      onClick={() => {
                        if (isAllowed) {
                          setSelectedZone(item);
                          if (mapInstance) mapInstance.flyTo(item.coords, 11);
                        } else {
                          alert(`Access Restricted: You are logged in as ${userUnitZone.name} Police Station Unit. You do not have authorization to view ${item.name} station dataset statistics.`);
                        }
                      }}
                      style={{ 
                        background: isSelected ? '#f3e8ff' : (isAllowed ? '#ffffff' : '#f8fafc'), 
                        padding: '10px 12px', 
                        borderRadius: '10px', 
                        borderLeft: `5px solid ${isAllowed ? item.color : '#cbd5e1'}`, 
                        borderTop: isSelected ? '1.5px solid #7c3aed' : '1px solid #e2e8f0', 
                        borderRight: isSelected ? '1.5px solid #7c3aed' : '1px solid #e2e8f0', 
                        borderBottom: isSelected ? '1.5px solid #7c3aed' : '1px solid #e2e8f0', 
                        display: 'flex', 
                        alignItems: 'center', 
                        justifyContent: 'space-between',
                        cursor: isAllowed ? 'pointer' : 'not-allowed',
                        opacity: isAllowed ? 1 : 0.55,
                        transition: 'all 0.2s',
                        boxShadow: isSelected ? '0 4px 12px rgba(124,58,237,0.15)' : 'none',
                        transform: isSelected ? 'translateX(2px)' : 'none'
                      }}
                      title={isAllowed ? `Click to view exact dataset statistics for ${item.name}` : `Access Restricted: Locked to ${userUnitZone.name} Station`}
                    >
                      <div>
                        <div style={{ fontSize: '0.76rem', fontWeight: 800, color: isSelected ? '#5b21b6' : (isAllowed ? '#0f172a' : '#64748b') }}>
                          {!isAllowed && '🔒 '}{item.name}
                        </div>
                        <div style={{ fontSize: '0.65rem', color: isAllowed ? 'var(--text-secondary)' : '#94a3b8' }}>
                          {item.sector} • {isAllowed ? `${item.cases.toLocaleString()} cases` : 'Restricted Data'}
                        </div>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                        {isSelected && <span style={{ fontSize: '0.6rem', background: '#7c3aed', color: 'white', padding: '1px 6px', borderRadius: '4px', fontWeight: 800 }}>ACTIVE STATS</span>}
                        {!isAllowed && <span style={{ fontSize: '0.58rem', background: '#e2e8f0', color: '#64748b', padding: '1px 5px', borderRadius: '4px', fontWeight: 700 }}>LOCKED</span>}
                        <span style={{ width: 10, height: 10, borderRadius: '50%', background: isAllowed ? item.color : '#cbd5e1', display: 'inline-block' }}></span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : (
            <SocialFeed />
          )}
        </div>

        <div className="view-map-container" style={{ position: 'relative' }}>
          <div className="map-filters">
            <div className="filter-search">
              <Search size={14} style={{ color: 'var(--text-secondary)' }} />
              <input 
                type="text" 
                placeholder="Search Mysuru Division sectors (e.g., Mysuru, Mandya, Hassan, Mangaluru, Udupi)..." 
                value={searchQuery}
                onChange={handleSearch}
              />
            </div>
            <div className="chips-scroll">
              <div 
                className={`filter-chip ${showZoneStructure ? 'active' : ''}`}
                onClick={() => setShowZoneStructure(!showZoneStructure)}
                style={{ background: showZoneStructure ? '#7c3aed' : 'white', color: showZoneStructure ? 'white' : '#1e293b', fontWeight: 800 }}
              >
                <LayoutGrid size={12} /> Mysuru 8 Districts Map Structure
              </div>

              <div 
                className="filter-chip active" 
                onClick={resetMysuruHeadMap}
                style={{ background: '#7c3aed', color: 'white' }}
              >
                <Crown size={12} style={{ color: '#fef08a' }} /> Mysuru Division Head View
              </div>

              <div className="filter-chip" onClick={() => setMapStyle('google_street')} style={{ background: mapStyle === 'google_street' ? '#7c3aed' : 'white', color: mapStyle === 'google_street' ? 'white' : '#1e293b' }}>
                <Globe size={12} /> Street
              </div>
              <div className="filter-chip" onClick={() => setMapStyle('google_satellite')} style={{ background: mapStyle === 'google_satellite' ? '#7c3aed' : 'white', color: mapStyle === 'google_satellite' ? 'white' : '#1e293b' }}>
                <Layers size={12} /> Satellite
              </div>

              <div className="filter-chip" onClick={handleZoomIn} title="Zoom In (+)">
                <ZoomIn size={12} /> Zoom +
              </div>
              <div className="filter-chip" onClick={handleZoomOut} title="Zoom Out (-)">
                <ZoomOut size={12} /> Zoom -
              </div>
              <div className="filter-chip" onClick={resetMysuruHeadMap} title="Reset Camera View">
                <RefreshCw size={12} /> Reset View
              </div>
            </div>
          </div>

          <div className="map-wrapper">
            <MapContainer 
              center={mapCenter} 
              zoom={mapZoom} 
              minZoom={7.0}
              maxZoom={18}
              zoomControl={false}
              attributionControl={false}
              ref={setMapInstance}
              style={{ width: '100%', height: '100%', background: '#e2e8f0' }}
            >
              <TileLayer url={TILE_PROVIDERS[mapStyle].url} maxZoom={20} />

              {showZoneStructure && (
                <GeoJSON
                  data={mysuruZonesData}
                  style={(feature) => ({
                    fillColor: feature.properties.fillColor || '#8b5cf6',
                    fillOpacity: 0.40,
                    color: feature.properties.color || '#6d28d9',
                    weight: 2.5,
                    dashArray: '4, 4',
                    opacity: 0.9
                  })}
                />
              )}

              {showZoneStructure && mysuruZonesData.features.map(f => (
                <Marker
                  key={f.properties.id}
                  position={f.properties.center}
                  icon={createZoneTextIcon(f.properties.name, f.properties.color)}
                  eventHandlers={{
                    click: () => {
                      const matchZone = MYSURU_ZONES_DATA.find(z => z.name.includes(f.properties.name));
                      if (matchZone) setSelectedZone(matchZone);
                    }
                  }}
                >
                  <Popup>
                    <div style={{ fontWeight: 800, fontSize: '0.85rem', color: f.properties.color }}>
                      {f.properties.name} SECTOR
                    </div>
                    <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', marginTop: '2px' }}>
                      Click marker to view exact dataset statistics
                    </div>
                  </Popup>
                </Marker>
              ))}

              {/* EXACT SUBDIVISION / POLICE STATION PINS FROM LOGIN PAGE */}
              {MYSURU_ZONES_DATA.map((stn, idx) => (
                <Marker
                  key={`mys-stn-${idx}`}
                  position={stn.coords}
                  icon={createGooglePinIcon(stn.color)}
                  eventHandlers={{
                    click: () => setSelectedZone(stn)
                  }}
                >
                  <Popup>
                    <div style={{ fontWeight: 900, fontSize: '0.85rem', color: '#5b21b6', display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <Building2 size={14} style={{ color: stn.color }} /> {stn.name} Command
                    </div>
                    <div style={{ fontSize: '0.68rem', color: '#7c3aed', fontWeight: 800, marginTop: '2px' }}>
                      Role: {stn.role}
                    </div>
                    <div style={{ fontSize: '0.7rem', color: '#0f172a', fontWeight: 700, marginTop: '3px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <Database size={10} /> {stn.cases.toLocaleString()} Cases Sourced
                    </div>
                    <div style={{ fontSize: '0.65rem', color: '#64748b', marginTop: '2px' }}>
                      Sector: <b>{stn.sector}</b> • Disposal Rate: <b>{stn.disposalRate}</b>
                    </div>
                    <div style={{ fontSize: '0.6rem', color: '#059669', marginTop: '4px', fontWeight: 700 }}>
                      ✓ Official Login Station Command Node
                    </div>
                  </Popup>
                </Marker>
              ))}

              {activeFilters.hotspots && MYSURU_HOTSPOTS.map(spot => (
                <Circle
                  key={spot.id}
                  center={spot.coords}
                  radius={spot.radius}
                  pathOptions={{
                    color: spot.color,
                    fillColor: spot.color,
                    fillOpacity: 0.25,
                    stroke: true,
                    weight: 1.5
                  }}
                />
              ))}
            </MapContainer>

            {showZoneStructure && (
              <div 
                style={{
                  position: 'absolute',
                  bottom: '16px',
                  right: '16px',
                  background: 'rgba(255, 255, 255, 0.95)',
                  backdropFilter: 'blur(8px)',
                  padding: '10px 14px',
                  borderRadius: '10px',
                  border: '2px solid #0f172a',
                  boxShadow: '0 8px 24px rgba(0,0,0,0.3)',
                  zIndex: 999,
                  minWidth: '180px'
                }}
              >
                <div style={{ fontSize: '0.72rem', fontWeight: 900, color: '#6d28d9', borderBottom: '1px solid #cbd5e1', paddingBottom: '4px', marginBottom: '6px', letterSpacing: '0.5px', textTransform: 'uppercase' }}>
                  MYSURU RANGE LEGEND
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '4px 10px', fontSize: '0.62rem', fontWeight: 700, color: '#0f172a' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><span style={{ width: 8, height: 8, background: '#7c3aed', borderRadius: 2 }}></span> MYSURU CITY</div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><span style={{ width: 8, height: 8, background: '#ec4899', borderRadius: 2 }}></span> MYSURU DIST</div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><span style={{ width: 8, height: 8, background: '#f59e0b', borderRadius: 2 }}></span> MANDYA</div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><span style={{ width: 8, height: 8, background: '#3b82f6', borderRadius: 2 }}></span> HASSAN</div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><span style={{ width: 8, height: 8, background: '#10b981', borderRadius: 2 }}></span> CHAMARAJANAGAR</div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><span style={{ width: 8, height: 8, background: '#ef4444', borderRadius: 2 }}></span> KODAGU</div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><span style={{ width: 8, height: 8, background: '#06b6d4', borderRadius: 2 }}></span> DAKSHINA KANNADA</div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><span style={{ width: 8, height: 8, background: '#8b5cf6', borderRadius: 2 }}></span> UDUPI</div>
                </div>
                <div style={{ fontSize: '0.58rem', color: '#64748b', marginTop: '6px', borderTop: '1px stroke #e2e8f0', paddingTop: '4px', textAlign: 'center' }}>
                  District Boundary: Dashed line (----)
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="dashboard-panel">
          <DivisionStatisticsPanel 
            divisionName="Mysuru Division" 
            overallStats={MYSURU_OVERALL_STATS} 
            selectedZoneData={selectedZone} 
            onResetSelection={() => setSelectedZone(null)} 
          />
        </div>
      </div>

      <div className="floating-chatbot-trigger" onClick={() => setChatOpen(!chatOpen)}>
        <MessageSquare size={24} />
      </div>

      {chatOpen && (
        <div className="floating-chatbot-container">
          <div className="floating-chat-header" style={{ background: '#6d28d9' }}>
            <h4>
              <img src="/ksp_police_logo.png" alt="Logo" style={{ width: 18, height: 18 }} />
              KSP Mysuru Division Assistant
            </h4>
            <div className="floating-chat-close" onClick={() => setChatOpen(false)}>
              <X size={16} />
            </div>
          </div>
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
            <Chatbot onAddDocument={() => {}} divisionName="Mysuru Division" />
          </div>
        </div>
      )}

      {showComplaintPortal && (
        <ComplaintPortal onClose={() => setShowComplaintPortal(false)} initialStation={userUnitZone.name} />
      )}

      {showComplaintLogs && (
        <ComplaintLogsModal currentUser={currentUser} onClose={() => setShowComplaintLogs(false)} />
      )}
    </div>
  );
}

export default MysuruHeadDashboard;
