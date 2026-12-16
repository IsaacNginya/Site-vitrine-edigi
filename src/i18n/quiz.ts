// Textes du quiz par langue (source : docs/source-plateforme/quiz.json).
// V14 : créer quiz-en.json de MÊME structure et l'ajouter ici ; le typage fera échouer le build s'il manque.
import quizFr from './quiz-fr.json';
import type { Langue } from './index';

export type TextesQuiz = typeof quizFr;

const dictionnaires: Record<Langue, TextesQuiz> = { fr: quizFr };

/**
 * Typographie française à l'affichage : espace insécable U+00A0 devant ? ! : ; » et après «
 * (décision du 16/12/2026, pas d'U+202F). Seule adaptation admise des textes de quiz.json.
 */
export function typographie(texte: string, langue: Langue): string {
  if (langue !== 'fr') return texte;
  return texte.replace(/ ([?!:;»])/g, ' $1').replace(/« /g, '« ');
}

/** Textes du quiz prêts à l'affichage. `shareMessage` reste tel quel (il part dans WhatsApp). */
export function textesQuiz(langue: Langue): TextesQuiz {
  const brut = dictionnaires[langue];
  const t = (s: string) => typographie(s, langue);
  return {
    ...brut,
    title: t(brut.title),
    correct: t(brut.correct),
    incorrect: t(brut.incorrect),
    beginner: t(brut.beginner),
    intermediate: t(brut.intermediate),
    advanced: t(brut.advanced),
    ajouts: {
      ...brut.ajouts,
      sansJavascript: t(brut.ajouts.sansJavascript),
    },
    questions: brut.questions.map((q) => ({
      ...q,
      q: t(q.q),
      answers: q.answers.map(t),
      explanation: t(q.explanation),
    })),
  };
}
