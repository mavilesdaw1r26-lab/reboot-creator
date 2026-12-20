import { useState, useMemo, useEffect } from 'react';
import {
  INITIAL_DEVICES,
  STATUS_OPTIONS,
  STATUS_META,
  STORAGE_KEY,
  generateNextId,
} from '../data/devices';
import provesData from '../data/proves.json';
import RegisterDeviceForm from './RegisterDeviceForm';
import DeviceLifeSheet from './DeviceLifeSheet';
import StatusBadge from './StatusBadge';

function DeviceIcon({ type }) {
  if (type === 'Mòbil') {
    return (
      <svg
        className="device-icon"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 20 20"
        fill="currentColor"
        aria-hidden="true"
      >
        <path
          fillRule="evenodd"
          d="M5 2a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V4a2 2 0 00-2-2H5zm5 14a1 1 0 100-2 1 1 0 000 2z"
          clipRule="evenodd"
        />
      </svg>
    );
  }

  if (type === 'Disc extern') {
    return (
      <svg
        className="device-icon"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 20 20"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M2 5a2 2 0 012-2h12a2 2 0 012 2v3a2 2 0 01-2 2H4a2 2 0 01-2-2V5zm0 7a2 2 0 012-2h12a2 2 0 012 2v3a2 2 0 01-2 2H4a2 2 0 01-2-2v-3z" />
      </svg>
    );
  }

  // Per defecte: Portàtil
  return (
    <svg
      className="device-icon"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 20 20"
      fill="currentColor"
      aria-hidden="true"
    >
      <path
        fillRule="evenodd"
        d="M2 4.25A2.25 2.25 0 014.25 2h11.5A2.25 2.25 0 0118 4.25v8.5A2.25 2.25 0 0115.75 15h-3.19l.94 2.155a.75.75 0 01-1.38.6l-.803-1.84h-2.634l-.803 1.84a.75.75 0 01-1.38-.6L7.44 15H4.25A2.25 2.25 0 012 12.75v-8.5zm2.25-.75a.75.75 0 00-.75.75v8.5c0 .414.336.75.75.75h11.5a.75.75 0 00.75-.75v-8.5a.75.75 0 00-.75-.75H4.25z"
        clipRule="evenodd"
      />
    </svg>
  );
}

