/*
 * Intention : les textes longs du site (profil, methode, chapo des axes, contexte
 * des experiences) sont rendus en paragraphes distincts, et l'annotation qui porte
 * la phrase distinctive est remontee (issue #36). On DECOUPE, on ne reecrit pas :
 * la jointure par espace des paragraphes doit redonner le texte d'origine, fige ici
 * mot pour mot, et aucune coupe ne tombe ailleurs qu'a un point existant.
 *
 * Cas couverts :
 * - A propos : aucune annotation (aside), la phrase vit dans le profil sans doublon
 *   (issue #49, decision de Jerome MARICHEZ) ; un <p> par entree
 *   de `profil.paragraphes` (5) ; texte d'origine intact ; methode en 2 paragraphes.
 * - Accueil : aucune annotation (aside), retiree a la demande de Jerome MARICHEZ ;
 *   `differenciationIaAugmentee` rend 2 paragraphes, `axesChapo` un seul.
 * - ExperienceBloc : un <p> par entree de `contexte` (2), texte d'origine intact.
 * Pas de mock : les vraies donnees de `src/contenu`. Niveau : unitaire.
 *
 * Test ecrit par l'assistant sur delegation de Jerome MARICHEZ en session
 * (2026-10-04, issue #36). Textes de reference mis a jour par l'assistant, sur
 * delegation de Jerome MARICHEZ en session (2026-12-02, issue #69) : nouvelle
 * « marque de fabrique », chapo des axes reduit a sa premiere phrase ; contexte de
 * la mission Decathlon ajoute (issue #71) ; profil d'A propos mis en coherence
 * (issue #73). L'intention
 * (decouper sans reecrire) est inchangee.
 */
import { render, screen } from '@testing-library/react'
import { ExperienceBloc } from '@/components/ExperienceBloc'
import { accroches } from '@/contenu/accroches'
import { experiences } from '@/contenu/experiences'
import { profil } from '@/contenu/profil'
import { AccueilView } from '@/views/AccueilView'
import { AProposView } from '@/views/AProposView'

const PROFIL_ORIGINE =
  "Ingénieur logiciel et chef de projet, dix ans d'expérience, le plus souvent en petite équipe " +
  "ou en autonomie complète. Lead tech sur le produit que j'ai conçu, ingénieur fullstack sur ceux " +
  "que je n'ai pas créés, Technical Product Manager en mission, chef de projet quand il faut aller " +
  "chercher la décision plutôt que l'attendre. " +
  'Je commence par dialoguer pour comprendre les enjeux business, puis je propose la solution ' +
  "technique qui y répond. Je conçois, je livre, je recette puis j'exploite, donc je paie moi-même " +
  "le prix de mes choix d'architecture. La qualité et les chaînes d'intégration continue, je les ai " +
  "définies puis améliorées dans des équipes qui n'en avaient pas. Certifié ISTQB Foundation, et " +
  'développeur autant que testeur. Côté data et IA, des sujets souvent ouverts à ma propre ' +
  'initiative et choisis sur le problème plutôt que sur la mode : règles métier contre la fraude, ' +
  'clustering pour la segmentation, réseaux de neurones pour anticiper un échec, LLM quand il faut ' +
  "du langage, SLM distillés d'un modèle frontier."

const IA_ORIGINE =
  "Ma marque de fabrique : l'IA comme accélérateur, la preuve comme garde-fou. " +
  "Qu'elle écrive du code, réponde à un client ou prédise un échec, une IA est dangereuse quand " +
  'elle paraît juste. Je la soumets toujours au même contrôle : critères posés avant, ' +
  'évaluations sur jeux de données, tests qui tranchent.'

const CHAPO_ORIGINE = 'Ces quatre axes ne sont pas quatre métiers mis côte à côte.'

