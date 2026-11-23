import { useState, useMemo } from 'react';
import { INITIAL_DEVICES, generateNextId } from '../data/devices';
import StatusBadge from './StatusBadge';
import RegisterDeviceForm from './RegisterDeviceForm';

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
  const [devices, setDevices] = useState(INITIAL_DEVICES);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const nextId = useMemo(() => generateNextId(devices), [devices]);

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

  const handleRegisterDevice = (newDevice) => {
    setDevices((prevDevices) => [...prevDevices, newDevice]);
  };

  const resetFilters = () => {
    setSearchTerm('');
    setStatusFilter('all');
  };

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
        <div className="system-pill" title="Aplicació autònoma sense base de dades">
          <span className="live-dot"></span>
          Dades locals en memòria
        </div>
      </header>

      {/* Targetes de resum / Mètriques */}
      <section className="metrics-grid" aria-label="Mètriques de l'inventari">
        <div className="metric-card">
          <span className="metric-label">Total equips</span>
          <span className="metric-value">{stats.total}</span>
          <span className="metric-hint">Dispositius donats d'alta</span>
        </div>
        <div className="metric-card metric-warning">
          <span className="metric-label">En prova</span>
          <span className="metric-value">{stats.enProva}</span>
          <span className="metric-hint">Validació en curs</span>
        </div>
        <div className="metric-card metric-success">
          <span className="metric-label">Apte</span>
          <span className="metric-value">{stats.apte}</span>
          <span className="metric-hint">A punt per utilitzar</span>
        </div>
        <div className="metric-card metric-diagnosis">
          <span className="metric-label">Diagnosi</span>
          <span className="metric-value">{stats.diagnosi}</span>
          <span className="metric-hint">Pendent de valoració</span>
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
              Estat:
            </label>
            <select
              id="status-select"
              className="filter-select"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="all">Tots els estats</option>
              <option value="En prova">En prova</option>
              <option value="Apte">Apte</option>
              <option value="Diagnosi">Diagnosi</option>
            </select>
          </div>
        </div>

        {/* Taula de llistat de dispositius */}
        <div className="table-responsive">
          <table className="devices-table">
            <thead>
              <tr>
                <th scope="col" className="col-id">Identificador (ID)</th>
                <th scope="col" className="col-type">Tipus</th>
                <th scope="col" className="col-status">Estat</th>
              </tr>
            </thead>
            <tbody>
              {filteredDevices.length > 0 ? (
                filteredDevices.map((device) => (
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
                      <StatusBadge status={device.status} />
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={3} className="empty-state">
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
            Inventari actualitzat automàticament
          </span>
        </footer>
      </main>

      {/* Peu de pàgina global */}
      <footer className="app-footer">
        <p>REBOOT Creator &bull; Pantalla d'inventari &bull; Sense backend ni base de dades</p>
      </footer>
    </div>
  );
}