export default function InventoryScreen() {
  const [devices, setDevices] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch (error) {
      console.error('Error al carregar de localStorage:', error);
    }
    return INITIAL_DEVICES;
  });

  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedDeviceId, setSelectedDeviceId] = useState(null);

  // Desa la llista a localStorage quan canvia
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(devices));
    } catch (error) {
      console.error('Error al desar a localStorage:', error);
    }
  }, [devices]);

  const nextId = useMemo(() => generateNextId(devices), [devices]);

  // Recompte de dispositius per cada estat
  const stats = useMemo(() => {
    return {
      total: devices.length,
      enProva: devices.filter((d) => d.status === 'En prova').length,
      apte: devices.filter((d) => d.status === 'Apte').length,
      diagnosi: devices.filter((d) => d.status === 'Diagnosi').length,
    };
  }, [devices]);

  const filteredDevices = useMemo(() => {
    return devices.filter((device) => {
      const matchesSearch =
        device.id.toLowerCase().includes(searchTerm.toLowerCase().trim()) ||
        device.type.toLowerCase().includes(searchTerm.toLowerCase().trim());
      const matchesStatus =
        statusFilter === 'all' || device.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [devices, searchTerm, statusFilter]);

  const unmatchedTests = useMemo(() => {
    const deviceIds = new Set(devices.map((device) => device.id));
    return provesData.filter((entry) => !deviceIds.has(entry.deviceId));
  }, [devices]);

  const handleRegisterDevice = (newDevice) => {
    setDevices((prevDevices) => [...prevDevices, newDevice]);
  };

  const handleStatusChange = (id, newStatus) => {
    setDevices((prevDevices) =>
      prevDevices.map((device) =>
        device.id === id ? { ...device, status: newStatus } : device
      )
    );
  };

  const resetFilters = () => {
    setSearchTerm('');
    setStatusFilter('all');
  };

  const selectedDevice = selectedDeviceId
    ? devices.find((device) => device.id === selectedDeviceId)
    : null;

  if (selectedDevice) {
    const deviceTests = provesData.filter(
      (entry) => entry.deviceId === selectedDevice.id
    );
    return (
      <DeviceLifeSheet
        device={selectedDevice}
        tests={deviceTests}
        onBack={() => setSelectedDeviceId(null)}
        onApplyResult={(result) => handleStatusChange(selectedDevice.id, result)}
      />
    );
  }

  return (
    <div className="inventory-container">
      {/* Capçalera principal */}
      <header className="inventory-header">
        <div className="header-brand">
          <div className="logo-badge" aria-hidden="true">RC</div>
          <div>
            <h1 className="header-title">REBOOT Creator</h1>
            <p className="header-subtitle">Inventari de dispositius</p>
          </div>
        </div>
        <div className="system-pill" title="Les dades es guarden al navegador mitjançant localStorage">
          <span className="live-dot"></span>
          Dades desades en local (localStorage)
        </div>
      </header>

      {/* Targetes de resum superior amb el recompte de cada estat */}
      <section className="metrics-grid" aria-label="Recompte de dispositius per estat">
        <div className="metric-card">
          <span className="metric-label">Total equips</span>
          <span className="metric-value">{stats.total}</span>
          <span className="metric-hint">Dispositius donats d'alta</span>
        </div>
        <div className="metric-card metric-warning">
          <span className="metric-label">En prova</span>
          <span className="metric-value">{stats.enProva}</span>
          <span className="metric-hint">Equips en fase de validació</span>
        </div>
        <div className="metric-card metric-success">
          <span className="metric-label">Apte</span>
          <span className="metric-value">{stats.apte}</span>
          <span className="metric-hint">Equips validats i a punt</span>
        </div>
        <div className="metric-card metric-diagnosis">
          <span className="metric-label">Diagnosi</span>
          <span className="metric-value">{stats.diagnosi}</span>
          <span className="metric-hint">Equips pendents de revisió</span>
        </div>
      </section>

      {/* Formulari per registrar un nou dispositiu */}
      <RegisterDeviceForm
        nextId={nextId}
        onRegisterDevice={handleRegisterDevice}
      />

      {/* Panell principal de la taula */}
      <main className="inventory-card">
        {/* Barra d'eines i filtres */}
        <div className="toolbar">
          <div className="search-group">
            <label htmlFor="search-input" className="sr-only">
              Cerca per identificador o tipus
            </label>
            <div className="input-with-icon">
              <svg
                className="search-icon"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 20 20"
                fill="currentColor"
                aria-hidden="true"
              >
                <path
                  fillRule="evenodd"
                  d="M9 3.5a5.5 5.5 0 100 11 5.5 5.5 0 000-11zM2 9a7 7 0 1112.452 4.391l3.328 3.329a.75.75 0 11-1.06 1.06l-3.329-3.328A7 7 0 012 9z"
                  clipRule="evenodd"
                />
              </svg>
              <input
                id="search-input"
                type="text"
                className="search-input"
                placeholder="Cerca per ID o tipus..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>

          <div className="filter-group">
            <label htmlFor="status-select" className="filter-label">
              Filtra per estat:
            </label>
            <select
              id="status-select"
              className="filter-select"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="all">Tots els estats</option>
              {STATUS_OPTIONS.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Taula de llistat de dispositius amb selector desplegable d'estat */}
        <div className="table-responsive">
          <table className="devices-table">
            <thead>
              <tr>
                <th scope="col" className="col-id">Identificador (ID)</th>
                <th scope="col" className="col-type">Tipus</th>
                <th scope="col" className="col-status">Estat (Desplegable)</th>
                <th scope="col" className="col-actions">Accions</th>
              </tr>
            </thead>
            <tbody>
              {filteredDevices.length > 0 ? (
                filteredDevices.map((device) => {
                  const statusMeta = STATUS_META[device.status] || { variant: 'default' };
                  return (
                    <tr key={device.id} className="device-row">
                      <td className="col-id">
                        <span className="device-id">{device.id}</span>
                      </td>
                      <td className="col-type">
                        <div className="device-type-cell">
                          <DeviceIcon type={device.type} />
                          <span>{device.type}</span>
                        </div>
                      </td>
                      <td className="col-status">
                        <div className="status-dropdown-wrapper">
                          <label
                            htmlFor={`device-status-${device.id}`}
                            className="sr-only"
                          >
                            Canvia l'estat del dispositiu {device.id}
                          </label>
                          <div className={`status-dropdown-container status-wrapper-${statusMeta.variant}`}>
                            <span className="status-select-dot" aria-hidden="true"></span>
                            <select
                              id={`device-status-${device.id}`}
                              className="status-dropdown-select"
                              value={device.status}
                              onChange={(e) => handleStatusChange(device.id, e.target.value)}
                              aria-label={`Canvia l'estat del dispositiu ${device.id}`}
                            >
                              {STATUS_OPTIONS.map((opt) => (
                                <option key={opt} value={opt}>
                                  {opt}
                                </option>
                              ))}
                            </select>
                            <svg
                              className="dropdown-chevron"
                              xmlns="http://www.w3.org/2000/svg"
                              viewBox="0 0 20 20"
                              fill="currentColor"
                              aria-hidden="true"
                            >
                              <path
                                fillRule="evenodd"
                                d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
                                clipRule="evenodd"
                              />
                            </svg>
                          </div>
                        </div>
                      </td>
                      <td className="col-actions">
                        <button
                          type="button"
                          className="life-sheet-button"
                          onClick={() => setSelectedDeviceId(device.id)}
                          aria-label={`Obre la fitxa de vida del dispositiu ${device.id}`}
                        >
                          Fitxa de vida
                        </button>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan={4} className="empty-state">
                    <p className="empty-title">No s'ha trobat cap dispositiu</p>
                    <p className="empty-description">
                      Cap equip coincideix amb els filtres aplicats.
                    </p>
                    <button
                      type="button"
                      className="reset-button"
                      onClick={resetFilters}
                    >
                      Neteja els filtres
                    </button>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Peu de la taula */}
        <footer className="table-footer">
          <span>
            Mostrant <strong>{filteredDevices.length}</strong> de{' '}
            <strong>{devices.length}</strong> dispositius
          </span>
          <span className="table-footer-note">
            Canvis desats immediatament a localStorage
          </span>
        </footer>
      </main>

      {/* Proves d'equips que no són a l'inventari */}
      {unmatchedTests.length > 0 && (
        <section
          className="inventory-card"
          aria-labelledby="unmatched-tests-heading"
        >
          <div className="life-sheet-tests-header">
            <h2 id="unmatched-tests-heading" className="section-title">
              Proves d'equips que no són a l'inventari
            </h2>
            <span className="system-pill">
              {unmatchedTests.length}{' '}
              {unmatchedTests.length === 1 ? 'prova' : 'proves'}
            </span>
          </div>
          <div className="table-responsive">
            <table className="devices-table tests-table">
              <thead>
                <tr>
                  <th scope="col">ID equip</th>
                  <th scope="col">Núm. prova</th>
                  <th scope="col">Temperatura màxima</th>
                  <th scope="col">Bateria</th>
                  <th scope="col">Resultat</th>
                  <th scope="col">Motius</th>
                </tr>
              </thead>
              <tbody>
                {unmatchedTests.map((entry) => (
                  <tr
                    key={`${entry.bench}-${entry.deviceId}-${entry.test}`}
                    className="device-row"
                  >
                    <td>
                      <span className="device-id">{entry.deviceId}</span>
                    </td>
                    <td>
                      <span className="test-number">#{entry.test}</span>
                      {entry.bench && (
                        <span className="test-bench-label">{entry.bench}</span>
                      )}
                    </td>
                    <td>
                      <span className="metric-inline">
                        {entry.maxTempC.toFixed(1)} &deg;C
                      </span>
                    </td>
                    <td>
                      <span className="metric-inline">{entry.batteryPct}%</span>
                    </td>
                    <td>
                      <StatusBadge status={entry.result} />
                    </td>
                    <td>
                      {entry.reasons && entry.reasons.length > 0 ? (
                        <ul className="reasons-list">
                          {entry.reasons.map((reason) => (
                            <li key={reason} className="reason-pill">
                              {reason}
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <span className="no-reasons">Cap motiu</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* Peu de pàgina global */}
      <footer className="app-footer">
        <p>REBOOT Creator &bull; Pantalla d'inventari &bull; Dades persistides a localStorage</p>
      </footer>
    </div>
  );
}
