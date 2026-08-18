import React from 'react';
import { triggerHaptic } from '../utils/haptics';

export function QuestionCard({
  question,
  currentAnswer,
  onSelectOption,
  currentPhase,
  currentIndex,
  totalCount,
  branchReason,
  onNext,
  onBack
}) {
  if (!question) return null;

  const isDifferentialPhase = question.phase === 2;
  const progressPercent = Math.round(((currentIndex + 1) / totalCount) * 100);
  const isLast = currentIndex === totalCount - 1;

  const handleOptionClick = (opt) => {
    triggerHaptic('light');
    onSelectOption(opt);
  };

  const handleNextClick = () => {
    triggerHaptic(isLast ? 'success' : 'medium');
    onNext();
  };

  const handleBackClick = () => {
    triggerHaptic('light');
    onBack();
  };

  return (
    <div className="focus-question-container">
      {/* 1. & 4. İlerleme & Aşama Göstergesi */}
      <div className="focus-progress-meta">
        <span className="focus-phase-title">
          {isDifferentialPhase ? 'FAZ 02 — AYIRICI TANI & DERİNLEŞME' : 'FAZ 01 — GENEL TRİYAJ & ÇATI TARAMA'}
        </span>
        <span className="focus-step-count">
          {currentIndex + 1} / {totalCount}
        </span>
      </div>

      {/* 4. Gerçek İlerleme Çubuğu (FAZ 01 altında senkron progress bar) */}
      <div className="focus-progress-bar-track">
        <div 
          className="focus-progress-bar-fill" 
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      {/* Aşama 2: Ayırıcı Tanı Bildirim Şeridi */}
      {isDifferentialPhase && (
        <div className="focus-differential-card">
          <div className="focus-diff-title">
            Ayırıcı Tanı Protokolü Devrede
          </div>
          <div className="focus-diff-desc">
            {branchReason || 'Verdiğiniz yanıtlar doğrultusunda örtüşen belirtilerin kökenini netleştiren senaryo soruları yöneltilmektedir.'}
          </div>
        </div>
      )}

      {/* Soru Başlığı (Newsreader Serif) */}
      <h2 className="focus-question-title">
        "{question.question}"
      </h2>

      {/* Soru Alt Metni */}
      {question.subtitle && (
        <p className="focus-question-subtitle">
          {question.subtitle}
        </p>
      )}

      {/* 2. Özelleştirilmiş Seçenek Kartları & Radio Butonları */}
      <div className="focus-options-stack" role="radiogroup" aria-label={question.question}>
        {question.options.map((opt, idx) => {
          const isSelected = currentAnswer && currentAnswer.text === opt.text;

          return (
            <button
              key={idx}
              type="button"
              className={`focus-option-card ${isSelected ? 'is-selected' : ''}`}
              onClick={() => handleOptionClick(opt)}
              role="radio"
              aria-checked={isSelected}
            >
              <div style={{ flex: 1 }}>
                <span className="focus-option-text">
                  {opt.text}
                </span>
                {opt.explanation && (
                  <div className="focus-option-explanation">
                    {opt.explanation}
                  </div>
                )}
              </div>

              {/* 2. Özel Radio Halkası: Boşta ince gri halka, seçilide #7A2634 dolu iç nokta */}
              <div className="focus-option-ring">
                <div className="focus-option-dot" />
              </div>
            </button>
          );
        })}
      </div>

      {/* Klinik Açıklama Çekmecesi */}
      {question.clinicalNote && (
        <details className="focus-clinical-details">
          <summary className="focus-clinical-summary">
            <span className="focus-q-circle">[?]</span>
            <span>Klinik Değerlendirme & Ölçek Bilgisi</span>
          </summary>
          <p className="focus-clinical-content">
            {question.clinicalNote}
          </p>
        </details>
      )}

      {/* 1. Navigasyon Çubuğu & Sonraki Soru Butonu (#7A2634 Accent) */}
      <div className="focus-nav-row">
        <button
          type="button"
          className="btn btn-secondary"
          onClick={handleBackClick}
          disabled={currentIndex === 0}
          style={{ opacity: currentIndex === 0 ? 0.35 : 1, cursor: currentIndex === 0 ? 'not-allowed' : 'pointer' }}
        >
          <span>Geri</span>
        </button>

        <button
          type="button"
          className="btn btn-primary"
          onClick={handleNextClick}
          disabled={!currentAnswer}
          style={{ 
            opacity: !currentAnswer ? 0.45 : 1, 
            cursor: !currentAnswer ? 'not-allowed' : 'pointer'
          }}
        >
          <span>{isLast ? 'Raporu ve Spektrumu İncele' : 'Sonraki Soru'}</span>
        </button>
      </div>
    </div>
  );
}
