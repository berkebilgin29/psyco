import React from 'react';

export function EmergencyModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose} role="dialog" aria-modal="true">
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="modal-close-btn" onClick={onClose} aria-label="Kapat">
          [ESC / KAPAT]
        </button>

        <div style={{ marginBottom: '16px' }}>
          <span className="hairline-label" style={{ color: 'var(--color-accent)', borderColor: 'var(--color-accent)', marginBottom: '6px' }}>
            ACİL KRİZ BİLDİRİMİ
          </span>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.45rem', fontWeight: 500, color: 'var(--text-canvas)' }}>
            Acil Durum & Kriz Destek Hatları
          </h2>
        </div>

        <div style={{ borderLeft: '3px solid var(--color-accent)', padding: '12px 16px', backgroundColor: 'var(--bg-canvas)', borderTop: '1px solid var(--color-hairline)', borderRight: '1px solid var(--color-hairline)', borderBottom: '1px solid var(--color-hairline)', marginBottom: '20px', fontSize: '0.86rem', color: 'var(--text-canvas)', lineHeight: '1.55' }}>
          <strong style={{ display: 'block', color: 'var(--color-accent)', fontFamily: 'var(--font-mono)', fontSize: '0.78rem', marginBottom: '2px' }}>
            ACİL TIBBİ DESTEK UYARISI
          </strong>
          Kendinize veya bir başkasına zarar verme düşünceniz varsa lütfen vakit kaybetmeden aşağıdaki ücretsiz resmi destek hatlarından birini arayın veya en yakın sağlık kuruluşunun acil servisine başvurun.
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '22px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: 'var(--bg-canvas)', padding: '12px 16px', border: '1px solid var(--color-hairline)', borderRadius: 'var(--radius-sharp)' }}>
            <div>
              <strong style={{ display: 'block', fontSize: '0.94rem', color: 'var(--text-canvas)' }}>
                112 Acil Çağrı Merkezi
              </strong>
              <span style={{ fontSize: '0.78rem', color: 'var(--color-muted)', fontFamily: 'var(--font-mono)' }}>
                Hayati tehlike ve akut kriz anları için 7/24
              </span>
            </div>
            <a href="tel:112" className="btn btn-primary" style={{ padding: '8px 16px', fontSize: '0.84rem', textDecoration: 'none' }}>
              112'yi Ara
            </a>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: 'var(--bg-canvas)', padding: '12px 16px', border: '1px solid var(--color-hairline)', borderRadius: 'var(--radius-sharp)' }}>
            <div>
              <strong style={{ display: 'block', fontSize: '0.94rem', color: 'var(--text-canvas)' }}>
                Alo 182 — MHRS Randevu
              </strong>
              <span style={{ fontSize: '0.78rem', color: 'var(--color-muted)', fontFamily: 'var(--font-mono)' }}>
                Devlet hastanelerinden psikiyatri randevusu almak için
              </span>
            </div>
            <a href="tel:182" className="btn btn-secondary" style={{ padding: '8px 16px', fontSize: '0.84rem', textDecoration: 'none' }}>
              182'yi Ara
            </a>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: 'var(--bg-canvas)', padding: '12px 16px', border: '1px solid var(--color-hairline)', borderRadius: 'var(--radius-sharp)' }}>
            <div>
              <strong style={{ display: 'block', fontSize: '0.94rem', color: 'var(--text-canvas)' }}>
                Yeşilay YEDAM (115)
              </strong>
              <span style={{ fontSize: '0.78rem', color: 'var(--color-muted)', fontFamily: 'var(--font-mono)' }}>
                Dürtü ve bağımlılık kontrolü için ücretsiz psikolojik danışmanlık
              </span>
            </div>
            <a href="tel:115" className="btn btn-secondary" style={{ padding: '8px 16px', fontSize: '0.84rem', textDecoration: 'none' }}>
              115'i Ara
            </a>
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <button type="button" className="btn btn-secondary" onClick={onClose}>
            Kapat
          </button>
        </div>
      </div>
    </div>
  );
}
