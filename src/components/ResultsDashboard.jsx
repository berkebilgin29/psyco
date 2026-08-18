import React, { useState, useEffect } from 'react';
import { calculateScores } from '../engine/scoringEngine';
import { 
  Printer, 
  RotateCcw, 
  Share2,
  ChevronDown, 
  ChevronUp
} from 'lucide-react';
import confetti from 'canvas-confetti';

export function ResultsDashboard({ answers, onRestart }) {
  const [expandedCondition, setExpandedCondition] = useState(null);
  const [copiedNotification, setCopiedNotification] = useState(false);

  useEffect(() => {
    try {
      confetti({
        particleCount: 30,
        spread: 45,
        origin: { y: 0.7 }
      });
    } catch (e) {
      // ignore
    }
  }, []);

  const results = calculateScores(answers);
  const { rankedDimensions, primaryTraits, overlaps, detectedSubtypes } = results;
  const topTrait = rankedDimensions[0];

  const handlePrint = () => {
    window.print();
  };

  const toggleConditionExpand = (id) => {
    setExpandedCondition(prev => (prev === id ? null : id));
  };

  const handleCopySummary = () => {
    const textToCopy = `MindSpectrum Klinik Ön Tarama Raporu:\n` +
      `Baskın Eğilim: ${topTrait?.condition?.name} (%${topTrait?.score})\n` +
      `Öne Çıkan Eksenler: ${primaryTraits.map(t => `${t.condition.shortName} (%${t.score})`).join(', ')}\n` +
      `Örtüşme ve Ayrım: ${overlaps.map(o => o.title).join(' | ')}\n` +
      `*Bu sonuç kesin tıbbi teşhis değildir; hekim görüşmesi için ön analizdir.*`;

    navigator.clipboard.writeText(textToCopy).then(() => {
      setCopiedNotification(true);
      setTimeout(() => setCopiedNotification(false), 3000);
    });
  };

  return (
    <div className="results-editorial-wrap">
      {/* 1. Başlık ve Genel Özet */}
      <div className="results-hero-section">
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
          <span className="hairline-label">
            KLİNİK SPEKTRUM RAPORU
          </span>
          {detectedSubtypes.length > 0 && (
            <span className="hairline-label" style={{ color: 'var(--color-accent)', borderColor: 'var(--color-accent)' }}>
              {detectedSubtypes[0]}
            </span>
          )}
        </div>

        <h1 className="results-title">
          Belirti Örüntüsü ve Çok Eksenli Dağılım
        </h1>

        <p className="results-desc">
          Verdiğiniz <strong>{results.totalAnswersCount} adet yanıta</strong> ve ayırıcı tanı algoritmasına göre yapılandırılan profiliniz aşağıda listelenmiştir. 
          {overlaps.length > 0 ? (
            <span> Sistem özellikle <strong>{overlaps.map(o => o.title).join(' ve ')}</strong> üzerinde belirgin örtüşmeler tespit etmiştir.</span>
          ) : (
            <span> Belirtileriniz belirli bir psikolojik eksende daha net toplanmıştır.</span>
          )}
        </p>

        {/* Eylem Butonları */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginTop: '22px' }}>
          <button type="button" className="btn btn-primary" onClick={handlePrint}>
            <Printer size={15} />
            <span>Doktor Raporunu Yazdır / PDF</span>
          </button>

          <button type="button" className="btn btn-secondary" onClick={handleCopySummary}>
            <Share2 size={15} />
            <span>{copiedNotification ? 'Kopyalandı' : 'Özeti Kopyala'}</span>
          </button>

          <button type="button" className="btn btn-secondary" onClick={onRestart}>
            <RotateCcw size={15} />
            <span>Yeni Değerlendirme</span>
          </button>
        </div>
      </div>

      {/* 2. Spektrum Dağılımı ve Ayırıcı Tanı Kartları */}
      <div className="results-split-grid">
        {/* Sol Kolon: Spektrum Çubukları */}
        <div className="editorial-card">
          <div className="editorial-card-head">
            <h2 className="editorial-card-title">
              Spektrum Dağılımı
            </h2>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', color: 'var(--color-muted)' }}>
              DSM-5 & ICD-11
            </span>
          </div>

          <div className="editorial-bar-list">
            {rankedDimensions.map((item) => {
              const cond = item.condition;
              const isPrimary = item.score >= 50;
              const isSecondary = item.score >= 35 && item.score < 50;

              let fillColor = 'var(--color-hairline)';
              let statusLabel = 'Olağan';

              if (isPrimary) {
                fillColor = 'var(--color-accent)';
                statusLabel = 'Yüksek';
              } else if (isSecondary) {
                fillColor = 'var(--color-muted)';
                statusLabel = 'Orta';
              }

              return (
                <div key={item.id} className="editorial-bar-item">
                  <div className="editorial-bar-labels">
                    <span style={{ color: 'var(--text-canvas)', fontWeight: isPrimary ? 600 : 400 }}>
                      {cond.shortName}
                    </span>

                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.74rem', color: isPrimary ? 'var(--color-accent)' : 'var(--color-muted)' }}>
                      %{item.score} — {statusLabel}
                    </span>
                  </div>

                  <div className="editorial-bar-track">
                    <div 
                      className="editorial-bar-fill"
                      style={{ 
                        width: `${item.score}%`,
                        backgroundColor: fillColor 
                      }} 
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Sağ Kolon: Ayırıcı Tanı ve Örtüşme Analizi */}
        <div className="editorial-card">
          <div className="editorial-card-head">
            <h2 className="editorial-card-title">
              Ayırıcı Tanı Analizi
            </h2>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', color: 'var(--color-accent)' }}>
              ÖRTÜŞEN BELİRTİLER
            </span>
          </div>

          {overlaps.length > 0 ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {overlaps.map((overlap, idx) => (
                <div key={idx} style={{ border: '1px solid var(--color-hairline)', borderRadius: 'var(--radius-sharp)', padding: '14px', backgroundColor: 'var(--bg-canvas)' }}>
                  <div style={{ fontFamily: 'var(--font-display)', fontSize: '1rem', fontWeight: 500, color: 'var(--text-canvas)', marginBottom: '4px' }}>
                    {overlap.title}
                  </div>
                  <p style={{ fontSize: '0.84rem', color: 'var(--color-muted)', lineHeight: '1.55', marginBottom: '8px' }}>
                    {overlap.summary}
                  </p>
                  <div style={{ fontSize: '0.78rem', color: 'var(--color-accent)', borderLeft: '2px solid var(--color-accent)', paddingLeft: '8px', fontFamily: 'var(--font-mono)' }}>
                    Klinik Anlam: {overlap.clinicalRelevance}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div style={{ padding: '32px 12px', textAlign: 'center', color: 'var(--color-muted)', fontSize: '0.88rem' }}>
              Belirtileriniz arasında karmaşık bir çakışma saptanmadı. Profiliniz öne çıkan boyutlarda net ayrışmaktadır.
            </div>
          )}
        </div>
      </div>

      {/* 3. Doktor / Terapist Görüşme Dosyası */}
      <div className="doctor-file-wrap">
        <div className="doctor-file-head">
          <div>
            <span className="hairline-label" style={{ marginBottom: '6px' }}>
              KLİNİK DANIŞMA HAZIRLIĞI
            </span>
            <h2 className="doctor-file-title">
              Psikiyatri / Psikolog Görüşme Özeti
            </h2>
          </div>

          <button type="button" className="btn btn-secondary" onClick={handlePrint}>
            <Printer size={14} />
            <span>Sayfayı Yazdır</span>
          </button>
        </div>

        <p style={{ fontSize: '0.92rem', color: 'var(--color-muted)', marginBottom: '16px', lineHeight: '1.6' }}>
          Bir uzmana başvurduğunuzda derdinizi anlatırken nereden başlayacağınızı bilemeyebilirsiniz. 
          Yanıtlarınız doğrultusunda hekiminizle paylaşabileceğiniz öncelikli maddeler:
        </p>

        {primaryTraits.length > 0 ? (
          <div>
            <div className="doctor-points-stack">
              {primaryTraits.flatMap(t => t.condition.doctorDiscussionPoints).slice(0, 5).map((point, pIdx) => (
                <div key={pIdx} className="doctor-point-card">
                  <div className="doctor-point-index">0{pIdx + 1}</div>
                  <div>{point}</div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <p style={{ color: 'var(--color-muted)', fontSize: '0.86rem' }}>
            Genel tarama sonuçlarınızda yüksek şiddetli bir klinik tablo öne çıkmamıştır. Günlük stres ve yorgunluk yönetimi için yaşam tarzı danışmanlığı alabilirsiniz.
          </p>
        )}
      </div>

      {/* 4. Durum Bilgi Bankası */}
      <div className="editorial-card">
        <div className="editorial-card-head">
          <h2 className="editorial-card-title">
            Taranan Durumlar & DSM-5 Kriterleri
          </h2>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', color: 'var(--color-muted)' }}>
            TAKSONOMİ
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {rankedDimensions.map((dim) => {
            const cond = dim.condition;
            const isExpanded = expandedCondition === dim.id;

            return (
              <div key={dim.id} style={{ border: '1px solid var(--color-hairline)', borderRadius: 'var(--radius-sharp)', overflow: 'hidden' }}>
                <div 
                  style={{ 
                    padding: '12px 16px', 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'space-between',
                    cursor: 'pointer',
                    backgroundColor: 'var(--bg-canvas)'
                  }}
                  onClick={() => toggleConditionExpand(dim.id)}
                  role="button"
                  tabIndex={0}
                >
                  <div>
                    <strong style={{ fontSize: '0.94rem', color: 'var(--text-canvas)', fontFamily: 'var(--font-display)', fontWeight: 500 }}>
                      {cond.name}
                    </strong>
                    <span style={{ fontSize: '0.72rem', color: 'var(--color-muted)', display: 'block', fontFamily: 'var(--font-mono)' }}>
                      {cond.dsmCode} — {cond.tagline}
                    </span>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--color-muted)' }}>
                      %{dim.score}
                    </span>
                    {isExpanded ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
                  </div>
                </div>

                {isExpanded && (
                  <div style={{ padding: '16px', borderTop: '1px solid var(--color-hairline)', backgroundColor: 'var(--bg-surface)', fontSize: '0.86rem', lineHeight: '1.6' }}>
                    <p style={{ marginBottom: '10px', color: 'var(--color-muted)' }}>
                      {cond.description}
                    </p>

                    <strong style={{ fontSize: '0.82rem', color: 'var(--text-canvas)', fontFamily: 'var(--font-mono)' }}>
                      Temel Belirtiler:
                    </strong>
                    <ul style={{ listStyle: 'none', margin: '8px 0 12px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                      {cond.coreTraits.map((trait, tIdx) => (
                        <li key={tIdx} style={{ fontSize: '0.82rem', color: 'var(--color-muted)' }}>
                          • {trait}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Sorumluluk Reddi */}
      <div style={{ border: '1px solid var(--color-hairline)', borderRadius: 'var(--radius-sharp)', padding: '14px 18px', fontSize: '0.8rem', color: 'var(--color-muted)', lineHeight: '1.6', backgroundColor: 'var(--bg-surface)' }}>
        <strong style={{ color: 'var(--text-canvas)', fontFamily: 'var(--font-mono)' }}>ETİK BEYAN:</strong> Bu platformdaki algoritmik tarama ve raporlar yalnızca kişisel farkındalık ve hekim görüşmesine hazırlık amacı taşır. Kesin bir psikiyatrik tanı yerine geçmez. Tanı ve tedavi planı yalnızca yetkili bir psikiyatri hekimi tarafından konulabilir.
      </div>
    </div>
  );
}
