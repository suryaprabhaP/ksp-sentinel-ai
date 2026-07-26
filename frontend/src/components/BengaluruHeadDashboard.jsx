import React, { useState, useEffect } from 'react';
import { ShieldAlert, LogOut, BarChart2, Share2, Crown, Building2, Database, Search, ShieldBan, Flame, Globe, Layers, Moon, MessageSquare, X, LayoutGrid, ZoomIn, ZoomOut, RefreshCw, FileText, PlusCircle, FolderKanban } from 'lucide-react';
import { MapContainer, TileLayer, Marker, Popup, Circle, GeoJSON } from 'react-leaflet';
import L from 'leaflet';
import DivisionStatisticsPanel from './DivisionStatisticsPanel';
import SocialFeed from './SocialFeed';
import Chatbot from './Chatbot';
import PanicSOS from './PanicSOS';
import ComplaintPortal from './ComplaintPortal';
import ComplaintLogsModal from './ComplaintLogsModal';
import bengaluruZonesData from '../data/bengaluru_zones.json';

const BENGALURU_OVERALL_STATS = {
  totalCases: 384120,
  disposalRate: '91.2%',
  pendingCases: 33510,
  highThreatCases: 133400
};

// 9 Subdivisions strictly matching Login page for Bengaluru Division
const BENGALURU_ZONES_DATA = [
  { name: 'Bengaluru Urban', username: 'ksp.bengaluru.urban', role: 'SHO - Police Inspector', coords: [12.9716, 77.5946], cases: 78910, color: '#2563eb', sector: 'Capital Urban Sector', disposalRate: '92.4%', pendingCases: 5200, highThreatCases: 24500, categories: [{ name: 'Cyber Crimes', cases: 24500, color: '#3b82f6' }, { name: 'Theft & Larceny', cases: 28100, color: '#10b981' }, { name: 'Robbery', cases: 9200, color: '#f59e0b' }, { name: 'Assault', cases: 17110, color: '#8b5cf6' }] },
  { name: 'Bengaluru Rural', username: 'ksp.bengaluru.rural', role: 'SP Command Officer', coords: [13.0827, 77.5877], cases: 46120, color: '#0284c7', sector: 'North Peripheral Sector', disposalRate: '88.5%', pendingCases: 4800, highThreatCases: 14200, categories: [{ name: 'Cyber Crimes', cases: 14200, color: '#3b82f6' }, { name: 'Theft & Larceny', cases: 18500, color: '#10b981' }, { name: 'Robbery', cases: 5100, color: '#f59e0b' }, { name: 'Assault', cases: 8320, color: '#8b5cf6' }] },
  { name: 'Chikkaballapura', username: 'ksp.chikkaballapura', role: 'PSI Sub-Inspector', coords: [13.4355, 77.7315], cases: 28140, color: '#059669', sector: 'Granite Belt Sector', disposalRate: '87.4%', pendingCases: 3200, highThreatCases: 6800, categories: [{ name: 'Cyber Crimes', cases: 6800, color: '#3b82f6' }, { name: 'Theft & Larceny', cases: 12400, color: '#10b981' }, { name: 'Robbery', cases: 3800, color: '#f59e0b' }, { name: 'Assault', cases: 5140, color: '#8b5cf6' }] },
  { name: 'Chitradurga', username: 'ksp.chitradurga', role: 'SHO - Police Inspector', coords: [14.2251, 76.3980], cases: 38290, color: '#d97706', sector: 'Fort City Sector', disposalRate: '89.1%', pendingCases: 3900, highThreatCases: 11200, categories: [{ name: 'Cyber Crimes', cases: 11200, color: '#3b82f6' }, { name: 'Theft & Larceny', cases: 15400, color: '#10b981' }, { name: 'Robbery', cases: 4800, color: '#f59e0b' }, { name: 'Assault', cases: 6890, color: '#8b5cf6' }] },
  { name: 'Davanagere', username: 'ksp.davanagere', role: 'SP Command Officer', coords: [14.4644, 75.9218], cases: 41840, color: '#7c3aed', sector: 'Central Industrial Sector', disposalRate: '90.2%', pendingCases: 4100, highThreatCases: 12800, categories: [{ name: 'Cyber Crimes', cases: 12800, color: '#3b82f6' }, { name: 'Theft & Larceny', cases: 16200, color: '#10b981' }, { name: 'Robbery', cases: 5400, color: '#f59e0b' }, { name: 'Assault', cases: 7440, color: '#8b5cf6' }] },
  { name: 'Kolar', username: 'ksp.kolar', role: 'PSI Sub-Inspector', coords: [13.1367, 78.1292], cases: 33210, color: '#ec4899', sector: 'East Border Sector', disposalRate: '88.0%', pendingCases: 3500, highThreatCases: 8900, categories: [{ name: 'Cyber Crimes', cases: 8900, color: '#3b82f6' }, { name: 'Theft & Larceny', cases: 13800, color: '#10b981' }, { name: 'Robbery', cases: 4100, color: '#f59e0b' }, { name: 'Assault', cases: 6410, color: '#8b5cf6' }] },
  { name: 'Kolar Gold Fields (KGF)', username: 'ksp.kgf', role: 'Circle Inspector (CPI)', coords: [12.9598, 78.2711], cases: 26450, color: '#dc2626', sector: 'Mining Heritage Sector', disposalRate: '86.5%', pendingCases: 3100, highThreatCases: 7400, categories: [{ name: 'Cyber Crimes', cases: 7400, color: '#3b82f6' }, { name: 'Theft & Larceny', cases: 10400, color: '#10b981' }, { name: 'Robbery', cases: 3400, color: '#f59e0b' }, { name: 'Assault', cases: 5250, color: '#8b5cf6' }] },
  { name: 'Ramanagara', username: 'ksp.ramanagara', role: 'SHO - Police Inspector', coords: [12.7209, 77.2799], cases: 54190, color: '#84cc16', sector: 'Silk City Sector', disposalRate: '91.0%', pendingCases: 4800, highThreatCases: 16500, categories: [{ name: 'Cyber Crimes', cases: 16500, color: '#3b82f6' }, { name: 'Theft & Larceny', cases: 19400, color: '#10b981' }, { name: 'Robbery', cases: 6800, color: '#f59e0b' }, { name: 'Assault', cases: 11490, color: '#8b5cf6' }] },
  { name: 'Tumakuru', username: 'ksp.tumakuru', role: 'SP Command Officer', coords: [13.3379, 77.1173], cases: 37970, color: '#eab308', sector: 'Smart City Sector', disposalRate: '89.8%', pendingCases: 4100, highThreatCases: 11100, categories: [{ name: 'Cyber Crimes', cases: 11100, color: '#3b82f6' }, { name: 'Theft & Larceny', cases: 14800, color: '#10b981' }, { name: 'Robbery', cases: 4600, color: '#f59e0b' }, { name: 'Assault', cases: 7470, color: '#8b5cf6' }] }
];

