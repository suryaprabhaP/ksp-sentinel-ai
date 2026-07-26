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

const BELAGAVI_OVERALL_STATS = {
  totalCases: 214800,
  disposalRate: '88.7%',
  pendingCases: 24260,
  highThreatCases: 58600
};

const BELAGAVI_ZONES_DATA = [
  { name: 'Belagavi District', username: 'ksp.belagavi.dist', role: 'SHO - Police Inspector', coords: [15.8497, 74.4977], color: '#059669', cases: 38400, sector: 'Frontier Border Sector', disposalRate: '87.1%', pendingCases: 4950, highThreatCases: 6400, categories: [{ name: 'Cyber Crimes', cases: 6400, color: '#3b82f6' }, { name: 'Theft & Larceny', cases: 16800, color: '#10b981' }, { name: 'Robbery', cases: 5900, color: '#f59e0b' }, { name: 'Hurt', cases: 9300, color: '#8b5cf6' }] },
  { name: 'Bagalkote', username: 'ksp.bagalkote', role: 'SP Command Officer', coords: [16.1855, 75.6968], color: '#ec4899', cases: 22800, sector: 'Malaprabha Basin Sector', disposalRate: '86.4%', pendingCases: 3100, highThreatCases: 3800, categories: [{ name: 'Cyber Crimes', cases: 3800, color: '#3b82f6' }, { name: 'Theft & Larceny', cases: 9900, color: '#10b981' }, { name: 'Robbery', cases: 3800, color: '#f59e0b' }, { name: 'Hurt', cases: 5300, color: '#8b5cf6' }] },
  { name: 'Dharwad', username: 'ksp.dharwad', role: 'DySP / ACP Command', coords: [15.4589, 75.0078], color: '#7c3aed', cases: 44800, sector: 'Education & Twin City', disposalRate: '91.4%', pendingCases: 3855, highThreatCases: 14200, categories: [{ name: 'Cyber Crimes', cases: 14200, color: '#3b82f6' }, { name: 'Theft & Larceny', cases: 16900, color: '#10b981' }, { name: 'Robbery', cases: 6100, color: '#f59e0b' }, { name: 'Hurt', cases: 7600, color: '#8b5cf6' }] },
  { name: 'Gadag', username: 'ksp.gadag', role: 'PSI Sub-Inspector', coords: [15.4317, 75.6355], color: '#eab308', cases: 18540, sector: 'Print & Wind Sector', disposalRate: '86.8%', pendingCases: 2410, highThreatCases: 3200, categories: [{ name: 'Cyber Crimes', cases: 3200, color: '#3b82f6' }, { name: 'Theft & Larceny', cases: 8900, color: '#10b981' }, { name: 'Robbery', cases: 2800, color: '#f59e0b' }, { name: 'Hurt', cases: 3640, color: '#8b5cf6' }] },
  { name: 'Haveri', username: 'ksp.haveri', role: 'SP Command Officer', coords: [14.7937, 75.4014], color: '#0284c7', cases: 16210, sector: 'Cardamom City Sector', disposalRate: '87.5%', pendingCases: 2100, highThreatCases: 2800, categories: [{ name: 'Cyber Crimes', cases: 2800, color: '#3b82f6' }, { name: 'Theft & Larceny', cases: 7400, color: '#10b981' }, { name: 'Robbery', cases: 2400, color: '#f59e0b' }, { name: 'Hurt', cases: 3610, color: '#8b5cf6' }] },
  { name: 'Uttara Kannada', username: 'ksp.uttara.kannada', role: 'Circle Inspector (CPI)', coords: [14.8184, 74.1354], color: '#10b981', cases: 19100, sector: 'Coastal Karwar Sector', disposalRate: '89.9%', pendingCases: 1930, highThreatCases: 3100, categories: [{ name: 'Cyber Crimes', cases: 3100, color: '#3b82f6' }, { name: 'Theft & Larceny', cases: 8400, color: '#10b981' }, { name: 'Robbery', cases: 2800, color: '#f59e0b' }, { name: 'Hurt', cases: 4800, color: '#8b5cf6' }] },
  { name: 'Vijayapura', username: 'ksp.vijayapura', role: 'SP Command Officer', coords: [16.8302, 75.7100], color: '#f97316', cases: 26400, sector: 'Gol Gumbaz Heritage', disposalRate: '85.9%', pendingCases: 3720, highThreatCases: 4200, categories: [{ name: 'Cyber Crimes', cases: 4200, color: '#3b82f6' }, { name: 'Theft & Larceny', cases: 11100, color: '#10b981' }, { name: 'Robbery', cases: 4200, color: '#f59e0b' }, { name: 'Hurt', cases: 6900, color: '#8b5cf6' }] }
];

