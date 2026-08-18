import React, { useState } from 'react';

export function WelcomeScreen({ onStart, onOpenMethodology }) {
  const [selectedExample, setSelectedExample] = useState('adhd_ocd');

  const EXAMPLES = {
    adhd_ocd: {
      left: 'DEHB (Dikkat & Yürütücü İşlev)',
      leftTraits: 'Dopaminerjik uyarılma arayışı, başlatma felci, dikkat kayması',
      right: 'OKB (Kontrol & Takıntı)',
      rightTraits: 'İntrüzyonel şüphe, güvenlik ritüelleri, kusursuzluk kaygısı',
      overlap: 'Ortak Belirti: Görevleri son ana erteleme & zihinsel dağınıklık',
      question: 'Ayırıcı Soru: Ertelemenin sebebi "işin sıkıcı gelmesi" mi, yoksa "hata yapma/tam kusursuz olmama korkusu" mu?'
    },
    adhd_bipolar: {
      left: 'DEHB (Süreğen Mizaç)',
      leftTraits: 'Çocukluktan beri süregelen zihinsel hız ve sabırsızlık',
      right: 'Bipolar (Epizodik Dalgalanma)',
      rightTraits: 'Günler/haftalar süren manik yüksek dönemler ve çöküşler',
      overlap: 'Ortak Belirti: Yüksek enerji, hızlı konuşma, çok fikir üretme',
      question: 'Ayırıcı Soru: Az uyuduğunuzda ertesi gün bitkin mi olursunuz, yoksa fizyolojik olarak uyku ihtiyacı hissetmez misiniz?'
    },
    social_autism: {
      left: 'Sosyal Anksiyete',
      leftTraits: 'Rezil olma ve olumsuz değerlendirilme korkusu',
      right: 'Otizm Spektrumu',
      rightTraits: 'Sosyal maskeleme yorgunluğu ve duyusal aşırı yüklenme',
      overlap: 'Ortak Belirti: Sosyal ortamlardan kaçınma ve içe çekilme',
      question: 'Ayırıcı Soru: Yalnız ve güvendeyken duyusal hassasiyetleriniz ve rutin ihtiyacınız aynen devam eder mi?'
    }
  };

  const currentEx = EXAMPLES[selectedExample];

  return (
    <div className="landing-wrap">
      {/* 1. Hero Bölümü */}
      <div className="landing-hero">
        {/* Sade Hairline Etiket (Dekoratif ikon veya hap pill yok) */}
        <span className="hairline-label">
          Klinik Triyaj ve Ayırıcı Tanı Protokolü
        </span>

        {/* Ciddi & İt娱乐圈siz Başlık (Newsreader Serif) */}
        <h1 className="landing-headline">
          Neyiniz olduğunu tahmin etmeyin. Belirtilerinizin örüntüsünü haritalandırın.
        </h1>

        {/* Alt Açıklama */}
        <p className="landing-lead">
          Standart internet testleri kullanıcıdan peşinen bir tanı seçmesini ister. MindSpectrum ise 8 temel psikolojik boyutu genel sorularla tarar; ardından birbirine benzeyen durumları <strong>köken, düşünce yapısı ve zaman çizelgesini ayıran senaryolarla</strong> analiz eder.
        </p>

        {/* CTA Eylemleri (Ok işareti içermeyen, net eylem butonu) */}
        <div className="landing-actions">
          <button 
            type="button" 
            className="btn btn-primary" 
            onClick={onStart}
          >
            Taramayı Başlat
          </button>

          <button 
            type="button" 
            className="btn btn-secondary" 
            onClick={onOpenMethodology}
          >
            Metodoloji & Ölçekler
          </button>
        </div>
      </div>

      {/* 2. İmza Görseli: Ayırıcı Tanı Örtüşme & Kesişim Diyagramı (Signature Visual) */}
      <div className="venn-diagram-container">
        <div className="venn-diagram-meta">
          <span className="venn-diagram-title">
            Sistemin Çalışma Mantığı: Ayırıcı Tanı Kesişimi
          </span>
          <div style={{ display: 'flex', gap: '6px' }}>
            <button 
              type="button"
              className={selectedExample === 'adhd_ocd' ? 'btn-primary' : 'btn-hairline'}
              style={{ padding: '4px 8px', fontSize: '0.68rem', fontFamily: 'var(--font-mono)' }}
              onClick={() => setSelectedExample('adhd_ocd')}
            >
              DEHB vs OKB
            </button>
            <button 
              type="button"
              className={selectedExample === 'adhd_bipolar' ? 'btn-primary' : 'btn-hairline'}
              style={{ padding: '4px 8px', fontSize: '0.68rem', fontFamily: 'var(--font-mono)' }}
              onClick={() => setSelectedExample('adhd_bipolar')}
            >
              DEHB vs Bipolar
            </button>
            <button 
              type="button"
              className={selectedExample === 'social_autism' ? 'btn-primary' : 'btn-hairline'}
              style={{ padding: '4px 8px', fontSize: '0.68rem', fontFamily: 'var(--font-mono)' }}
              onClick={() => setSelectedExample('social_autism')}
            >
              Sosyal Kaygı vs Otizm
            </button>
          </div>
        </div>

        <div className="venn-stage">
          <div className="venn-interactive-viewport">
            <div className="venn-circles-wrapper">
              {/* Sol Daire */}
              <div className="venn-circle venn-circle-left">
                <div className="venn-circle-label">{currentEx.left}</div>
                <div className="venn-circle-sub">{currentEx.leftTraits}</div>
              </div>

              {/* Sağ Daire */}
              <div className="venn-circle venn-circle-right">
                <div className="venn-circle-label" style={{ textAlign: 'right' }}>{currentEx.right}</div>
                <div className="venn-circle-sub" style={{ textAlign: 'right' }}>{currentEx.rightTraits}</div>
              </div>

              {/* Ortadaki Kesişim Bölgesi (Ayırıcı Tanı Düğümü) */}
              <div className="venn-intersection-zone">
                <span className="venn-intersection-tag">Kesişim & Ayrım</span>
                <span className="venn-intersection-text">{currentEx.overlap}</span>
              </div>
            </div>
          </div>

          <div className="venn-caption">
            <strong>💡 Ayırıcı Mekanizma:</strong> {currentEx.question}
          </div>
        </div>
      </div>

      {/* 3. Klinik Protokol Şeridi (Numaralı kutular yerine editöryal yapı) */}
      <div className="editorial-spec-grid">
        <div className="editorial-spec-item">
          <span className="spec-step-tag">FAZ 01</span>
          <h3 className="spec-title">Çatı Triyaj</h3>
          <p className="spec-desc">
            8 temel psikolojik eksende (dikkat, takıntı, kaygı, duygudurum, algı vb.) önyargısız genel tarama yapılır.
          </p>
        </div>

        <div className="editorial-spec-item">
          <span className="spec-step-tag">FAZ 02</span>
          <h3 className="spec-title">Dinamik Ayrım</h3>
          <p className="spec-desc">
            Belirtiler çakıştığında algoritma otomatik olarak kökeni ve düşünce yapısını ayırt eden senaryolar yöneltir.
          </p>
        </div>

        <div className="editorial-spec-item">
          <span className="spec-step-tag">FAZ 03</span>
          <h3 className="spec-title">Görüşme Dosyası</h3>
          <p className="spec-desc">
            Psikiyatrist veya terapist seansında kullanılmak üzere DSM-5 kodları ve hekim soruları içeren klinik özet üretilir.
          </p>
        </div>
      </div>
    </div>
  );
}
