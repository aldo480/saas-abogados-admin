import React, { useState, useRef, useEffect } from 'react';
import styles from './FormIA.module.scss';

interface Industry {
  id: string;
  name: string;
}

interface IndustrySelectProps {
  industries: Industry[];
  value?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  allowCustom?: boolean;
}

const IndustrySelect: React.FC<IndustrySelectProps> = ({
  industries,
  value = '',
  onChange,
  placeholder = 'Buscar industria o escribir nueva...',
  allowCustom = true
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [filteredIndustries, setFilteredIndustries] = useState<Industry[]>(industries);
  const [selectedValue, setSelectedValue] = useState(value);
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Filtrar industrias basado en el término de búsqueda
  useEffect(() => {
    if (searchTerm.trim() === '') {
      setFilteredIndustries(industries);
    } else {
      const filtered = industries.filter(industry =>
        industry.name.toLowerCase().startsWith(searchTerm.toLowerCase())
      );
      setFilteredIndustries(filtered);
    }
  }, [searchTerm, industries]);

  // Cerrar dropdown al hacer clic fuera
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    setSearchTerm(newValue);
    setSelectedValue(newValue);
    setIsOpen(true);
    
    if (onChange) {
      onChange(newValue);
    }
  };

  const handleSelectIndustry = (industry: Industry) => {
    setSelectedValue(industry.name);
    setSearchTerm(industry.name);
    setIsOpen(false);
    
    if (onChange) {
      onChange(industry.name);
    }
    
    // Enfocar el input después de seleccionar
    setTimeout(() => {
      inputRef.current?.focus();
    }, 0);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Escape') {
      setIsOpen(false);
    } else if (e.key === 'Enter' && searchTerm.trim() && allowCustom) {
      // Permitir entrada personalizada al presionar Enter
      setIsOpen(false);
      if (onChange) {
        onChange(searchTerm);
      }
    } else if (e.key === 'ArrowDown' && !isOpen) {
      setIsOpen(true);
    }
  };

  const handleInputFocus = () => {
    setIsOpen(true);
    if (!searchTerm) {
      setFilteredIndustries(industries);
    }
  };

  const clearSelection = () => {
    setSelectedValue('');
    setSearchTerm('');
    setIsOpen(false);
    if (onChange) {
      onChange('');
    }
    inputRef.current?.focus();
  };

  return (
    <div className={styles.industrySelectContainer} ref={containerRef}>
      <div className={styles.selectWrapper}>
        <input
          ref={inputRef}
          type="text"
          value={selectedValue}
          onChange={handleInputChange}
          onFocus={handleInputFocus}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          className={styles.selectInput}
          aria-expanded={isOpen}
          aria-haspopup="listbox"
          aria-controls="industry-listbox"
        />
        
        {selectedValue && (
          <button
            type="button"
            className={styles.clearButton}
            onClick={clearSelection}
            aria-label="Limpiar selección"
          >
            ×
          </button>
        )}
        
        <button
          type="button"
          className={styles.dropdownButton}
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Abrir lista de industrias"
        >
          ▼
        </button>
      </div>

      {isOpen && (
        <div className={styles.dropdownMenu} role="listbox" id="industry-listbox">
          {filteredIndustries.length > 0 ? (
            <ul className={styles.industryList}>
              {filteredIndustries.map((industry) => (
                <li
                  key={industry.id}
                  className={`${styles.industryItem} ${
                    selectedValue === industry.name ? styles.selected : ''
                  }`}
                  onClick={() => handleSelectIndustry(industry)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      handleSelectIndustry(industry);
                    }
                  }}
                  role="option"
                  aria-selected={selectedValue === industry.name}
                  tabIndex={0}
                >
                  {industry.name}
                </li>
              ))}
            </ul>
          ) : (
            <div className={styles.noResults}>
              {allowCustom ? (
                <>
                  <p className={styles.noMatchText}>No se encontraron coincidencias</p>
                  <button
                    type="button"
                    className="use-custom-button"
                    onClick={() => {
                      if (searchTerm.trim()) {
                        handleSelectIndustry({
                          id: 'custom',
                          name: searchTerm
                        });
                      }
                    }}
                  >
                    Usar "{searchTerm}"
                  </button>
                </>
              ) : (
                <p className={styles.noMatchText}>No hay industrias que coincidan con "{searchTerm}"</p>
              )}
            </div>
          )}
          
          {allowCustom && searchTerm.trim() && !filteredIndustries.some(i => i.name === searchTerm) && (
            <div className={styles.customOption}>
              <div className={styles.customOptionSeparator}>O crear nueva:</div>
              <button
                type="button"
                className={styles.customOptionButton}
                onClick={() => handleSelectIndustry({
                  id: 'custom',
                  name: searchTerm
                })}
              >
                "{searchTerm}"
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default IndustrySelect;