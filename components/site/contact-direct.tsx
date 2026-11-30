import type { ReactNode } from "react";
import { Mail, Phone } from "lucide-react";
import { SITE } from "@/lib/site-data";

/** Le courriel s'ouvre avec un objet déjà rempli : Céline sait d'où vient le message. */
export const MAILTO = `mailto:${SITE.email}?subject=${encodeURIComponent("Prise de contact depuis celassistpro.fr")}`;

/**
 * `data-contact` et `data-emplacement` servent au suivi des clics (Tag Manager) :
 * quel moyen de contact, depuis quel endroit de la page.
 */
type Emplacement = "entete" | "menu" | "dock" | "fin-de-page" | "article" | "pied" | "contact" | "page";

export function LienAppel({
  emplacement,
  className,
  children,
}: {
  emplacement: Emplacement;
  className?: string;
  children?: ReactNode;
}) {
  return (
    <a
      className={className}
      data-contact="appel"
      data-emplacement={emplacement}
      href={SITE.phoneHref}
    >
      <Phone aria-hidden="true" />
      {children ?? <span>{SITE.phone}</span>}
    </a>
  );
}

export function LienEmail({
  emplacement,
  className,
  children,
}: {
  emplacement: Emplacement;
  className?: string;
  children?: ReactNode;
}) {
  return (
    <a className={className} data-contact="email" data-emplacement={emplacement} href={MAILTO}>
      <Mail aria-hidden="true" />
      {children ?? <span>{SITE.email}</span>}
    </a>
  );
}

/** Sous un bouton de rendez-vous : la même personne, sans passer par l'agenda. */
export function ContactDirect({
  emplacement = "page",
  intro = "Ou tout de suite, sans rendez-vous :",
}: {
  emplacement?: Emplacement;
  intro?: string;
}) {
  return (
    <div className="contact-direct">
      <p className="contact-direct__intro">{intro}</p>
      <div className="contact-direct__liens">
        <LienAppel className="button button--outline contact-direct__lien" emplacement={emplacement}>
          <span>
            Appeler Céline <small>{SITE.phone}</small>
          </span>
        </LienAppel>
        <LienEmail className="button button--outline contact-direct__lien" emplacement={emplacement}>
          <span>
            Écrire à Céline <small>{SITE.email}</small>
          </span>
        </LienEmail>
      </div>
    </div>
  );
}

/** Toujours à portée de pouce : une barre en bas sur téléphone, deux onglets sur le côté ailleurs. */
export function ContactDock() {
  return (
    <aside aria-label="Contacter Céline" className="contact-dock">
      <LienAppel className="contact-dock__lien contact-dock__lien--appel" emplacement="dock">
        <span>
          Appeler <span className="contact-dock__detail">{SITE.phone}</span>
        </span>
      </LienAppel>
      <LienEmail className="contact-dock__lien contact-dock__lien--email" emplacement="dock">
        <span>
          Écrire <span className="contact-dock__detail">un e-mail</span>
        </span>
      </LienEmail>
    </aside>
  );
}
