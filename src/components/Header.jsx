import React from 'react';
import { RotateCcw } from 'lucide-react';

export function Header({ 
  onReset, 
  onOpenEmergency, 
  onOpenMethodology, 
  theme, 
  toggleTheme,
  inAssessment 
}) {
  return (
    <header className="site-header">
      <div className="header-inner">
        {/* Çatallanan / Örtüşen Minimal Logo Mark */}
        <div className="brand-mark" onClick={onReset} title="Ana Sayfaya Dön" role="button" tabIndex={0}>
          <div className="brand-bifurcation-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="9" cy="12" r="6" stroke="currentColor" strokeWidth="1.5" strokeOpacity="0.6" />
              <circle cx="15" cy="12" r="6" stroke="currentColor" strokeWidth="1.5" strokeOpacity="0.6" />
              <path d="M12 7.5 C13 9 13.5 10.5 13.5 12 C13.5 13.5 13 15 12 16.5 C11 15 10.5 13.5 10.5 12 C10.5 10.5 11 9 12 7.5 Z" fill="var(--color-accent)" />
            </svg>
          </div>
          <div className="brand-text-block">
            <span className="brand-title">MindSpectrum</span>
            <span className="brand-subtitle">Klinik Ön Tarama & Ayırıcı Tanı</span>
          </div>
        </div>

        {/* 3. Üst Menü: Düz, şeffaf, hover'da altı çizili ikincil navigasyon */}
        <div className="header-actions">
          <button 
            type="button" 
            className="nav-text-link" 
            onClick={onOpenMethodology}
          >
            Metodoloji
          </button>

          <button 
            type="button" 
            className="nav-crisis-link" 
            onClick={onOpenEmergency}
          >
            Kriz Destek
          </button>

          <button 
            type="button" 
            className="theme-minimal-toggle" 
            onClick={toggleTheme}
            title={theme === 'dark' ? 'Açık Mod' : 'Koyu Mod'}
            aria-label="Temayı Değiştir"
          >
            [{theme === 'dark' ? 'AÇIK' : 'KOYU'}]
          </button>

          {inAssessment && (
            <button 
              type="button" 
              className="nav-text-link" 
              onClick={onReset}
              title="Testi Baştan Başlat"
              style={{ display: 'inline-flex', alignItems: 'center' }}
            >
              <RotateCcw size={13} />
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
