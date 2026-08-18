import React from 'react';

export function MethodologyModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose} role="dialog" aria-modal="true">
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="modal-close-btn" onClick={onClose} aria-label="Kapat">
          [ESC / KAPAT]
        </button>

        <div style={{ marginBottom: '16px' }}>
          <span className="hairline-label" style={{ marginBottom: '6px' }}>
            BİLİMSEL REFERANSLAR
          </span>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.45rem', fontWeight: 500, color: 'var(--text-canvas)' }}>
            Klinik Metodoloji ve Taksonomi
          </h2>
        </div>

        <p style={{ fontSize: '0.9rem', color: 'var(--color-muted)', marginBottom: '20px', lineHeight: '1.65' }}>
          MindSpectrum, uluslararası psikiyatri envanterleri ve DSM-5-TR ayırıcı tanı prensipleri baz alınarak geliştirilmiştir.
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '24px' }}>
          <div style={{ backgroundColor: 'var(--bg-canvas)', padding: '14px', border: '1px solid var(--color-hairline)', borderRadius: 'var(--radius-sharp)' }}>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--color-accent)', fontWeight: 600, display: 'block', marginBottom: '4px' }}>
              01 — GENEL TRİYAJ & ÇATI TARAMA
            </span>
            <p style={{ fontSize: '0.84rem', color: 'var(--color-muted)', lineHeight: '1.5' }}>
              ASRS-v1.1 (DEHB), OCI-R (OKB), PHQ-9 (Depresyon), GAD-7 (Anksiyete), MDQ (Bipolar), AQ-10/CAT-Q (Otizm/Duyusal), PCL-5 (Travma) ve DERS (Duygu Regülasyonu) ölçeklerinin çekirdek dinamikleri taranır.
            </p>
          </div>

          <div style={{ backgroundColor: 'var(--bg-canvas)', padding: '14px', border: '1px solid var(--color-hairline)', borderRadius: 'var(--radius-sharp)' }}>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--color-accent)', fontWeight: 600, display: 'block', marginBottom: '4px' }}>
              02 — DİNAMİK AYIRICI TANI MOTORU
            </span>
            <p style={{ fontSize: '0.84rem', color: 'var(--color-muted)', lineHeight: '1.5' }}>
              Belirtiler çakıştığında (örneğin DEHB ve OKB ertelemesi; Bipolar ve BPD duygudurum dalgalanması), sistem kökeni, zihinsel mekanizmayı ve zaman çizelgesini ayıran hedefe yönelik senaryolar yöneltir.
            </p>
          </div>

          <div style={{ backgroundColor: 'var(--bg-canvas)', padding: '14px', border: '1px solid var(--color-hairline)', borderRadius: 'var(--radius-sharp)' }}>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--color-accent)', fontWeight: 600, display: 'block', marginBottom: '4px' }}>
              03 — CİHAZ İÇİ GİZLİLİK PRENSİBİ
            </span>
            <p style={{ fontSize: '0.84rem', color: 'var(--color-muted)', lineHeight: '1.5' }}>
              Tüm hesaplamalar tarayıcınızda (Client-side) gerçekleşir. Hiçbir isim, IP adresi veya yanıt verisi sunuculara iletilmez veya kaydedilmez.
            </p>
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
