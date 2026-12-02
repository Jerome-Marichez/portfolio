import type { IProfil } from '../interfaces/IProfil'

// Paragraphe adapté du bloc PROFIL du CV « Ingénieur Fullstack & Chef de Projet »,
// le plus complet des six, en restant fidèle à ses formulations (CLAUDE.md, section
// « Fidélité à la source »).
export const profil: IProfil = {
  nom: 'Jérôme Marichez',
  titre: 'Ingénieur Full Stack | IA | QA | Data-Driven',
  localisation: 'Lille (59)',
  // Les six CV disent « neuf ans », mais Jérôme MARICHEZ a corrigé oralement à dix
  // ans : sa parole fait foi sur son propre parcours. Voir le compte rendu final.
  anneesExperience: 10,
  paragraphes: [
    "Ingénieur logiciel et chef de projet, dix ans d'expérience, le plus souvent en petite équipe " +
      'ou en autonomie complète.',
    "Lead tech sur le produit que j'ai conçu, ingénieur fullstack sur ceux que je n'ai pas créés, " +
      'Technical Product Manager en mission, chef de projet quand il faut aller chercher la ' +
      "décision plutôt que l'attendre.",
    'Je commence par dialoguer pour comprendre les enjeux business, puis je propose la solution ' +
      "technique qui y répond. Je conçois, je livre, je recette puis j'exploite, donc je paie " +
      "moi-même le prix de mes choix d'architecture.",
    "La qualité et les chaînes d'intégration continue, je les ai définies puis améliorées dans des " +
      "équipes qui n'en avaient pas. Certifié ISTQB Foundation, et développeur autant que testeur.",
    'Côté data et IA, des sujets souvent ouverts à ma propre initiative et choisis sur le problème ' +
      'plutôt que sur la mode : règles métier contre la fraude, clustering pour la segmentation, ' +
      "réseaux de neurones pour anticiper un échec, LLM quand il faut du langage, SLM distillés d'un " +
      'modèle frontier.',
  ],
  differenciationIaAugmentee: [
    "Ma marque de fabrique : l'IA comme accélérateur, la preuve comme garde-fou.",
    "Qu'elle écrive du code, réponde à un client ou prédise un échec, une IA est dangereuse quand " +
      'elle paraît juste. Je la soumets toujours au même contrôle : critères posés avant, ' +
      'évaluations sur jeux de données, tests qui tranchent.',
  ],
}
