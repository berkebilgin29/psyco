import React from 'react';
import { GitCompare, Sparkles, AlertCircle } from 'lucide-react';

export function AdaptiveTracker({ 
  currentPhase, 
  currentIndex, 
  totalCount, 
  activeBranchesCount,
  branchReason 
}) {
  const progressPercent = Math.round(((currentIndex + 1) / totalCount) * 100);

  return (
    <div className="assessment-header-bar">
      {/* Aşama & Soru Sayacı */}
      <div className="progress-info-row">
        <span className="phase-indicator">
          {currentPhase === 1 ? 'Aşama 1 — Genel Triyaj & Çatı Tarama' : 'Aşama 2 — Ayırıcı Tanı & Derinleşme'}
        </span>

        <span className="step-counter">
          Soru {currentIndex + 1} / {totalCount}
        </span>
      </div>

      {/* İnce Organik İlerleme Çubuğu */}
      <div className="progress-track">
        <div 
          className="progress-fill" 
          style={{ width: `${progressPercent}%` }} 
          role="progressbar" 
          aria-valuenow={progressPercent} 
          aria-valuemin="0" 
          aria-valuemax="100" 
        />
      </div>

      {/* Aşama 2: Ayırıcı Tanı Sinyal Kartı */}
      {currentPhase === 2 && (
        <div className="differential-signal-card" style={{ marginTop: '20px' }}>
          <GitCompare size={18} strokeWidth={1.5} style={{ color: 'var(--accent-amber)', flexShrink: 0, marginTop: '2px' }} />
          <div>
            <div className="signal-title">
              Ayırıcı Tanı Protokolü Devrede
            </div>
            <div className="signal-text">
              {branchReason ? (
                `İlk aşamadaki yanıtlarınız doğrultusunda: ${branchReason}. Şimdi kökeni netleştiren özel sorular yöneltilmektedir.`
              ) : (
                'Verdiğiniz yanıtlar örtüşen belirti kümelerine işaret ediyor. Şimdi bu durumları ayıran hedefe yönelik senaryolar sorulacaktır.'
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
