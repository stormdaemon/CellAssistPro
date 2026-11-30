import type { Metadata } from "next";
import Link from "next/link";
import { SceneClasse } from "@/components/papeterie/scenes";
import { PageHero } from "@/components/site/page-hero";
import { pageMetadata } from "@/lib/metadata";
import { SITE } from "@/lib/site-data";

export const metadata: Metadata = pageMetadata("privacy");

export default function PrivacyPage() {
  return (
    <main data-chemise="gris">
      <PageHero objet={<SceneClasse />} eyebrow="RGPD" title="Politique de confidentialité">
        <p>
          Vos données servent uniquement à répondre à vos demandes et à organiser vos rendez-vous.
          L’auto-diagnostic ne collecte rien&nbsp;: ses calculs se font dans votre navigateur.
        </p>
      </PageHero>

      <section className="section section--white">
        <div className="container legal-content">
          <h2>Responsable du traitement</h2>
          <p>
            Le responsable du traitement est Céline Bardan, entrepreneur individuel, qui exerce sous le nom
            commercial CelAssistPro. Son adresse et son SIREN figurent dans les{" "}
            <Link href="/mentions-legales">mentions légales</Link>.
          </p>

          <h2>Données collectées</h2>
          <p>
            <strong>Formulaire de contact</strong> (page contact)&nbsp;: nom, courriel, téléphone (facultatif, si vous
            souhaitez être rappelé), secteur d’activité, ancienneté de l’entreprise, besoin exprimé, origine du
            contact et message libre. S’y ajoutent, sans cookie, le site d’où vous êtes arrivé (par exemple un
            moteur de recherche), la première page consultée et celle lue juste avant la page contact&nbsp;; ces trois
            indications accompagnent aussi la prise de rendez-vous. Merci de ne pas indiquer de données bancaires ni de numéros d’identité dans
            le message.
          </p>
          <p>
            <strong>Prise de rendez-vous</strong>&nbsp;: les informations saisies dans l’agenda Calendly, notamment vos
            nom et courriel, ainsi que le créneau choisi.
          </p>
          <p>
            <strong>Auto-diagnostic</strong> (page diagnostic)&nbsp;: aucune donnée n’est collectée. Vos réponses sont
            calculées dans votre navigateur&nbsp;; elles ne sont ni transmises ni enregistrées par le site.
          </p>
          <p>
            <strong>Données de connexion</strong>&nbsp;: pour diffuser le site, l’hébergeur traite des données techniques
            de connexion, dont votre adresse IP.
          </p>

          <h2>Finalités et bases légales</h2>
          <p>
            Les données du formulaire et de la prise de rendez-vous servent à répondre à votre demande, organiser le
            diagnostic de 15&nbsp;minutes, établir un devis personnalisé et assurer le suivi commercial que vous avez
            demandé. Elles sont traitées sur la base de mesures précontractuelles prises à votre demande et de
            l’intérêt légitime à répondre aux demandes reçues.
          </p>

          <h2>Destinataires et sous-traitants</h2>
          <p>
            <strong>Netlify, Inc.</strong>&nbsp;: hébergement du site et réception des messages du formulaire de contact,
            par le service Netlify Forms.
          </p>
          <p>
            <strong>Calendly</strong>&nbsp;: prise de rendez-vous, agenda intégré à la page contact et liens de réservation.
          </p>
          <p>
            <strong>Google Ireland Limited</strong>&nbsp;: mesure des campagnes Google Ads (Google Tag Manager, Google
            Ads, Google Analytics), seulement avec votre accord pour les cookies.
          </p>
          <p>Les accès aux données sont limités aux personnes habilitées.</p>

          <h2>Transferts hors de l’Union européenne</h2>
          <p>
            Certains prestataires, dont Netlify, Inc. et Google LLC, établis aux États-Unis, peuvent traiter des données hors de
            l’Union européenne. Ces transferts sont encadrés par les garanties prévues par le RGPD&nbsp;; le détail figure
            dans les politiques de confidentialité des éditeurs.
          </p>

          <h2>Durée de conservation</h2>
          <p>
            Les données de prospects sont conservées le temps nécessaire au suivi de la demande, puis supprimées ou
            archivées selon les obligations applicables. À défaut d’échange actif, une durée maximale de trois ans
            est retenue.
          </p>

          <h2>Vos droits</h2>
          <p>
            Vous pouvez demander l’accès, la rectification, l’effacement, la limitation, la portabilité ou
            l’opposition au traitement de vos données en écrivant à{" "}
            <a href={`mailto:${SITE.email}`}>{SITE.email}</a>. Vous pouvez aussi introduire une réclamation auprès de
            la CNIL, sur <a href="https://www.cnil.fr">cnil.fr</a>.
          </p>

          <h2 id="cookies">Cookies et mesure d’audience</h2>
          <p>
            Le site diffuse des annonces Google Ads. Pour savoir quelles annonces amènent des appels, des messages et
            des rendez-vous, il utilise Google Tag Manager, Google Ads et Google Analytics, fournis par Google Ireland
            Limited. Ces outils ne déposent de cookie qu’avec votre accord, donné dans le bandeau affiché à votre
            première visite.
          </p>
          <ul>
            <li>
              <strong>Si vous acceptez&nbsp;:</strong> des cookies Google (_gcl_*, _ga, _ga_*) enregistrent l’annonce
              qui vous a amené et les pages consultées, pendant 13&nbsp;mois au plus.
            </li>
            <li>
              <strong>Si vous refusez&nbsp;:</strong> aucun cookie de mesure n’est déposé. Google reçoit seulement des
              signaux sans identifiant, qui ne permettent pas de vous reconnaître.
            </li>
          </ul>
          <p>
            Votre choix est gardé six mois dans votre navigateur. Vous pouvez le changer à tout moment avec le lien
            «&nbsp;Gérer les cookies&nbsp;» en bas de chaque page, ou ici&nbsp;:{" "}
            <a data-consent-ouvrir="" href="#cookies">
              gérer les cookies
            </a>
            .
          </p>
          <p>
            La page contact intègre l’agenda Calendly&nbsp;: lorsque vous l’utilisez, Calendly peut déposer ses propres
            cookies, soumis à son propre bandeau et à sa politique de confidentialité.
          </p>

          <h2>Mise à jour</h2>
          <p>Dernière mise à jour&nbsp;: 30&nbsp;novembre 2026.</p>
        </div>
      </section>
    </main>
  );
}
