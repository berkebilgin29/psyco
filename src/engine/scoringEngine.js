/**
 * MindSpectrum - Akıllı Puanlama, Vektör Analizi ve Örüntü Hesaplama Motoru
 */

import { CONDITIONS_DATA } from '../data/conditionsData';
import { DIFFERENTIAL_BRANCHES } from '../data/differentialQuestions';

// Her boyut için maksimum potansiyel referans puanları (Normalize etmek için)
const MAX_THEORETICAL_SCORES = {
  adhd: 22,
  ocd: 18,
  anxiety: 18,
  depression: 18,
  bipolar: 18,
  autism_sensory: 18,
  social_anxiety: 18,
  trauma_ptsd: 15,
  bpd_emotional: 18
};

/**
 * Kullanıcının verdiği tüm cevapları derler ve boyut bazında skorları hesaplar
 */
export function calculateScores(answers) {
  const rawScores = {
    adhd: 0,
    ocd: 0,
    anxiety: 0,
    depression: 0,
    bipolar: 0,
    autism_sensory: 0,
    social_anxiety: 0,
    trauma_ptsd: 0,
    bpd_emotional: 0
  };

  const detectedSubtypes = [];

  // Cevapları topla
  Object.values(answers).forEach((ans) => {
    if (!ans) return;

    // Ağırlıkları ekle
    if (ans.weights) {
      Object.entries(ans.weights).forEach(([dim, val]) => {
        if (rawScores[dim] !== undefined) {
          rawScores[dim] += Number(val) || 0;
        }
      });
    }

    // Differential puanları ekle
    if (ans.points) {
      Object.entries(ans.points).forEach(([dim, val]) => {
        if (rawScores[dim] !== undefined) {
          rawScores[dim] += Number(val) || 0;
        }
      });
    }

    if (ans.subTypeTag) {
      detectedSubtypes.push(ans.subTypeTag);
    }
  });

  // 0-100 normalize edilmiş yüzdelik skorları hesapla
  const percentageScores = {};
  Object.keys(rawScores).forEach((dim) => {
    const max = MAX_THEORETICAL_SCORES[dim] || 18;
    const raw = rawScores[dim];
    const percentage = Math.min(100, Math.round((raw / max) * 100));
    percentageScores[dim] = percentage;
  });

  // Skorları büyükten küçüğe sırala
  const rankedDimensions = Object.entries(percentageScores)
    .map(([dim, score]) => ({
      id: dim,
      condition: CONDITIONS_DATA[dim],
      score,
      raw: rawScores[dim]
    }))
    .sort((a, b) => b.score - a.score);

  // Belirti eşiklerini belirle
  const primaryTraits = rankedDimensions.filter(d => d.score >= 50);
  const secondaryTraits = rankedDimensions.filter(d => d.score >= 35 && d.score < 50);
  const lowTraits = rankedDimensions.filter(d => d.score < 35);

  // Komorbidite (Birlikte bulunma / Örtüşme) Analizi
  const overlaps = detectOverlaps(primaryTraits, secondaryTraits);

  return {
    rawScores,
    percentageScores,
    rankedDimensions,
    primaryTraits,
    secondaryTraits,
    lowTraits,
    overlaps,
    detectedSubtypes,
    totalAnswersCount: Object.keys(answers).length
  };
}

/**
 * Örtüşen ve birbiriyle etkileşen durumları tespit eder
 */
function detectOverlaps(primary, secondary) {
  const activeIds = new Set([...primary, ...secondary].map(t => t.id));
  const detectedOverlaps = [];

  // DEHB ve OKB Örtüşmesi
  if (activeIds.has('adhd') && activeIds.has('ocd')) {
    detectedOverlaps.push({
      pair: ['adhd', 'ocd'],
      title: 'DEHB & OKB Birliktelik / Ayrım Örüntüsü',
      summary: 'Odaklanma güçlüğü ile kontrol/mükemmeliyetçilik ihtiyacının bir arada bulunması sıkça içsel bir kilitlenmeye yol açar. Kişi bir yandan dikkat dağınıklığıyla mücadele ederken diğer yandan bunu katı kontrollerle telafi etmeye çalışabilir.',
      clinicalRelevance: 'Bu iki durum birlikte olduğunda tedavi protokolü her ikisinin öncelik sıralamasına göre belirlenir.'
    });
  }

  // DEHB ve Otizm (AuDHD)
  if (activeIds.has('adhd') && activeIds.has('autism_sensory')) {
    detectedOverlaps.push({
      pair: ['adhd', 'autism_sensory'],
      title: 'AuDHD (DEHB & Otizm Spektrumu) Çift Nöroçeşitlilik',
      summary: 'Bir tarafınız sürekli yenilik, dopamin ve heyecan ararken (DEHB), diğer tarafınız güvenlik, öngörülebilir rutin ve duyusal sükunet ister (Otizm). Bu iki gücün çatışması derin bir içsel tükenmişliğe yol açabilir.',
      clinicalRelevance: 'Yetişkinlerde son yıllarda en çok fark edilen ve maskelenmiş nöroçeşitlilik profillerinden biridir.'
    });
  }

  // DEHB ve Depresyon / Tükenmişlik
  if (activeIds.has('adhd') && activeIds.has('depression')) {
    detectedOverlaps.push({
      pair: ['adhd', 'depression'],
      title: 'DEHB Zeminli İkincil Tükenmişlik ve Depresyon',
      summary: 'Yıllar boyunca potansiyelini sergileyememek, sürekli unutkanlık ve ertelemeler yaşamak kişide "Ben neden böyleyim?" inancıyla ikincil bir depresif duygudurum ve özdeğer yaralanması oluşturabilir.',
      clinicalRelevance: 'DEHB tedavi edildiğinde veya anlaşıldığında buna bağlı depresif belirtiler genellikle hızla hafifler.'
    });
  }

  // Sosyal Anksiyete ve Otizm
  if (activeIds.has('social_anxiety') && activeIds.has('autism_sensory')) {
    detectedOverlaps.push({
      pair: ['social_anxiety', 'autism_sensory'],
      title: 'Duyusal Aşırı Yüklenme Zeminli Sosyal Çekinme',
      summary: 'Sosyal ortamlarda bulunmanın getirdiği aşırı duyusal yük ve bilinçli maskeleme yorgunluğu zamanla "insan içine çıkarsam yorulur veya hata yaparım" kaygısına dönüşerek sosyal fobi görünümü verebilir.',
      clinicalRelevance: 'Terapide sadece korkuların üzerine gitmek yerine duyusal koruma ve dinlenme alanları açmak kritik önem taşır.'
    });
  }

  // Bipolar ve BPD
  if (activeIds.has('bipolar') && activeIds.has('bpd_emotional')) {
    detectedOverlaps.push({
      pair: ['bipolar', 'bpd_emotional'],
      title: 'Duygudurum ve Duygu Regülasyonu Etkileşimi',
      summary: 'Hem uzun süreli döngüsel enerji atakları hem de ilişkilerdeki hızlı tepkisellik bir arada seyredebilir.',
      clinicalRelevance: 'İlaç tedavisi ile psikoterapi (DBT / Diyalektik Davranış Terapisi) kombinasyonu en yüksek faydayı sağlar.'
    });
  }

  return detectedOverlaps;
}
