import React, { useState, useEffect } from 'react';
import { ShieldAlert, LogOut, Shield, BarChart2, Share2, Crown, Building2, MapPin, Database, CheckCircle, Search, ShieldBan, UserX, TriangleAlert, Flame, Globe, Layers, Moon, MessageSquare, X, LayoutGrid, ZoomIn, ZoomOut, RefreshCw, FileText, PlusCircle, FolderKanban } from 'lucide-react';
import { MapContainer, TileLayer, Marker, Popup, Circle, GeoJSON } from 'react-leaflet';
import L from 'leaflet';
import DivisionStatisticsPanel from './DivisionStatisticsPanel';
import SocialFeed from './SocialFeed';
import Chatbot from './Chatbot';
import PanicSOS from './PanicSOS';
import ComplaintPortal from './ComplaintPortal';
import ComplaintLogsModal from './ComplaintLogsModal';

const KALABURAGI_OVERALL_STATS = {
  totalCases: 186400,
  disposalRate: '86.8%',
  pendingCases: 23150,
  highThreatCases: 48900
};

const KALABURAGI_ZONES_DATA = [
  { name: 'Kalaburagi District', username: 'ksp.kalaburagi.dist', role: 'SHO - Police Inspector', coords: [17.3297, 76.8343], color: '#d97706', cases: 45200, sector: 'Central Headquarters Sector', disposalRate: '86.9%', pendingCases: 5920, highThreatCases: 9100, categories: [{ name: 'Cyber Crimes', cases: 9100, color: '#3b82f6' }, { name: 'Theft & Larceny', cases: 18200, color: '#10b981' }, { name: 'Robbery', cases: 7100, color: '#f59e0b' }, { name: 'Hurt', cases: 10800, color: '#8b5cf6' }] },
  { name: 'Ballari', username: 'ksp.ballari', role: 'SP Command Officer', coords: [15.1394, 76.9214], color: '#ef4444', cases: 34100, sector: 'Steel & Mining Sector', disposalRate: '88.1%', pendingCases: 4050, highThreatCases: 7400, categories: [{ name: 'Cyber Crimes', cases: 7400, color: '#3b82f6' }, { name: 'Theft & Larceny', cases: 14100, color: '#10b981' }, { name: 'Robbery', cases: 5200, color: '#f59e0b' }, { name: 'Hurt', cases: 7400, color: '#8b5cf6' }] },
  { name: 'Bidar', username: 'ksp.bidar', role: 'SP Command Officer', coords: [17.9104, 77.5199], color: '#8b5cf6', cases: 24100, sector: 'Northern Frontier Fort', disposalRate: '86.2%', pendingCases: 3320, highThreatCases: 4200, categories: [{ name: 'Cyber Crimes', cases: 4200, color: '#3b82f6' }, { name: 'Theft & Larceny', cases: 10100, color: '#10b981' }, { name: 'Robbery', cases: 3900, color: '#f59e0b' }, { name: 'Hurt', cases: 5900, color: '#8b5cf6' }] },
  { name: 'Koppal', username: 'ksp.koppal', role: 'PSI Sub-Inspector', coords: [15.3499, 76.1557], color: '#06b6d4', cases: 20400, sector: 'Koppal Rice Sector', disposalRate: '87.0%', pendingCases: 2650, highThreatCases: 3200, categories: [{ name: 'Cyber Crimes', cases: 3200, color: '#3b82f6' }, { name: 'Theft & Larceny', cases: 8800, color: '#10b981' }, { name: 'Robbery', cases: 3100, color: '#f59e0b' }, { name: 'Hurt', cases: 5300, color: '#8b5cf6' }] },
  { name: 'Raichur', username: 'ksp.raichur', role: 'SP Command Officer', coords: [16.2076, 77.3463], color: '#10b981', cases: 26800, sector: 'Thermal & Doab Sector', disposalRate: '85.6%', pendingCases: 3860, highThreatCases: 4800, categories: [{ name: 'Cyber Crimes', cases: 4800, color: '#3b82f6' }, { name: 'Theft & Larceny', cases: 11200, color: '#10b981' }, { name: 'Robbery', cases: 4100, color: '#f59e0b' }, { name: 'Hurt', cases: 6700, color: '#8b5cf6' }] },
  { name: 'Vijayanagara', username: 'ksp.vijayanagara', role: 'Circle Inspector (CPI)', coords: [15.2689, 76.3909], color: '#f59e0b', cases: 18600, sector: 'Hampi Heritage Sector', disposalRate: '88.4%', pendingCases: 2150, highThreatCases: 3400, categories: [{ name: 'Cyber Crimes', cases: 3400, color: '#3b82f6' }, { name: 'Theft & Larceny', cases: 7900, color: '#10b981' }, { name: 'Robbery', cases: 2800, color: '#f59e0b' }, { name: 'Hurt', cases: 4500, color: '#8b5cf6' }] },
  { name: 'Yadgir', username: 'ksp.yadgir', role: 'SP Command Officer', coords: [16.7700, 77.1378], color: '#ec4899', cases: 17200, sector: 'Krishna Valley Sector', disposalRate: '84.8%', pendingCases: 2610, highThreatCases: 2100, categories: [{ name: 'Cyber Crimes', cases: 2100, color: '#3b82f6' }, { name: 'Theft & Larceny', cases: 7400, color: '#10b981' }, { name: 'Robbery', cases: 2900, color: '#f59e0b' }, { name: 'Hurt', cases: 4800, color: '#8b5cf6' }] }
];

