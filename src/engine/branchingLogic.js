/**
 * MindSpectrum - Dinamik Dallanma ve Ayırıcı Tanı Tetikleme Mantığı
 * Genişletilmiş soru bankasına göre kalibre edilmiştir.
 */

import { DIFFERENTIAL_BRANCHES } from '../data/differentialQuestions';

export function determineActiveBranches(baseAnswers) {
  // İlk aşamadaki ham puanları hesapla
  const scores = {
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

  Object.values(baseAnswers).forEach((ans) => {
    if (!ans || !ans.weights) return;
    Object.entries(ans.weights).forEach(([dim, val]) => {
      if (scores[dim] !== undefined) {
        scores[dim] += Number(val) || 0;
      }
    });
  });

  const activatedBranches = [];
  const addedQuestions = [];
  const reasons = [];

  // Kural 1: DEHB ve OKB Örtüşmesi / Ayrımı
  if (scores.adhd >= 4 && scores.ocd >= 3) {
    activatedBranches.push('adhd_vs_ocd');
    reasons.push('DEHB ve OKB belirtilerinin dikkat ve düzen boyutu ayrımı');
  }

  // Kural 2: DEHB ve Bipolar Hipomani Ayrımı
  if (scores.adhd >= 4 && scores.bipolar >= 3 && !activatedBranches.includes('adhd_vs_bipolar')) {
    activatedBranches.push('adhd_vs_bipolar');
    reasons.push('Yüksek enerji ve hızlı düşünmenin zaman örüntüsü ayrımı (Süreklilik vs Döngüsellik)');
  }

  // Kural 3: DEHB ve Depresyon / Başlama Felci Ayrımı
  if (scores.adhd >= 4 && scores.depression >= 4 && activatedBranches.length < 3) {
    activatedBranches.push('adhd_vs_depression');
    reasons.push('Erteleme ve iş yapamamanın nedeni (Dopaminerjik başlatma felci vs Anhedoni)');
  }

  // Kural 4: Sosyal Anksiyete vs Otizm Spektrumu / Duyusal Ayrımı
  if (scores.social_anxiety >= 3 && scores.autism_sensory >= 3) {
    activatedBranches.push('social_anxiety_vs_autism');
    reasons.push('Sosyal geri çekilmenin kökeni (Yargılanma korkusu vs Duyusal tükenme)');
  }

  // Kural 5: OKB vs Yaygın Anksiyete (YAB)
  if (scores.ocd >= 3 && scores.anxiety >= 4 && !activatedBranches.includes('adhd_vs_ocd') && activatedBranches.length < 3) {
    activatedBranches.push('ocd_vs_anxiety');
    reasons.push('Endişelerin niteliği (Spesifik takıntılar/ritüeller vs Gerçek hayat felaketleştirmeleri)');
  }

  // Kural 6: Bipolar vs Duygusal Düzensizlik (BPD)
  if (scores.bipolar >= 3 && scores.bpd_emotional >= 3 && activatedBranches.length < 3) {
    activatedBranches.push('bipolar_vs_bpd');
    reasons.push('Duygudurum dalgalanmalarının tetikleyicisi (Biyolojik ritimler vs İlişkisel tepkiler)');
  }

  // Kural 7: Travma (TSSB) vs Yaygın Anksiyete
  if (scores.trauma_ptsd >= 3 && scores.anxiety >= 4 && activatedBranches.length < 3) {
    activatedBranches.push('trauma_vs_anxiety');
    reasons.push('Beden alarmının kökeni (Travmatik anı tetiklenmesi vs Gelecek kaygısı)');
  }

  // Kural 8: Tek bir alanda çok yüksek DEHB varsa ve dallanma tetiklenmediyse alt tiplere derinleş
  if (scores.adhd >= 6 && activatedBranches.length === 0) {
    activatedBranches.push('adhd_deep_dive');
    reasons.push('DEHB alt tiplerinin (Dikkatsiz vs Hiperaktif vs Birleşik) netleştirilmesi');
  }

  // Seçilen dallardaki soruları derle (Kullanıcıyı yormamak için maksimum 4-6 soru)
  activatedBranches.slice(0, 3).forEach((branchKey) => {
    const branch = DIFFERENTIAL_BRANCHES[branchKey];
    if (branch && branch.questions) {
      branch.questions.forEach((q) => {
        addedQuestions.push({
          ...q,
          phase: 2,
          branchKey: branch.id,
          branchTitle: branch.title
        });
      });
    }
  });

  return {
    activatedBranches,
    differentialQuestions: addedQuestions,
    reasons,
    hasDifferentialPhase: addedQuestions.length > 0
  };
}
