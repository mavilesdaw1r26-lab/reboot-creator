import StatusBadge from './StatusBadge';

export default function DeviceLifeSheet({ device, tests, onBack, onApplyResult }) {
  const sortedTests = [...tests].sort((a, b) => b.test - a.test);
  const latestTest = sortedTests.length > 0 ? sortedTests[0] : null;
  const isStatusAlreadySame = latestTest
    ? device.status === latestTest.result
    : false;

  return (
    <div className="inventory-container">
      {/* Capçalera principal */}
      <header className="inventory-header">
        <div className="header-brand">
          <div className="logo-badge" aria-hidden="true">RC</div>
          <div>
            <h1 className="header-title">Fitxa de vida</h1>
            <p className="header-subtitle">
              REBOOT Creator &bull; Historial del dispositiu {device.id}
            </p>
          </div>
        </div>
        <button
          type="button"
          className="back-button"
          onClick={onBack}
        >
          <svg
            className="btn-icon"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 20 20"
            fill="currentColor"
            aria-hidden="true"
          >
            <path
              fillRule="evenodd"
              d="M17 10a.75.75 0 01-.75.75H5.612l4.158 3.96a.75.75 0 11-1.04 1.08l-5.5-5.25a.75.75 0 010-1.08l5.5-5.25a.75.75 0 111.04 1.08L5.612 9.25H16.25A.75.75 0 0117 10z"
              clipRule="evenodd"
            />
          </svg>
          Torna a l'inventari
        </button>
      </header>

      {/* Dades del dispositiu */}
      <section className="life-sheet-card" aria-labelledby="device-data-heading">
        <h2 id="device-data-heading" className="section-title">
          Dades del dispositiu
        </h2>
        <div className="device-details-grid">
          <div className="detail-item">
            <span className="detail-label">Identificador (ID)</span>
            <span className="device-id">{device.id}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Tipus</span>
            <span className="detail-value">{device.type}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Estat actual</span>
            <div>
              <StatusBadge status={device.status} />
            </div>
          </div>
        </div>

        {latestTest && (
          <div className="latest-test-bar" aria-live="polite">
            <div className="latest-test-info">
              <span className="detail-label">Resultat de l'última prova</span>
              <div className="latest-test-meta">
                <span className="test-number">#{latestTest.test}</span>
                <StatusBadge status={latestTest.result} />
                {isStatusAlreadySame && (
                  <span className="status-fixed-note">
                    L'estat actual ja coincideix amb aquest resultat
                  </span>
                )}
              </div>
            </div>
            <button
              type="button"
              className="apply-result-button"
              onClick={() => onApplyResult(latestTest.result)}
              disabled={isStatusAlreadySame}
            >
              Aplica el resultat
            </button>
          </div>
        )}
      </section>

      {/* Proves del banc de proves */}
      <main className="inventory-card" aria-labelledby="tests-heading">
        <div className="life-sheet-tests-header">
          <div>
            <h2 id="tests-heading" className="section-title">
              Proves del banc
            </h2>
            <p className="form-subtitle">
              Resultats ordenats de la més recent a la més antiga
            </p>
          </div>
          <span className="system-pill">
            {sortedTests.length}{' '}
            {sortedTests.length === 1 ? 'prova registrada' : 'proves registrades'}
          </span>
        </div>

        {sortedTests.length === 0 ? (
          <div className="empty-state">
            <p className="empty-title">Encara no té proves</p>
            <p className="empty-description">
              No hi ha cap resultat registrat al banc de proves per al dispositiu{' '}
              <strong>{device.id}</strong>.
            </p>
          </div>
        ) : (
          <div className="table-responsive">
            <table className="devices-table tests-table">
              <thead>
                <tr>
                  <th scope="col">Núm. prova</th>
                  <th scope="col">Temperatura màxima</th>
                  <th scope="col">Bateria</th>
                  <th scope="col">Resultat</th>
                  <th scope="col">Motius</th>
                </tr>
              </thead>
              <tbody>
                {sortedTests.map((entry) => (
                  <tr
                    key={`${entry.bench}-${entry.deviceId}-${entry.test}`}
                    className="device-row"
                  >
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
        )}
      </main>

      {/* Peu de pàgina global */}
      <footer className="app-footer">
        <p>REBOOT Creator &bull; Fitxa de vida del dispositiu</p>
      </footer>
    </div>
  );
}