import kalaburagiZonesData from '../data/kalaburagi_zones.json';

const KALABURAGI_CENTER = [16.4000, 76.8000];

const KALABURAGI_HOTSPOTS = [
  { id: 'klb_h1', coords: [17.3297, 76.8343], radius: 500, color: '#d97706', label: 'Kalaburagi Central Transit Patrol' },
  { id: 'klb_h2', coords: [15.1394, 76.9214], radius: 450, color: '#ef4444', label: 'Ballari Mining Transport Sector' },
  { id: 'klb_h3', coords: [15.2689, 76.3909], radius: 550, color: '#8b5cf6', label: 'Vijayanagara Heritage Sector' }
];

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
    iconSize: [130, 24],
    iconAnchor: [65, 12]
  });
};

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

function KalaburagiHeadDashboard({ currentUser, onLogout }) {
  const isHead = currentUser?.username === 'ksp.kalaburagi.head' || currentUser?.unitName?.includes('Division Head');

  const userUnitZone = KALABURAGI_ZONES_DATA.find(z =>
    (currentUser?.username && z.username === currentUser.username) ||
    (currentUser?.unitName && z.name.toLowerCase() === (currentUser.unitName || '').toLowerCase()) ||
    (currentUser?.unitName && (currentUser.unitName || '').toLowerCase().includes(z.name.toLowerCase()))
  ) || KALABURAGI_ZONES_DATA[0];

  const [panicActive, setPanicActive] = useState(false);
  const [leftTab, setLeftTab] = useState('insights');
  const [chatOpen, setChatOpen] = useState(false);
  const [selectedZone, setSelectedZone] = useState(() => isHead ? null : userUnitZone);
  const [mapStyle, setMapStyle] = useState('google_street');
  const [showZoneStructure, setShowZoneStructure] = useState(true);
  const [markers, setMarkers] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [mapCenter] = useState(KALABURAGI_CENTER);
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
          const klbDistricts = ['kalaburagi', 'ballari', 'bidar', 'koppal', 'raichur', 'vijayanagara', 'yadgir'];
          const filtered = data.markers.filter(m =>
            klbDistricts.some(d => m.district.toLowerCase().includes(d) || m.title.toLowerCase().includes(d))
          );
          setMarkers(filtered.length > 0 ? filtered : data.markers);
        }
      })
      .catch(err => console.error('Error fetching Kalaburagi markers:', err));
  }, []);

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

  const resetKalaburagiHeadMap = () => {
    if (mapInstance) {
      if (isHead) {
        mapInstance.flyTo(KALABURAGI_CENTER, 8.0);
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
      <header style={{ borderBottom: '2px solid #d97706', background: 'rgba(255,255,255,0.95)' }}>
        <div className="header-logo">
          <img src="/ksp_police_logo.png" alt="KSP Crest" className="logo-image" />
          <div className="header-title">
            <h1 style={{ background: 'linear-gradient(to right, #b45309, #d97706)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              {isHead ? 'KALABURAGI DIVISION HEADQUARTERS COMMAND' : `${userUnitZone.name.toUpperCase()} POLICE STATION COMMAND`}
            </h1>
            <p style={{ color: '#d97706', fontWeight: 700 }}>
              KARNATAKA STATE POLICE • {isHead ? 'IGP / ADGP EXCLUSIVE DIVISIONAL CONSOLE' : `${userUnitZone.sector.toUpperCase()} • STATION UNIT RESTRICTED ACCESS`}
            </p>
          </div>
        </div>

        <div className="header-controls">
          <button
            onClick={() => setShowComplaintPortal(true)}
            style={{
              background: '#fffbeb', color: '#b45309', border: '1.5px solid #fde68a',
              padding: '6px 12px', borderRadius: '8px', fontWeight: 800, fontSize: '0.72rem',
              cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '5px'
            }}
            title="Open Citizen e-Complaint / FIR Registration Wizard"
          >
            <PlusCircle size={14} style={{ color: '#d97706' }} /> File e-Complaint
          </button>

          <button
            onClick={() => setShowComplaintLogs(true)}
            style={{
              background: '#d97706', color: 'white', border: 'none',
              padding: '6px 12px', borderRadius: '8px', fontWeight: 800, fontSize: '0.72rem',
              cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '5px',
              boxShadow: '0 2px 8px rgba(217,119,6,0.25)'
            }}
            title={isHead ? "View all registered complaints across Kalaburagi division" : `View registered complaints for ${userUnitZone.name} Police Station`}
          >
            <FolderKanban size={14} /> Registered Complaints
          </button>

          <div style={{
            display: 'flex', alignItems: 'center', gap: '10px',
            padding: '6px 14px', borderRadius: '8px',
            background: isHead ? 'linear-gradient(135deg, rgba(217,119,6,0.1), rgba(180,83,9,0.15))' : 'linear-gradient(135deg, rgba(16,185,129,0.1), rgba(5,150,105,0.15))',
            border: `1px solid ${isHead ? '#d97706' : '#059669'}`
          }}>
            {isHead ? <Crown size={16} style={{ color: '#d97706' }} /> : <Building2 size={16} style={{ color: '#059669' }} />}
            <div style={{ display: 'flex', flexDirection: 'column', textAlign: 'left' }}>
              <span style={{ fontSize: '0.78rem', fontWeight: 800, color: isHead ? '#78350f' : '#064e3b', lineHeight: 1.1 }}>
                {isHead ? '👑 Kalaburagi Division Head (IGP)' : `🔒 ${userUnitZone.name} Station Unit`}
              </span>
              <span style={{ fontSize: '0.62rem', color: isHead ? '#d97706' : '#059669', fontWeight: 700 }}>
                {currentUser?.username || 'ksp.kalaburagi.head'} • {isHead ? 'All 7 Kalaburagi Units Active' : 'Restricted Station Access'}
              </span>
            </div>
            <button
              onClick={onLogout}
              style={{
                display: 'flex', alignItems: 'center', gap: '4px',
                fontSize: '0.68rem', background: isHead ? '#d97706' : '#059669', color: 'white',
                border: 'none', padding: '4px 10px', borderRadius: '6px',
                fontWeight: 700, cursor: 'pointer', marginLeft: '6px'
              }}
            >
              <LogOut size={12} /> Log Out
            </button>
          </div>

          <div className="status-container" style={{ background: '#fffbeb', border: '1px solid #fde68a' }}>
            <div className="status-dot" style={{ background: '#d97706' }}></div>
            <span style={{ color: '#b45309', fontWeight: 700 }}>{isHead ? 'Kalaburagi Division Secure' : `${userUnitZone.name} Unit Active`}</span>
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
                flex: 1, padding: '12px', border: 'none',
                background: leftTab === 'insights' ? 'rgba(255,255,255,0.9)' : 'transparent',
                borderBottom: leftTab === 'insights' ? '2px solid #d97706' : '2px solid transparent',
                color: leftTab === 'insights' ? '#d97706' : 'var(--text-secondary)',
                fontWeight: 700, fontSize: '0.78rem', cursor: 'pointer',
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px'
              }}
            >
              <BarChart2 size={14} /> {isHead ? 'Kalaburagi Division Analytics' : `${userUnitZone.name} Station Analytics`}
            </button>
            <button
              onClick={() => setLeftTab('social')}
              style={{
                flex: 1, padding: '12px', border: 'none',
                background: leftTab === 'social' ? 'rgba(255,255,255,0.9)' : 'transparent',
                borderBottom: leftTab === 'social' ? '2px solid #d97706' : '2px solid transparent',
                color: leftTab === 'social' ? '#d97706' : 'var(--text-secondary)',
                fontWeight: 700, fontSize: '0.78rem', cursor: 'pointer',
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px'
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
                  background: (isHead && selectedZone) ? 'linear-gradient(135deg, #475569 0%, #334155 100%)' : 'linear-gradient(135deg, #b45309 0%, #d97706 100%)',
                  padding: '16px', borderRadius: '12px', color: 'white',
                  marginBottom: '16px', boxShadow: '0 4px 14px rgba(217,119,6,0.25)',
                  cursor: isHead ? 'pointer' : 'default', transition: 'all 0.2s',
                  opacity: (!isHead) ? 0.85 : 1
                }}
                title={isHead ? "Click to view Overall Division Statistics" : `Station Level Access: Restricted to ${userUnitZone.name}`}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
                  <span style={{ fontSize: '0.68rem', fontWeight: 800, background: 'rgba(255,255,255,0.2)', padding: '2px 8px', borderRadius: '4px', textTransform: 'uppercase' }}>
                    {isHead ? (selectedZone ? 'Click for Overall Division View' : 'Kalyana Karnataka Summary (Active)') : `🔒 ${userUnitZone.name} Unit Lock`}
                  </span>
                  <Crown size={18} style={{ color: '#fef08a' }} />
                </div>
                <div style={{ fontSize: '1.6rem', fontWeight: 900, fontFamily: 'Outfit, sans-serif' }}>
                  {isHead ? '186,400' : userUnitZone.cases.toLocaleString()} <span style={{ fontSize: '0.8rem', fontWeight: 500, opacity: 0.9 }}>Cases Sourced</span>
                </div>
                <div style={{ fontSize: '0.72rem', marginTop: '4px', opacity: 0.95 }}>
                  {isHead ? 'Managing 7 Kalyana Karnataka Units: Click any district below to inspect its dataset statistics' : `Viewing ${userUnitZone.name} Unit dataset • Other 6 division stations locked`}
                </div>
              </div>

              <div style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span>KALABURAGI DIVISION SECTOR STRUCTURE:</span>
                <span style={{ fontSize: '0.65rem', color: isHead ? '#d97706' : '#dc2626' }}>
                  {isHead ? 'Click zone for dataset stats' : `🔒 Locked to ${userUnitZone.name}`}
                </span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                {KALABURAGI_ZONES_DATA.map((item, idx) => {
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
                        background: isSelected ? '#fffbeb' : (isAllowed ? '#ffffff' : '#f8fafc'),
                        padding: '10px 12px', borderRadius: '10px',
                        borderLeft: `5px solid ${isAllowed ? item.color : '#cbd5e1'}`,
                        borderTop: isSelected ? '1.5px solid #d97706' : '1px solid #e2e8f0',
                        borderRight: isSelected ? '1.5px solid #d97706' : '1px solid #e2e8f0',
                        borderBottom: isSelected ? '1.5px solid #d97706' : '1px solid #e2e8f0',
                        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                        cursor: isAllowed ? 'pointer' : 'not-allowed',
                        opacity: isAllowed ? 1 : 0.55,
                        transition: 'all 0.2s',
                        boxShadow: isSelected ? '0 4px 12px rgba(217,119,6,0.15)' : 'none',
                        transform: isSelected ? 'translateX(2px)' : 'none'
                      }}
                      title={isAllowed ? `Click to view exact dataset statistics for ${item.name}` : `Access Restricted: Locked to ${userUnitZone.name} Station`}
                    >
                      <div>
                        <div style={{ fontSize: '0.76rem', fontWeight: 800, color: isSelected ? '#b45309' : (isAllowed ? '#0f172a' : '#64748b') }}>
                          {!isAllowed && '🔒 '}{item.name}
                        </div>
                        <div style={{ fontSize: '0.65rem', color: isAllowed ? 'var(--text-secondary)' : '#94a3b8' }}>
                          {item.sector} • {isAllowed ? `${item.cases.toLocaleString()} cases` : 'Restricted Data'}
                        </div>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                        {isSelected && <span style={{ fontSize: '0.6rem', background: '#d97706', color: 'white', padding: '1px 6px', borderRadius: '4px', fontWeight: 800 }}>ACTIVE STATS</span>}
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
                placeholder="Search Kalaburagi Division sectors (e.g., Kalaburagi, Ballari, Bidar)..." 
                value={searchQuery}
                onChange={handleSearch}
              />
            </div>
            <div className="chips-scroll">
              <div 
                className={`filter-chip ${showZoneStructure ? 'active' : ''}`}
                onClick={() => setShowZoneStructure(!showZoneStructure)}
                style={{ background: showZoneStructure ? '#d97706' : 'white', color: showZoneStructure ? 'white' : '#1e293b', fontWeight: 800 }}
                title="Toggle Kalaburagi Colored Sector Map Structure Overlay"
              >
                <LayoutGrid size={12} /> Kalaburagi 7 Sector Map Structure
              </div>

              <div style={{ display: 'flex', gap: '4px', background: '#ffffff', padding: '2px', borderRadius: '8px', border: '1px solid #cbd5e1' }}>
                <button 
                  onClick={handleZoomIn}
                  style={{ background: '#f1f5f9', border: 'none', borderRadius: '6px', padding: '4px 8px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '2px', fontWeight: 800, fontSize: '0.72rem', color: '#d97706' }}
                  title="Zoom In (+)"
                >
                  <ZoomIn size={14} /> Zoom +
                </button>
                <button 
                  onClick={handleZoomOut}
                  style={{ background: '#f1f5f9', border: 'none', borderRadius: '6px', padding: '4px 8px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '2px', fontWeight: 800, fontSize: '0.72rem', color: '#d97706' }}
                  title="Zoom Out (-)"
                >
                  <ZoomOut size={14} /> Zoom -
                </button>
                <button 
                  onClick={resetKalaburagiHeadMap}
                  style={{ background: '#d97706', color: 'white', border: 'none', borderRadius: '6px', padding: '4px 10px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px', fontWeight: 800, fontSize: '0.72rem' }}
                  title="Reset Camera View to Kalaburagi Division"
                >
                  <RefreshCw size={12} /> Reset View
                </button>
              </div>

              <div className="filter-chip" onClick={() => setMapStyle('google_street')} style={{ background: mapStyle === 'google_street' ? '#d97706' : 'white', color: mapStyle === 'google_street' ? 'white' : '#1e293b' }}>
                <Globe size={12} /> Google Street
              </div>
              <div className="filter-chip" onClick={() => setMapStyle('google_satellite')} style={{ background: mapStyle === 'google_satellite' ? '#d97706' : 'white', color: mapStyle === 'google_satellite' ? 'white' : '#1e293b' }}>
                <Layers size={12} /> Satellite
              </div>
              <div className="filter-chip" onClick={() => setMapStyle('dark_tactical')} style={{ background: mapStyle === 'dark_tactical' ? '#d97706' : 'white', color: mapStyle === 'dark_tactical' ? 'white' : '#1e293b' }}>
                <Moon size={12} /> Dark
              </div>
            </div>
          </div>

          <div className="map-wrapper">
            <MapContainer 
              center={mapCenter} 
              zoom={mapZoom} 
              minZoom={6}
              maxZoom={19}
              scrollWheelZoom={true}
              zoomControl={true}
              attributionControl={false}
              ref={setMapInstance}
              style={{ width: '100%', height: '100%', background: '#e2e8f0' }}
            >
              <TileLayer
                url={TILE_PROVIDERS[mapStyle].url}
                maxZoom={20}
              />

              {showZoneStructure && (
                <GeoJSON
                  data={kalaburagiZonesData}
                  style={(feature) => ({
                    fillColor: feature.properties.fillColor || '#d97706',
                    fillOpacity: 0.4,
                    color: feature.properties.color || '#b45309',
                    weight: 2.5,
                    dashArray: '4, 4',
                    opacity: 0.9
                  })}
                />
              )}

              {showZoneStructure && kalaburagiZonesData.features.map(f => (
                <Marker
                  key={f.properties.id}
                  position={f.properties.center}
                  icon={createZoneTextIcon(f.properties.name, f.properties.color)}
                >
                  <Popup>
                    <div style={{ fontWeight: 800, fontSize: '0.85rem', color: f.properties.color }}>
                      {f.properties.name}
                    </div>
                    <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', marginTop: '2px' }}>
                      Kalaburagi Division Kalyana Karnataka Sector
                    </div>
                  </Popup>
                </Marker>
              ))}

              {/* EXACT SUBDIVISION / POLICE STATION PINS FROM LOGIN PAGE */}
              {KALABURAGI_ZONES_DATA.map((stn, idx) => (
                <Marker
                  key={`klb-stn-${idx}`}
                  position={stn.coords}
                  icon={createGooglePinIcon(stn.color)}
                  eventHandlers={{
                    click: () => setSelectedZone(stn)
                  }}
                >
                  <Popup>
                    <div style={{ fontWeight: 900, fontSize: '0.85rem', color: '#b45309', display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <Building2 size={14} style={{ color: stn.color }} /> {stn.name} Command
                    </div>
                    <div style={{ fontSize: '0.68rem', color: '#d97706', fontWeight: 800, marginTop: '2px' }}>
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

              {activeFilters.hotspots && KALABURAGI_HOTSPOTS.map(spot => (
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
                <div style={{ fontSize: '0.72rem', fontWeight: 900, color: '#b45309', borderBottom: '1px solid #cbd5e1', paddingBottom: '4px', marginBottom: '6px', letterSpacing: '0.5px', textTransform: 'uppercase' }}>
                  KALABURAGI DIVISION LEGEND
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '4px 10px', fontSize: '0.62rem', fontWeight: 700, color: '#0f172a' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><span style={{ width: 8, height: 8, background: '#d97706', borderRadius: 2 }}></span> KALABURAGI DIST</div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><span style={{ width: 8, height: 8, background: '#ef4444', borderRadius: 2 }}></span> BALLARI</div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><span style={{ width: 8, height: 8, background: '#8b5cf6', borderRadius: 2 }}></span> BIDAR</div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><span style={{ width: 8, height: 8, background: '#06b6d4', borderRadius: 2 }}></span> KOPPAL</div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><span style={{ width: 8, height: 8, background: '#10b981', borderRadius: 2 }}></span> RAICHUR</div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><span style={{ width: 8, height: 8, background: '#f59e0b', borderRadius: 2 }}></span> VIJAYANAGARA</div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><span style={{ width: 8, height: 8, background: '#ec4899', borderRadius: 2 }}></span> YADGIR</div>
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
            divisionName="Kalaburagi Division" 
            overallStats={KALABURAGI_OVERALL_STATS} 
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
          <div className="floating-chat-header" style={{ background: '#b45309' }}>
            <h4>
              <img src="/ksp_police_logo.png" alt="Logo" style={{ width: 18, height: 18 }} />
              KSP Kalaburagi Division Assistant
            </h4>
            <div className="floating-chat-close" onClick={() => setChatOpen(false)}>
              <X size={16} />
            </div>
          </div>
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
            <Chatbot onAddDocument={() => {}} divisionName="Kalaburagi Division" />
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

export default KalaburagiHeadDashboard;
