# MindSpectrum — Klinik Ön Tarama ve Ayırıcı Tanı Platformu

MindSpectrum, kullanıcıdan peşinen bir psikolojik tanı seçmesini istemeden; 8 temel klinik ekseni tarayan, örtüşen belirti kümelerini tespit eden ve **ayırıcı tanı (differential diagnosis)** senaryolarıyla kökeni netleştiren modern bir ön değerlendirme web uygulamasıdır.

---

## 🌟 Öne Çıkan Özellikler

- **🧬 Çift Aşamalı Adaptif Tarama Motoru**:
  - **1. Aşama (Genel Triyaj & Çatı Tarama)**: 8 temel psikolojik boyutu (DEHB, OKB, Depresyon, Yaygın Anksiyete, Bipolar Spektrum, Otizm/Duyusal Profil, Sosyal Anksiyete, Travma/TSSB ve Duygusal Düzensizlik) önyargısız tarar.
  - **2. Aşama (Dinamik Ayırıcı Tanı Dallanması)**: Birbiriyle karışabilen belirtiler (örneğin DEHB vs. OKB ertelemesi, DEHB vs. Bipolar enerji döngüsü, Sosyal Kaygı vs. Otizm duyusal tükenmesi) tespit edildiğinde arka planda otomatik olarak kökeni ve düşünce yapısını ayıran özel senaryolar yöneltir.
- **📚 Bilimsel Referanslar ve Klinik Ölçekler**:
  - ASRS-v1.1 (WHO / Harvard Yetişkin DEHB)
  - OCI-R & Y-BOCS (Obsesif Kompulsif Envanteri)
  - PHQ-9 (Depresyon) & Beck Depresyon
  - GAD-7 (Yaygın Anksiyete)
  - MDQ (Duygudurum Bozuklukları Anketi / Bipolar)
  - AQ-10 & CAT-Q (Otizm Spektrumu & Sosyal Maskeleme)
  - LSAS (Liebowitz Sosyal Kaygı Ölçeği)
  - PCL-5 (TSSB Kontrol Listesi)
  - DERS & MSI-BPD (Duygu Regülasyon Güçlüğü & Borderline)
- **🎨 "Therapeutic Editorial" Tasarım Dili**:
  - Jenerik AI/SaaS şablonlarından uzak; Newsreader serif başlıklar, Inter gövde metinleri ve IBM Plex Mono veri sayaçları.
  - Tek ve sabit bordo/oxblood (`#7A2634`) vurgu rengi, özel soğuk-gri kırılmalı klinik kağıt zemin (`#F1F0EC`) ve koyu mod (`#12162B`) desteği.
  - İmzalı interaktif **Ayırıcı Tanı Kesişim / Venn Diyagramı**.
- **🩺 Kişiye Özel Klinik Görüşme Dosyası (Printable / PDF)**:
  - Psikiyatri uzmanı veya psikoloğa danışıldığında derdin rahatça ifade edilebilmesi için hazırlanmış öncelikli soru listesi ve DSM-5 taksonomi özeti.
- **📲 Mobil Web Uygulaması & PWA Desteği**:
  - iOS ve Android cihazlarda ana ekrana eklenebilir bağımsız (standalone) mobil uygulama altyapısı.
  - Dokunsal titreşim (Haptic feedback) ve mobil başparmak navigasyonu.
- **🔒 %100 Cihaz İçi Gizlilik**:
  - Tüm analiz istemci tarafında (tarayıcıda) hesaplanır; hiçbir kişisel veri sunuculara iletilmez veya saklanmaz.

---

## 🛠️ Kurulum ve Çalıştırma

### Gereksinimler
- Node.js (v18+)
- npm veya yarn

### Adımlar

1. Depoyu klonlayın:
```bash
git clone https://github.com/berkebilgin29/psyco.git
cd psyco
```

2. Bağımlılıkları yükleyin:
```bash
npm install
```

3. Geliştirme sunucusunu başlatın:
```bash
npm run dev
```

4. Üretim (production) derlemesi:
```bash
npm run build
```

---

## ⚖️ Tıbbi & Etik Sorumluluk Beyanı

MindSpectrum platformundaki tarama algoritması ve sunulan raporlar yalnızca bilgilendirme, kişisel farkındalık ve hekim görüşmesine hazırlık amacı taşır. Kesin bir psikiyatrik tanı veya tıbbi teşhis yerine geçmez. Tanı ve tedavi protokolü yalnızca yetkili bir tıp hekimi / psikiyatrist tarafından konulabilir.