import belagaviZonesData from '../data/belagavi_zones.json';

const BELAGAVI_CENTER = [15.8500, 75.1000];

const BELAGAVI_HOTSPOTS = [
  { id: 'blg_h1', coords: [15.8497, 74.4977], radius: 500, color: '#059669', label: 'Belagavi Industrial Border Patrol' },
  { id: 'blg_h2', coords: [15.4589, 75.0078], radius: 450, color: '#7c3aed', label: 'Hubli-Dharwad Commercial Beat' },
  { id: 'blg_h3', coords: [16.8302, 75.7100], radius: 600, color: '#f97316', label: 'Vijayapura Heritage Transit Sector' }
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

function BelagaviHeadDashboard({ currentUser, onLogout }) {
  const isHead = currentUser?.username === 'ksp.belagavi.head' || currentUser?.unitName?.includes('Division Head');

  const userUnitZone = BELAGAVI_ZONES_DATA.find(z =>
    (currentUser?.username && z.username === currentUser.username) ||
    (currentUser?.unitName && z.name.toLowerCase() === (currentUser.unitName || '').toLowerCase()) ||
    (currentUser?.unitName && (currentUser.unitName || '').toLowerCase().includes(z.name.toLowerCase()))
  ) || BELAGAVI_ZONES_DATA[0];

  const [panicActive, setPanicActive] = useState(false);
  const [leftTab, setLeftTab] = useState('insights');
  const [chatOpen, setChatOpen] = useState(false);
  const [selectedZone, setSelectedZone] = useState(() => isHead ? null : userUnitZone);
  const [mapStyle, setMapStyle] = useState('google_street');
  const [showZoneStructure, setShowZoneStructure] = useState(true);
  const [markers, setMarkers] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [mapCenter] = useState(BELAGAVI_CENTER);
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
          const belagaviDistricts = ['belagavi', 'dharwad', 'bagalkote', 'gadag', 'haveri', 'karwar', 'uttara', 'vijayapura'];
          const filtered = data.markers.filter(m =>
            belagaviDistricts.some(d => m.district.toLowerCase().includes(d) || m.title.toLowerCase().includes(d))
          );
          setMarkers(filtered.length > 0 ? filtered : data.markers);
        }
      })
      .catch(err => console.error('Error fetching Belagavi markers:', err));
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

  const resetBelagaviHeadMap = () => {
    if (mapInstance) {
      if (isHead) {
        mapInstance.flyTo(BELAGAVI_CENTER, 8.0);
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
      <header style={{ borderBottom: '2px solid #059669', background: 'rgba(255,255,255,0.95)' }}>
        <div className="header-logo">
          <img src="/ksp_police_logo.png" alt="KSP Crest" className="logo-image" />
          <div className="header-title">
            <h1 style={{ background: 'linear-gradient(to right, #047857, #059669)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              {isHead ? 'BELAGAVI DIVISION HEADQUARTERS COMMAND' : `${userUnitZone.name.toUpperCase()} POLICE STATION COMMAND`}
            </h1>
            <p style={{ color: '#059669', fontWeight: 700 }}>
              KARNATAKA STATE POLICE • {isHead ? 'IGP / ADGP EXCLUSIVE DIVISIONAL CONSOLE' : `${userUnitZone.sector.toUpperCase()} • STATION UNIT RESTRICTED ACCESS`}
            </p>
          </div>
        </div>

        <div className="header-controls">
          <button
            onClick={() => setShowComplaintPortal(true)}
            style={{
              background: '#ecfdf5', color: '#047857', border: '1.5px solid #a7f3d0',
              padding: '6px 12px', borderRadius: '8px', fontWeight: 800, fontSize: '0.72rem',
              cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '5px'
            }}
            title="Open Citizen e-Complaint / FIR Registration Wizard"
          >
            <PlusCircle size={14} style={{ color: '#059669' }} /> File e-Complaint
          </button>

          <button
            onClick={() => setShowComplaintLogs(true)}
            style={{
              background: '#059669', color: 'white', border: 'none',
              padding: '6px 12px', borderRadius: '8px', fontWeight: 800, fontSize: '0.72rem',
              cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '5px',
              boxShadow: '0 2px 8px rgba(5,150,105,0.25)'
            }}
            title={isHead ? "View all registered complaints across Belagavi division" : `View registered complaints for ${userUnitZone.name} Police Station`}
          >
            <FolderKanban size={14} /> Registered Complaints
          </button>

          <div style={{
            display: 'flex', alignItems: 'center', gap: '10px',
            padding: '6px 14px', borderRadius: '8px',
            background: isHead ? 'linear-gradient(135deg, rgba(5,150,105,0.1), rgba(4,120,87,0.15))' : 'linear-gradient(135deg, rgba(5,150,105,0.1), rgba(4,120,87,0.15))',
            border: '1px solid #059669'
          }}>
            {isHead ? <Crown size={16} style={{ color: '#d97706' }} /> : <Building2 size={16} style={{ color: '#059669' }} />}
            <div style={{ display: 'flex', flexDirection: 'column', textAlign: 'left' }}>
              <span style={{ fontSize: '0.78rem', fontWeight: 800, color: '#064e3b', lineHeight: 1.1 }}>
                {isHead ? '👑 Belagavi Division Head (IGP)' : `🔒 ${userUnitZone.name} Station Unit`}
              </span>
              <span style={{ fontSize: '0.62rem', color: '#059669', fontWeight: 700 }}>
                {currentUser?.username || 'ksp.belagavi.head'} • {isHead ? 'All 7 Belagavi Units Active' : 'Restricted Station Access'}
              </span>
            </div>
            <button
              onClick={onLogout}
              style={{
                display: 'flex', alignItems: 'center', gap: '4px',
                fontSize: '0.68rem', background: '#059669', color: 'white',
                border: 'none', padding: '4px 10px', borderRadius: '6px',
                fontWeight: 700, cursor: 'pointer', marginLeft: '6px'
              }}
            >
              <LogOut size={12} /> Log Out
            </button>
          </div>

          <div className="status-container" style={{ background: '#ecfdf5', border: '1px solid #a7f3d0' }}>
            <div className="status-dot" style={{ background: '#059669' }}></div>
            <span style={{ color: '#047857', fontWeight: 700 }}>{isHead ? 'Belagavi Division Secure' : `${userUnitZone.name} Unit Active`}</span>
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
                borderBottom: leftTab === 'insights' ? '2px solid #059669' : '2px solid transparent',
                color: leftTab === 'insights' ? '#059669' : 'var(--text-secondary)',
                fontWeight: 700, fontSize: '0.78rem', cursor: 'pointer',
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px'
              }}
            >
              <BarChart2 size={14} /> {isHead ? 'Belagavi Division Analytics' : `${userUnitZone.name} Station Analytics`}
            </button>
            <button
              onClick={() => setLeftTab('social')}
              style={{
                flex: 1, padding: '12px', border: 'none',
                background: leftTab === 'social' ? 'rgba(255,255,255,0.9)' : 'transparent',
                borderBottom: leftTab === 'social' ? '2px solid #059669' : '2px solid transparent',
                color: leftTab === 'social' ? '#059669' : 'var(--text-secondary)',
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
                  background: (isHead && selectedZone) ? 'linear-gradient(135deg, #475569 0%, #334155 100%)' : 'linear-gradient(135deg, #047857 0%, #059669 100%)',
                  padding: '16px', borderRadius: '12px', color: 'white',
                  marginBottom: '16px', boxShadow: '0 4px 14px rgba(5,150,105,0.25)',
                  cursor: isHead ? 'pointer' : 'default', transition: 'all 0.2s',
                  opacity: (!isHead) ? 0.85 : 1
                }}
                title={isHead ? "Click to view Overall Division Statistics" : `Station Level Access: Restricted to ${userUnitZone.name}`}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
                  <span style={{ fontSize: '0.68rem', fontWeight: 800, background: 'rgba(255,255,255,0.2)', padding: '2px 8px', borderRadius: '4px', textTransform: 'uppercase' }}>
                    {isHead ? (selectedZone ? 'Click for Overall Division View' : 'Northern Frontier Summary (Active)') : `🔒 ${userUnitZone.name} Unit Lock`}
                  </span>
                  <Crown size={18} style={{ color: '#fef08a' }} />
                </div>
                <div style={{ fontSize: '1.6rem', fontWeight: 900, fontFamily: 'Outfit, sans-serif' }}>
                  {isHead ? '166,150' : userUnitZone.cases.toLocaleString()} <span style={{ fontSize: '0.8rem', fontWeight: 500, opacity: 0.9 }}>Cases Sourced</span>
                </div>
                <div style={{ fontSize: '0.72rem', marginTop: '4px', opacity: 0.95 }}>
                  {isHead ? 'Managing 7 Frontier Units: Click any district below to inspect its dataset statistics' : `Viewing ${userUnitZone.name} Unit dataset • Other 6 division stations locked`}
                </div>
              </div>

              <div style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span>BELAGAVI DIVISION SECTOR STRUCTURE:</span>
                <span style={{ fontSize: '0.65rem', color: isHead ? '#059669' : '#dc2626' }}>
                  {isHead ? 'Click zone for dataset stats' : `🔒 Locked to ${userUnitZone.name}`}
                </span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                {BELAGAVI_ZONES_DATA.map((item, idx) => {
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
                        background: isSelected ? '#ecfdf5' : (isAllowed ? '#ffffff' : '#f8fafc'),
                        padding: '10px 12px', borderRadius: '10px',
                        borderLeft: `5px solid ${isAllowed ? item.color : '#cbd5e1'}`,
                        borderTop: isSelected ? '1.5px solid #059669' : '1px solid #e2e8f0',
                        borderRight: isSelected ? '1.5px solid #059669' : '1px solid #e2e8f0',
                        borderBottom: isSelected ? '1.5px solid #059669' : '1px solid #e2e8f0',
                        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                        cursor: isAllowed ? 'pointer' : 'not-allowed',
                        opacity: isAllowed ? 1 : 0.55,
                        transition: 'all 0.2s',
                        boxShadow: isSelected ? '0 4px 12px rgba(5,150,105,0.15)' : 'none',
                        transform: isSelected ? 'translateX(2px)' : 'none'
                      }}
                      title={isAllowed ? `Click to view exact dataset statistics for ${item.name}` : `Access Restricted: Locked to ${userUnitZone.name} Station`}
                    >
                      <div>
                        <div style={{ fontSize: '0.76rem', fontWeight: 800, color: isSelected ? '#047857' : (isAllowed ? '#0f172a' : '#64748b') }}>
                          {!isAllowed && '🔒 '}{item.name}
                        </div>
                        <div style={{ fontSize: '0.65rem', color: isAllowed ? 'var(--text-secondary)' : '#94a3b8' }}>
                          {item.sector} • {isAllowed ? `${item.cases.toLocaleString()} cases` : 'Restricted Data'}
                        </div>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                        {isSelected && <span style={{ fontSize: '0.6rem', background: '#059669', color: 'white', padding: '1px 6px', borderRadius: '4px', fontWeight: 800 }}>ACTIVE STATS</span>}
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
                placeholder="Search Belagavi Division sectors (e.g., Belagavi, Hubli, Karwar)..." 
                value={searchQuery}
                onChange={handleSearch}
              />
            </div>
            <div className="chips-scroll">
              <div 
                className={`filter-chip ${showZoneStructure ? 'active' : ''}`}
                onClick={() => setShowZoneStructure(!showZoneStructure)}
                style={{ background: showZoneStructure ? '#059669' : 'white', color: showZoneStructure ? 'white' : '#1e293b', fontWeight: 800 }}
                title="Toggle Belagavi Colored Sector Map Structure Overlay"
              >
                <LayoutGrid size={12} /> Belagavi 7 Sector Map Structure
              </div>

              <div style={{ display: 'flex', gap: '4px', background: '#ffffff', padding: '2px', borderRadius: '8px', border: '1px solid #cbd5e1' }}>
                <button 
                  onClick={handleZoomIn}
                  style={{ background: '#f1f5f9', border: 'none', borderRadius: '6px', padding: '4px 8px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '2px', fontWeight: 800, fontSize: '0.72rem', color: '#059669' }}
                  title="Zoom In (+)"
                >
                  <ZoomIn size={14} /> Zoom +
                </button>
                <button 
                  onClick={handleZoomOut}
                  style={{ background: '#f1f5f9', border: 'none', borderRadius: '6px', padding: '4px 8px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '2px', fontWeight: 800, fontSize: '0.72rem', color: '#059669' }}
                  title="Zoom Out (-)"
                >
                  <ZoomOut size={14} /> Zoom -
                </button>
                <button 
                  onClick={resetBelagaviHeadMap}
                  style={{ background: '#059669', color: 'white', border: 'none', borderRadius: '6px', padding: '4px 10px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px', fontWeight: 800, fontSize: '0.72rem' }}
                  title="Reset Camera View to Belagavi Division"
                >
                  <RefreshCw size={12} /> Reset View
                </button>
              </div>

              <div className="filter-chip" onClick={() => setMapStyle('google_street')} style={{ background: mapStyle === 'google_street' ? '#059669' : 'white', color: mapStyle === 'google_street' ? 'white' : '#1e293b' }}>
                <Globe size={12} /> Google Street
              </div>
              <div className="filter-chip" onClick={() => setMapStyle('google_satellite')} style={{ background: mapStyle === 'google_satellite' ? '#059669' : 'white', color: mapStyle === 'google_satellite' ? 'white' : '#1e293b' }}>
                <Layers size={12} /> Satellite
              </div>
              <div className="filter-chip" onClick={() => setMapStyle('dark_tactical')} style={{ background: mapStyle === 'dark_tactical' ? '#059669' : 'white', color: mapStyle === 'dark_tactical' ? 'white' : '#1e293b' }}>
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
                  data={belagaviZonesData}
                  style={(feature) => ({
                    fillColor: feature.properties.fillColor || '#059669',
                    fillOpacity: 0.4,
                    color: feature.properties.color || '#047857',
                    weight: 2.5,
                    dashArray: '4, 4',
                    opacity: 0.9
                  })}
                />
              )}

              {showZoneStructure && belagaviZonesData.features.map(f => (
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
                      Belagavi Division Northern Frontier Sector
                    </div>
                  </Popup>
                </Marker>
              ))}

              {/* EXACT SUBDIVISION / POLICE STATION PINS FROM LOGIN PAGE */}
              {BELAGAVI_ZONES_DATA.map((stn, idx) => (
                <Marker
                  key={`blg-stn-${idx}`}
                  position={stn.coords}
                  icon={createGooglePinIcon(stn.color)}
                  eventHandlers={{
                    click: () => setSelectedZone(stn)
                  }}
                >
                  <Popup>
                    <div style={{ fontWeight: 900, fontSize: '0.85rem', color: '#047857', display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <Building2 size={14} style={{ color: stn.color }} /> {stn.name} Command
                    </div>
                    <div style={{ fontSize: '0.68rem', color: '#059669', fontWeight: 800, marginTop: '2px' }}>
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

              {activeFilters.hotspots && BELAGAVI_HOTSPOTS.map(spot => (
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
                <div style={{ fontSize: '0.72rem', fontWeight: 900, color: '#047857', borderBottom: '1px solid #cbd5e1', paddingBottom: '4px', marginBottom: '6px', letterSpacing: '0.5px', textTransform: 'uppercase' }}>
                  BELAGAVI DIVISION LEGEND
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '4px 10px', fontSize: '0.62rem', fontWeight: 700, color: '#0f172a' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><span style={{ width: 8, height: 8, background: '#059669', borderRadius: 2 }}></span> BELAGAVI CITY</div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><span style={{ width: 8, height: 8, background: '#0284c7', borderRadius: 2 }}></span> BELAGAVI DIST</div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><span style={{ width: 8, height: 8, background: '#7c3aed', borderRadius: 2 }}></span> DHARWAD</div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><span style={{ width: 8, height: 8, background: '#eab308', borderRadius: 2 }}></span> HUBBALLI-DHARWAD</div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><span style={{ width: 8, height: 8, background: '#f97316', borderRadius: 2 }}></span> VIJAYAPURA</div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><span style={{ width: 8, height: 8, background: '#ec4899', borderRadius: 2 }}></span> BAGALKOTE</div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><span style={{ width: 8, height: 8, background: '#10b981', borderRadius: 2 }}></span> UTTARA KANNADA</div>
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
            divisionName="Belagavi Division" 
            overallStats={BELAGAVI_OVERALL_STATS} 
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
          <div className="floating-chat-header" style={{ background: '#047857' }}>
            <h4>
              <img src="/ksp_police_logo.png" alt="Logo" style={{ width: 18, height: 18 }} />
              KSP Belagavi Division Assistant
            </h4>
            <div className="floating-chat-close" onClick={() => setChatOpen(false)}>
              <X size={16} />
            </div>
          </div>
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
            <Chatbot onAddDocument={() => {}} divisionName="Belagavi Division" />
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

export default BelagaviHeadDashboard;
