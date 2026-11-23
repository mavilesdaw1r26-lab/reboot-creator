import { useState } from 'react';
import { DEVICE_TYPES } from '../data/devices';
import StatusBadge from './StatusBadge';

export default function RegisterDeviceForm({ nextId, onRegisterDevice }) {
  const [selectedType, setSelectedType] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!selectedType) {
      setErrorMessage('Cal seleccionar un tipus de dispositiu.');
      setSuccessMessage('');
      return;
    }

    const newDevice = {
      id: nextId,
      type: selectedType,
      status: 'En prova',
    };

    onRegisterDevice(newDevice);
    setSuccessMessage(`Dispositiu ${nextId} registrat correctament.`);
    setSelectedType('');
    setErrorMessage('');
  };

  const handleTypeChange = (e) => {
    setSelectedType(e.target.value);
    if (errorMessage) {
      setErrorMessage('');
    }
    if (successMessage) {
      setSuccessMessage('');
    }
  };

  return (
    <section className="form-card" aria-labelledby="form-title">
      <div className="form-header">
        <div>
          <h2 id="form-title" className="form-title">
            Registrar un nou dispositiu
          </h2>
          <p className="form-subtitle">
            Omple les dades per afegir un equip a l'inventari
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="device-form" noValidate>
        <div className="form-grid">
          {/* Camp ID generat automàticament */}
          <div className="form-field">
            <label htmlFor="device-id-input" className="form-label">
              Identificador (ID)
            </label>
            <div className="input-with-tag">
              <input
                id="device-id-input"
                type="text"
                className="form-input form-input-readonly"
                value={nextId}
                readOnly
                aria-readonly="true"
              />
              <span className="field-hint-badge">Automàtic</span>
            </div>
            <span className="field-hint">Generat pel sistema</span>
          </div>

          {/* Camp Tipus de dispositiu */}
          <div className="form-field">
            <label htmlFor="device-type-select" className="form-label">
              Tipus de dispositiu <span className="required-star">*</span>
            </label>
            <select
              id="device-type-select"
              className={`form-select ${errorMessage ? 'input-error' : ''}`}
              value={selectedType}
              onChange={handleTypeChange}
              aria-describedby={errorMessage ? 'type-error-message' : undefined}
              aria-invalid={errorMessage ? 'true' : 'false'}
            >
              <option value="">-- Selecciona un tipus --</option>
              {DEVICE_TYPES.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
            {errorMessage ? (
              <span
                id="type-error-message"
                className="error-message"
                role="alert"
              >
                {errorMessage}
              </span>
            ) : (
              <span className="field-hint">
                Tria entre portàtil, mòbil o disc extern
              </span>
            )}
          </div>

          {/* Camp Estat inicial */}
          <div className="form-field">
            <label className="form-label">Estat inicial</label>
            <div className="status-fixed-display">
              <StatusBadge status="En prova" />
              <span className="status-fixed-note">Assignat per defecte</span>
            </div>
            <span className="field-hint">Tots els equips nous comencen en prova</span>
          </div>
        </div>

        {/* Missatge d'èxit */}
        {successMessage && (
          <div className="success-banner" role="status">
            <svg
              className="success-icon"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 20 20"
              fill="currentColor"
              aria-hidden="true"
            >
              <path
                fillRule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z"
                clipRule="evenodd"
              />
            </svg>
            <span>{successMessage}</span>
          </div>
        )}

        {/* Accions del formulari */}
        <div className="form-actions">
          <button type="submit" className="submit-button">
            <svg
              className="btn-icon"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 20 20"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M10.75 4.75a.75.75 0 00-1.5 0v4.5h-4.5a.75.75 0 000 1.5h4.5v4.5a.75.75 0 001.5 0v-4.5h4.5a.75.75 0 000-1.5h-4.5v-4.5z" />
            </svg>
            Registrar dispositiu
          </button>
        </div>
      </form>
    </section>
  );
}
