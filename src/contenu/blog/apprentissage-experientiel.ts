// apprentissage-experientiel.ts (jeromemarichez-fr)
// Billet porte tel quel depuis le post LinkedIn de Jerome MARICHEZ qui annonce son
// article du 15 septembre 2026. Titre = celui de l'article joint ; chapo = paragraphe 1
// du post ; corps = paragraphes 2 a 5. Formulations et ordre restent ceux du post
// (CLAUDE.md, « on le porte, on ne le reecrit pas »). Aucun tiret cadratin dans le texte
// source : rien a reformuler de ce cote.
//
// Restructure le 2026-12-02 a la demande de Jerome MARICHEZ (issue #83) : l'accroche
// (le chapo, que la page article n'affiche pas) ouvre le corps, intertitres tires de
// ses phrases, etapes et constats en listes, et un lien final vers l'article complet.
//
// Deux retraits, consignes ici : « L'article est joint. » (remplace par le lien du champ
// `source`) et la question finale « Où vivent les règles de vos agents ? » (appel a
// l'engagement de reseau social, retire comme dans plugin-claude-code.ts). `source`
// porte l'URL fournie par Jerome MARICHEZ ; `datePublication` est la date de publication
// sur ce site, la republication etant signalee par le champ `source` lui-meme.

import type { IArticle } from '@/interfaces/IArticle'

export const ARTICLE_APPRENTISSAGE_EXPERIENTIEL: IArticle = {
  slug: 'apprentissage-experientiel-et-proceduralisation-d-un-agent-de-code',
  titre: 'Apprentissage expérientiel et procéduralisation d’un agent de code',
  chapo:
    'Mon agent de code a écrit 166 leçons sur ses propres erreurs en deux mois et demi. ' +
    'Environ une sur quatre était déjà documentée quand l’erreur s’est reproduite.',
  metaDescription:
    '166 leçons écrites par un agent de code sur ses propres erreurs : écrire la règle ne ' +
    'suffit pas, ce qui compte est l’endroit où elle vit.',
  datePublication: '2026-12-02',
  source: {
    reseau: 'LinkedIn',
    url: 'https://www.linkedin.com/pulse/apprentissage-exp%C3%A9rientiel-et-proc%C3%A9duralisation-dun-agent-marichez-pd0we/',
  },
  corpsHtml: `
    <p><strong>Mon agent de code a écrit 166 leçons sur ses propres erreurs en deux mois et demi.</strong></p>
    <p>Environ une sur quatre était déjà documentée quand l’erreur s’est reproduite.</p>
    <h2>Écrire la règle ne suffit pas</h2>
    <p>Ce qui compte, c’est l’endroit où elle vit.</p>
    <p>Une phrase dans un fichier d’instructions est lue ou ne l’est pas. Un contrôle exécutable refuse l’action, et ne consomme aucun contexte.</p>
    <h2>Descendre les règles en contrôles</h2>
    <p>J’ai donc arrêté d’accumuler des règles pour les descendre en contrôles.</p>
    <ul>
      <li>Un juge relit chaque tour de conversation.</li>
      <li>L’agent rédige la leçon.</li>
      <li>Je la relis.</li>
      <li>Puis je décide si elle devient une instruction, une compétence ou un point d’accroche bloquant.</li>
    </ul>
    <h2>Deux constats en préparant la publication</h2>
    <ul>
      <li>Une règle que je croyais généralisée ne bloquait que dans deux dépôts sur six, et aucun échec ne l’avait signalé.</li>
      <li>La commande publiée pour mesurer le corpus retournait zéro sans erreur, à cause de la locale du processus.</li>
    </ul>
    <h2>Aucun gain de performance n’est annoncé</h2>
    <p>C’est un cas unique, sans groupe témoin, et le protocole d’ablation est pré-enregistré avec ses seuils pour pouvoir être réfuté.</p>
    <p>… <a href="https://www.linkedin.com/pulse/apprentissage-exp%C3%A9rientiel-et-proc%C3%A9duralisation-dun-agent-marichez-pd0we/" target="_blank" rel="noopener noreferrer">Lire la suite sur LinkedIn</a></p>
  `.trim(),
}