const CONTEXTES_ORIGINE: Record<string, string> = {
  Decathlon:
    "Mission sur site à Villeneuve-d'Ascq. Échanges avec des interlocuteurs francophones et non " +
    'francophones.',
  Acetelecom:
    'Éditeur lillois de campagnes multicanales vendues à des grands comptes de la distribution, de ' +
    "l'assurance et de la banque. Équipe de trois, deux développeurs et un PO, sans QA, sans équipe " +
    "data et sans ops. Lead tech sur Sms En Masse, la plateforme SaaS neuve dont j'ai porté " +
    "l'architecture et la démarche qualité. Ingénieur fullstack sur l'application mobile grand public " +
    'Prézage et sur MailingVox, la plateforme historique en production depuis 2008.',
  Truffle:
    'Fonds de capital-risque parisien, vitrines lues par des investisseurs et par la presse ' +
    "spécialisée. Mission menée en indépendant, de la vente à la livraison, avec l'existant d'une " +
    "agence digitale parisienne d'environ 70 personnes à reprendre.",
  Verhoeven:
    'Maison de joaillerie vendant en boutique et en ligne des pièces souvent uniques, où un stock ' +
    'faux se paie en survente. Site marchand développé sur mesure. Poste unique sur le périmètre ' +
    'digital, en lien direct avec la direction et la boutique.',
}

const textes = (paragraphes: NodeListOf<Element> | Element[]) =>
  Array.from(paragraphes).map((p) => p.textContent)

describe('profil et accroches, decoupes sans reecriture', () => {
  it("profil.paragraphes : 5 entrees dont la jointure redonne le texte d'origine", () => {
    expect(profil.paragraphes).toHaveLength(5)
    expect(profil.paragraphes.join(' ')).toBe(PROFIL_ORIGINE)
  })

  it("differenciationIaAugmentee : 2 entrees, texte d'origine intact", () => {
    expect(profil.differenciationIaAugmentee).toHaveLength(2)
    expect(profil.differenciationIaAugmentee.join(' ')).toBe(IA_ORIGINE)
  })

  it("axesChapo : 1 entree, texte d'origine intact", () => {
    expect(accroches.axesChapo).toHaveLength(1)
    expect(accroches.axesChapo.join(' ')).toBe(CHAPO_ORIGINE)
  })
})

describe('AProposView', () => {
  it('ne rend aucune annotation : la phrase reste dans le profil, sans doublon', () => {
    const { container } = render(<AProposView />)
    expect(container.querySelectorAll('aside')).toHaveLength(0)
  })

  it("rend un <p> par entree du profil, texte d'origine intact", () => {
    render(<AProposView />)
    const rendus = profil.paragraphes.map((texte) => screen.getByText(texte, { selector: 'p' }))
    expect(rendus).toHaveLength(5)
    expect(textes(rendus).join(' ')).toBe(PROFIL_ORIGINE)
  })

  it('rend la methode en 2 paragraphes', () => {
    render(<AProposView />)
    for (const texte of profil.differenciationIaAugmentee) {
      expect(screen.getByText(texte, { selector: 'p' })).toBeTruthy()
    }
  })
})

describe('AccueilView', () => {
  // jsdom n'implemente pas matchMedia, que la tasse interroge : polyfill de
  // l'environnement, pas une doublure de module.
  beforeAll(() => {
    window.matchMedia = (requete: string) =>
      ({
        matches: false,
        media: requete,
        addEventListener: () => {},
        removeEventListener: () => {},
      }) as unknown as MediaQueryList
  })

  it('ne rend aucune annotation, et garde le lien « Telecharger le CV »', () => {
    const { container } = render(<AccueilView />)
    expect(container.querySelectorAll('aside')).toHaveLength(0)
    expect(screen.getByRole('link', { name: 'Télécharger le CV (PDF)' })).toBeTruthy()
  })

  it('rend la methode en 2 paragraphes et le chapo des axes en 1', () => {
    render(<AccueilView />)
    for (const texte of [...profil.differenciationIaAugmentee, ...accroches.axesChapo]) {
      expect(screen.getByText(texte, { selector: 'p' })).toBeTruthy()
    }
    expect(profil.differenciationIaAugmentee).toHaveLength(2)
    expect(accroches.axesChapo).toHaveLength(1)
  })
})

describe('ExperienceBloc', () => {
  it.each(experiences.map((e) => [e.entreprise, e] as const))(
    "%s : un <p> par entree de contexte, texte d'origine intact",
    (entreprise, experience) => {
      render(<ExperienceBloc experience={experience} />)
      expect(experience.contexte).toHaveLength(2)
      const rendus = experience.contexte.map((texte) => screen.getByText(texte, { selector: 'p' }))
      expect(rendus).toHaveLength(2)
      const cle = Object.keys(CONTEXTES_ORIGINE).find((k) => entreprise.includes(k))
      expect(cle).toBeDefined()
      expect(textes(rendus).join(' ')).toBe(CONTEXTES_ORIGINE[cle as string])
    },
  )
})