// Camera center showing all 9 Bengaluru division subdivisions clearly across Karnataka
const BENGALURU_CENTER = [13.5, 77.2];
const BENGALURU_INITIAL_ZOOM = 8.0;

const BENGALURU_HOTSPOTS = [
  { id: 'b_h1', coords: [12.9784, 77.6408], radius: 450, color: '#ef4444', label: 'Indiranagar Tech Scam Zone' },
  { id: 'b_h2', coords: [12.9352, 77.6244], radius: 500, color: '#f59e0b', label: 'Koramangala Commercial Zone' },
  { id: 'b_h3', coords: [12.9598, 78.2711], radius: 600, color: '#ef4444', label: 'KGF Mining Transport Zone' },
  { id: 'b_h4', coords: [14.4644, 75.9218], radius: 500, color: '#8b5cf6', label: 'Davanagere Industrial Beat' }
];

// Zone text label for district polygons on map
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

// Custom Google Maps teardrop pin icon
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
    name: 'Google Street',
    url: 'https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png'
  },
  google_satellite: {
    name: 'Google Satellite',
    url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'
  },
  dark_tactical: {
    name: 'Dark Tactical',
    url: 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png'
  }
};

function BengaluruHeadDashboard({ currentUser, onLogout }) {
  const isHead = currentUser?.username === 'ksp.bengaluru.head' || currentUser?.unitName?.includes('Division Head');

  // Match station unit account to zone dataset
  const userUnitZone = BENGALURU_ZONES_DATA.find(z =>
    (currentUser?.username && z.username === currentUser.username) ||
    (currentUser?.unitName && z.name.toLowerCase() === (currentUser.unitName || '').toLowerCase()) ||
    (currentUser?.unitName && (currentUser.unitName || '').toLowerCase().includes(z.name.toLowerCase()))
  ) || BENGALURU_ZONES_DATA[0];

  const [panicActive, setPanicActive] = useState(false);
  const [leftTab, setLeftTab] = useState('insights');
  const [chatOpen, setChatOpen] = useState(false);
  const [selectedZone, setSelectedZone] = useState(() => isHead ? null : userUnitZone);
  const [mapStyle, setMapStyle] = useState('google_street');
  const [showZoneStructure, setShowZoneStructure] = useState(true);
  const [markers, setMarkers] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [mapCenter] = useState(BENGALURU_CENTER);
  const [mapZoom] = useState(BENGALURU_INITIAL_ZOOM);
  const [mapInstance, setMapInstance] = useState(null);
  const [activeFilters, setActiveFilters] = useState({
    cyber: true,
    theft: true,
    hazard: true,
    hotspots: true
  });

  // Automatically fly map to unit coords if station user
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
          const bglrDistricts = ['bengaluru', 'tumakuru', 'kolar', 'ramanagara', 'chikkaballapura', 'chitradurga', 'davanagere', 'kgf'];
          const filtered = data.markers.filter(m =>
            bglrDistricts.some(d => m.district.toLowerCase().includes(d) || m.title.toLowerCase().includes(d))
          );
          setMarkers(filtered.length > 0 ? filtered : data.markers);
        }
      })
      .catch(err => console.error('Error fetching Bengaluru division markers:', err));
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

  const resetBengaluruHeadMap = () => {
    if (mapInstance) {
      if (isHead) {
        mapInstance.flyTo(BENGALURU_CENTER, BENGALURU_INITIAL_ZOOM);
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
      {/* Header */}
      <header style={{ borderBottom: '2px solid #2563eb', background: 'rgba(255,255,255,0.95)' }}>
        <div className="header-logo">
          <img src="/ksp_police_logo.png" alt="KSP Crest" className="logo-image" />
          <div className="header-title">
            <h1 style={{ background: 'linear-gradient(to right, #1d4ed8, #2563eb)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              {isHead ? 'BENGALURU DIVISION HEADQUARTERS COMMAND' : `${userUnitZone.name.toUpperCase()} POLICE STATION COMMAND`}
            </h1>
            <p style={{ color: '#2563eb', fontWeight: 700 }}>
              KARNATAKA STATE POLICE • {isHead ? 'IGP / ADGP EXCLUSIVE DIVISIONAL CONSOLE' : `${userUnitZone.sector.toUpperCase()} • STATION UNIT RESTRICTED ACCESS`}
            </p>
          </div>
        </div>

        <div className="header-controls">
          <button
            onClick={() => setShowComplaintPortal(true)}
            style={{
              background: '#eff6ff', color: '#1e40af', border: '1.5px solid #bfdbfe',
              padding: '6px 12px', borderRadius: '8px', fontWeight: 800, fontSize: '0.72rem',
              cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '5px'
            }}
            title="Open Citizen e-Complaint / FIR Registration Wizard"
          >
            <PlusCircle size={14} style={{ color: '#2563eb' }} /> File e-Complaint
          </button>

          <button
            onClick={() => setShowComplaintLogs(true)}
            style={{
              background: '#2563eb', color: 'white', border: 'none',
              padding: '6px 12px', borderRadius: '8px', fontWeight: 800, fontSize: '0.72rem',
              cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '5px',
              boxShadow: '0 2px 8px rgba(37,99,235,0.25)'
            }}
            title={isHead ? "View all registered complaints across Bengaluru division" : `View registered complaints for ${userUnitZone.name} Police Station`}
          >
            <FolderKanban size={14} /> Registered Complaints
          </button>

          <div style={{
            display: 'flex', alignItems: 'center', gap: '10px',
            padding: '6px 14px', borderRadius: '8px',
            background: isHead ? 'linear-gradient(135deg, rgba(37,99,235,0.1), rgba(29,78,216,0.15))' : 'linear-gradient(135deg, rgba(16,185,129,0.1), rgba(5,150,105,0.15))',
            border: `1px solid ${isHead ? '#2563eb' : '#059669'}`
          }}>
            {isHead ? <Crown size={16} style={{ color: '#d97706' }} /> : <Building2 size={16} style={{ color: '#059669' }} />}
            <div style={{ display: 'flex', flexDirection: 'column', textAlign: 'left' }}>
              <span style={{ fontSize: '0.78rem', fontWeight: 800, color: isHead ? '#1e3a8a' : '#064e3b', lineHeight: 1.1 }}>
                {isHead ? '👑 Bengaluru Division Head (IGP)' : `🔒 ${userUnitZone.name} Station Unit`}
              </span>
              <span style={{ fontSize: '0.62rem', color: isHead ? '#2563eb' : '#059669', fontWeight: 700 }}>
                {currentUser?.username || 'ksp.bengaluru.head'} • {isHead ? 'All 9 Units Accessible' : 'Restricted Station Access'}
              </span>
            </div>
            <button
              onClick={onLogout}
              style={{
                display: 'flex', alignItems: 'center', gap: '4px',
                fontSize: '0.68rem', background: isHead ? '#2563eb' : '#059669', color: 'white',
                border: 'none', padding: '4px 10px', borderRadius: '6px',
                fontWeight: 700, cursor: 'pointer', marginLeft: '6px'
              }}
            >
              <LogOut size={12} /> Log Out
            </button>
          </div>

          <div className="status-container" style={{ background: '#eff6ff', border: '1px solid #bfdbfe' }}>
            <div className="status-dot" style={{ background: '#2563eb' }}></div>
            <span style={{ color: '#1e40af', fontWeight: 700 }}>{isHead ? 'Bengaluru Division Secure' : `${userUnitZone.name} Unit Active`}</span>
          </div>

          <button className="calc-trigger-btn" onClick={() => setPanicActive(true)}>
            <ShieldAlert size={14} /> Panic Mode
          </button>
        </div>
      </header>

      {panicActive && <PanicSOS onClose={() => setPanicActive(false)} />}

      <div className="dashboard-grid">

        {/* LEFT COLUMN */}
        <div className="dashboard-panel">
          <div style={{ display: 'flex', borderBottom: '1px solid var(--surface-border)', background: 'rgba(15, 23, 42, 0.02)' }}>
            <button
              onClick={() => setLeftTab('insights')}
              style={{
                flex: 1, padding: '12px', border: 'none',
                background: leftTab === 'insights' ? 'rgba(255,255,255,0.9)' : 'transparent',
                borderBottom: leftTab === 'insights' ? '2px solid #2563eb' : '2px solid transparent',
                color: leftTab === 'insights' ? '#2563eb' : 'var(--text-secondary)',
                fontWeight: 700, fontSize: '0.78rem', cursor: 'pointer',
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px'
              }}
            >
              <BarChart2 size={14} /> {isHead ? 'Bengaluru Division Analytics' : `${userUnitZone.name} Station Analytics`}
            </button>
            <button
              onClick={() => setLeftTab('social')}
              style={{
                flex: 1, padding: '12px', border: 'none',
                background: leftTab === 'social' ? 'rgba(255,255,255,0.9)' : 'transparent',
                borderBottom: leftTab === 'social' ? '2px solid #2563eb' : '2px solid transparent',
                color: leftTab === 'social' ? '#2563eb' : 'var(--text-secondary)',
                fontWeight: 700, fontSize: '0.78rem', cursor: 'pointer',
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px'
              }}
            >
              <Share2 size={14} /> Social MCP Feed
            </button>
          </div>

          {leftTab === 'insights' ? (
            <div style={{ padding: '16px', overflowY: 'auto', flex: 1 }}>
              {/* Division summary card */}
              <div
                onClick={() => {
                  if (isHead) {
                    setSelectedZone(null);
                  } else {
                    alert(`Restricted Access: You are logged in as ${userUnitZone.name} Station Unit. Only the Division Head (IGP) can access Overall Division Statistics.`);
                  }
                }}
                style={{
                  background: (isHead && selectedZone) ? 'linear-gradient(135deg, #475569 0%, #334155 100%)' : 'linear-gradient(135deg, #1e40af 0%, #2563eb 100%)',
                  padding: '16px', borderRadius: '12px', color: 'white',
                  marginBottom: '16px', boxShadow: '0 4px 14px rgba(37,99,235,0.25)',
                  cursor: isHead ? 'pointer' : 'default', transition: 'all 0.2s',
                  opacity: (!isHead) ? 0.85 : 1
                }}
                title={isHead ? "Click to view Overall Division Statistics" : `Station Level Access: Restricted to ${userUnitZone.name}`}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
                  <span style={{ fontSize: '0.68rem', fontWeight: 800, background: 'rgba(255,255,255,0.2)', padding: '2px 8px', borderRadius: '4px', textTransform: 'uppercase' }}>
                    {isHead ? (selectedZone ? 'Click for Overall Division View' : 'Divisional Summary (Active)') : `🔒 ${userUnitZone.name} Unit Lock`}
                  </span>
                  <Crown size={18} style={{ color: '#fef08a' }} />
                </div>
                <div style={{ fontSize: '1.6rem', fontWeight: 900, fontFamily: 'Outfit, sans-serif' }}>
                  {isHead ? '384,120' : userUnitZone.cases.toLocaleString()} <span style={{ fontSize: '0.8rem', fontWeight: 500, opacity: 0.9 }}>Cases Sourced</span>
                </div>
                <div style={{ fontSize: '0.72rem', marginTop: '4px', opacity: 0.95 }}>
                  {isHead ? 'Managing 9 Subdivisions: Click any subdivision below to inspect its dataset statistics' : `Viewing ${userUnitZone.name} Unit dataset • Other 8 division stations locked`}
                </div>
              </div>

              {/* Zone list */}
              <div style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span>BENGALURU DIVISION SUBDIVISIONS:</span>
                <span style={{ fontSize: '0.65rem', color: isHead ? '#2563eb' : '#dc2626' }}>
                  {isHead ? 'Click zone for dataset stats' : `🔒 Locked to ${userUnitZone.name}`}
                </span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                {BENGALURU_ZONES_DATA.map((zone, idx) => {
                  const isSelected = selectedZone?.name === zone.name;
                  const isAllowed = isHead || zone.name === userUnitZone.name;

                  return (
                    <div
                      key={idx}
                      onClick={() => {
                        if (isAllowed) {
                          setSelectedZone(zone);
                          if (mapInstance) mapInstance.flyTo(zone.coords, 11);
                        } else {
                          alert(`Access Restricted: You are logged in as ${userUnitZone.name} Police Station Unit. You do not have authorization to view ${zone.name} station dataset statistics.`);
                        }
                      }}
                      style={{
                        background: isSelected ? '#eff6ff' : (isAllowed ? '#ffffff' : '#f8fafc'),
                        padding: '10px 12px', borderRadius: '10px',
                        borderLeft: `5px solid ${isAllowed ? zone.color : '#cbd5e1'}`,
                        borderTop: isSelected ? '1.5px solid #2563eb' : '1px solid #e2e8f0',
                        borderRight: isSelected ? '1.5px solid #2563eb' : '1px solid #e2e8f0',
                        borderBottom: isSelected ? '1.5px solid #2563eb' : '1px solid #e2e8f0',
                        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                        cursor: isAllowed ? 'pointer' : 'not-allowed',
                        opacity: isAllowed ? 1 : 0.55,
                        transition: 'all 0.2s',
                        boxShadow: isSelected ? '0 4px 12px rgba(37,99,235,0.15)' : 'none',
                        transform: isSelected ? 'translateX(2px)' : 'none'
                      }}
                      title={isAllowed ? `Click to view exact dataset statistics for ${zone.name}` : `Access Restricted: Locked to ${userUnitZone.name} Station`}
                    >
                      <div>
                        <div style={{ fontSize: '0.76rem', fontWeight: 800, color: isSelected ? '#1d4ed8' : (isAllowed ? '#0f172a' : '#64748b') }}>
                          {!isAllowed && '🔒 '}{zone.name}
                        </div>
                        <div style={{ fontSize: '0.65rem', color: isAllowed ? 'var(--text-secondary)' : '#94a3b8' }}>
                          {zone.sector} • {isAllowed ? `${zone.cases.toLocaleString()} cases` : 'Restricted Data'}
                        </div>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                        {isSelected && <span style={{ fontSize: '0.6rem', background: '#2563eb', color: 'white', padding: '1px 6px', borderRadius: '4px', fontWeight: 800 }}>ACTIVE STATS</span>}
                        {!isAllowed && <span style={{ fontSize: '0.58rem', background: '#e2e8f0', color: '#64748b', padding: '1px 5px', borderRadius: '4px', fontWeight: 700 }}>LOCKED</span>}
                        <span style={{ width: 10, height: 10, borderRadius: '50%', background: isAllowed ? zone.color : '#cbd5e1', display: 'inline-block' }}></span>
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

        {/* CENTER COLUMN: Map */}
        <div className="view-map-container" style={{ position: 'relative' }}>
          <div className="map-filters">
            <div className="filter-search">
              <Search size={14} style={{ color: 'var(--text-secondary)' }} />
              <input
                type="text"
                placeholder="Search Bengaluru Division subdivisions (e.g., Urban, KGF, Tumakuru, Davanagere)..."
                value={searchQuery}
                onChange={handleSearch}
              />
            </div>
            <div className="chips-scroll">
              <div
                className={`filter-chip ${showZoneStructure ? 'active' : ''}`}
                onClick={() => setShowZoneStructure(!showZoneStructure)}
                style={{ background: showZoneStructure ? '#2563eb' : 'white', color: showZoneStructure ? 'white' : '#1e293b', fontWeight: 800 }}
              >
                <LayoutGrid size={12} /> Bengaluru 9 Subdivisions
              </div>

              <div
                className="filter-chip active"
                onClick={resetBengaluruHeadMap}
                style={{ background: '#2563eb', color: 'white' }}
              >
                <Crown size={12} style={{ color: '#fef08a' }} /> Bengaluru Division Head View
              </div>

              <div className="filter-chip" onClick={() => setMapStyle('google_street')} style={{ background: mapStyle === 'google_street' ? '#2563eb' : 'white', color: mapStyle === 'google_street' ? 'white' : '#1e293b' }}>
                <Globe size={12} /> Street
              </div>
              <div className="filter-chip" onClick={() => setMapStyle('google_satellite')} style={{ background: mapStyle === 'google_satellite' ? '#2563eb' : 'white', color: mapStyle === 'google_satellite' ? 'white' : '#1e293b' }}>
                <Layers size={12} /> Satellite
              </div>
              <div className="filter-chip" onClick={() => setMapStyle('dark_tactical')} style={{ background: mapStyle === 'dark_tactical' ? '#2563eb' : 'white', color: mapStyle === 'dark_tactical' ? 'white' : '#1e293b' }}>
                <Moon size={12} /> Dark
              </div>

              <div className="filter-chip" onClick={handleZoomIn} title="Zoom In (+)">
                <ZoomIn size={12} /> Zoom +
              </div>
              <div className="filter-chip" onClick={handleZoomOut} title="Zoom Out (-)">
                <ZoomOut size={12} /> Zoom -
              </div>
              <div className="filter-chip" onClick={resetBengaluruHeadMap} title="Reset Camera View">
                <RefreshCw size={12} /> Reset View
              </div>

              <div className={`filter-chip ${activeFilters.hotspots ? 'active' : ''}`} onClick={() => toggleFilter('hotspots')}>
                <Flame size={12} /> Hotspots
              </div>
            </div>
          </div>

          <div className="map-wrapper">
            <MapContainer
              center={mapCenter}
              zoom={mapZoom}
              minZoom={6.5}
              maxZoom={18}
              zoomControl={false}
              attributionControl={false}
              ref={setMapInstance}
              style={{ width: '100%', height: '100%', background: '#e2e8f0' }}
            >
              <TileLayer url={TILE_PROVIDERS[mapStyle].url} maxZoom={20} />

              {/* GeoJSON district polygon overlays for all 9 subdivisions */}
              {showZoneStructure && (
                <GeoJSON
                  data={bengaluruZonesData}
                  style={(feature) => ({
                    fillColor: feature.properties.fillColor || '#2563eb',
                    fillOpacity: 0.40,
                    color: feature.properties.color || '#1e3a8a',
                    weight: 2.5,
                    dashArray: '4, 4',
                    opacity: 0.9
                  })}
                />
              )}

              {/* District zone text labels at center of each polygon */}
              {showZoneStructure && bengaluruZonesData.features.map(f => (
                <Marker
                  key={f.properties.id}
                  position={f.properties.center}
                  icon={createZoneTextIcon(f.properties.name, f.properties.color)}
                  eventHandlers={{
                    click: () => {
                      const matchZone = BENGALURU_ZONES_DATA.find(z =>
                        z.name.toLowerCase().includes(f.properties.name.toLowerCase().split(' ')[0]) ||
                        f.properties.name.toLowerCase().includes(z.name.toLowerCase().split(' ')[0])
                      );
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

              {/* Subdivision station pins from Login page */}
              {BENGALURU_ZONES_DATA.map((stn, idx) => (
                <Marker
                  key={`bglr-stn-${idx}`}
                  position={stn.coords}
                  icon={createGooglePinIcon(stn.color)}
                  eventHandlers={{
                    click: () => setSelectedZone(stn)
                  }}
                >
                  <Popup>
                    <div style={{ fontWeight: 900, fontSize: '0.85rem', color: '#1e3a8a', display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <Building2 size={14} style={{ color: stn.color }} /> {stn.name} Command
                    </div>
                    <div style={{ fontSize: '0.68rem', color: '#2563eb', fontWeight: 800, marginTop: '2px' }}>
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

              {/* Crime hotspot circles */}
              {activeFilters.hotspots && BENGALURU_HOTSPOTS.map(spot => (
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

            {/* District Legend overlay */}
            {showZoneStructure && (
              <div
                style={{
                  position: 'absolute', bottom: '16px', right: '16px',
                  background: 'rgba(255, 255, 255, 0.95)',
                  backdropFilter: 'blur(8px)', padding: '10px 14px',
                  borderRadius: '10px', border: '2px solid #0f172a',
                  boxShadow: '0 8px 24px rgba(0,0,0,0.3)', zIndex: 999, minWidth: '190px'
                }}
              >
                <div style={{ fontSize: '0.72rem', fontWeight: 900, color: '#1e3a8a', borderBottom: '1px solid #cbd5e1', paddingBottom: '4px', marginBottom: '6px', letterSpacing: '0.5px', textTransform: 'uppercase' }}>
                  BENGALURU DIVISION LEGEND
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '4px 10px', fontSize: '0.62rem', fontWeight: 700, color: '#0f172a' }}>
                  {BENGALURU_ZONES_DATA.map((z, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <span style={{ width: 8, height: 8, background: z.color, borderRadius: 2 }}></span>
                      {z.name.toUpperCase().replace('KOLAR GOLD FIELDS (KGF)', 'KGF')}
                    </div>
                  ))}
                </div>
                <div style={{ fontSize: '0.58rem', color: '#64748b', marginTop: '6px', paddingTop: '4px', textAlign: 'center' }}>
                  District Boundary: Dashed line (----)
                </div>
              </div>
            )}
          </div>
        </div>

        {/* RIGHT COLUMN: Division Statistics Panel */}
        <div className="dashboard-panel">
          <DivisionStatisticsPanel
            divisionName="Bengaluru Division"
            overallStats={BENGALURU_OVERALL_STATS}
            selectedZoneData={selectedZone}
            onResetSelection={() => setSelectedZone(null)}
          />
        </div>

      </div>

      {/* Floating Chatbot */}
      <div className="floating-chatbot-trigger" onClick={() => setChatOpen(!chatOpen)}>
        <MessageSquare size={24} />
      </div>

      {chatOpen && (
        <div className="floating-chatbot-container">
          <div className="floating-chat-header" style={{ background: '#1d4ed8' }}>
            <h4>
              <img src="/ksp_police_logo.png" alt="Logo" style={{ width: 18, height: 18 }} />
              KSP Bengaluru Division Assistant
            </h4>
            <div className="floating-chat-close" onClick={() => setChatOpen(false)}>
              <X size={16} />
            </div>
          </div>
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
            <Chatbot onAddDocument={() => {}} divisionName="Bengaluru Division" />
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

export default BengaluruHeadDashboard;
