import type { IExperience } from '../../interfaces/IExperience'

// Mission en cours, ajoutee a la demande de Jerome MARICHEZ (2026-12-02, issue #71).
// Contenu repris de son texte LinkedIn ; la date se limite a l'annee, a sa demande.
// « Gherkin » est retire de la ligne sur les tests : terme absent des CV, donc dans
// la table des interdits du CLAUDE.md. Aucune stack listee, pour ne rien inventer.
export const decathlon: IExperience = {
  periode: '2026',
  entreprise: 'Decathlon',
  secteur: "Distribution d'articles de sport",
  statut: 'independant',
  posteIntitule: 'Technical Product Manager',
  contexte: [
    "Mission sur site à Villeneuve-d'Ascq.",
    'Échanges avec des interlocuteurs francophones et non francophones.',
  ],
  realisations: [
    "Distillation d'un modèle frontier vers des modèles légers, avec routage par classification. " +
      'Qualité maintenue et mesurée par des évaluations sur jeux de données.',
    "Benchmark des modèles et validation par les tests avant le déploiement d'une solution d'IA.",
    "Décisions d'architecture rédigées en ADR (Architecture Decision Records), pipelines CI/CD mis " +
      'en place.',
    "Écriture automatisée de scénarios de test, couverture partielle mais fiable sur ce qu'elle " +
      'couvre.',
    "Cadrage des usages de l'IA : gestion des biais, limites techniques, choix des cas d'usage.",
  ],
  stackTechnique: [],
  encadrement: null,
}
