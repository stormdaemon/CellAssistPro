"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { SITE } from "@/lib/site-data";

/** Clé du choix gardé dans le navigateur : lue aussi par le script de <head> (TAG_MANAGER_HEAD). */
const CLE = "celassistpro-consentement";
const SIX_MOIS_MS = 182 * 864e5;
const SIGNAUX = ["ad_storage", "ad_user_data", "ad_personalization", "analytics_storage"] as const;

type Choix = "oui" | "non";

type FenetreGoogle = Window & { gtag?: (...args: unknown[]) => void; dataLayer?: unknown[] };

/**
 * Posé dans <head> avant tout le reste : consentement refusé par défaut (mode v2 avancé),
 * le choix gardé six mois s'il existe, puis Tag Manager. Sans accord, les balises Google
 * tournent sans cookie ; avec accord, elles reçoivent les signaux « granted ».
 */
export const TAG_MANAGER_HEAD = `(function(){
window.dataLayer=window.dataLayer||[];
window.gtag=function(){window.dataLayer.push(arguments);};
var choix=null;
try{var g=JSON.parse(localStorage.getItem(${JSON.stringify(CLE)})||"null");if(g&&Date.now()-g.t<${SIX_MOIS_MS})choix=g.v;}catch(e){}
function etat(v){return{ad_storage:v,ad_user_data:v,ad_personalization:v,analytics_storage:v};}
gtag("consent","default",etat("denied"));
gtag("set","ads_data_redaction",true);
gtag("set","url_passthrough",true);
if(choix){document.documentElement.dataset.consentement=choix;if(choix==="oui")gtag("consent","update",etat("granted"));}
window.dataLayer.push({"gtm.start":Date.now(),event:"gtm.js"});
var s=document.createElement("script");s.async=true;s.src="https://www.googletagmanager.com/gtm.js?id=${SITE.gtm}";
document.head.appendChild(s);
})();`;

/** Refuser après avoir accepté retire aussi les cookies Google déjà posés sur ce domaine. */
function effacerCookiesGoogle() {
  const domaines = ["", location.hostname, `.${location.hostname.replace(/^www\./, "")}`];

  for (const morceau of document.cookie.split(";")) {
    const nom = morceau.split("=")[0].trim();

    if (!/^(_ga|_gid|_gcl|_gat)/.test(nom)) {
      continue;
    }

    for (const domaine of domaines) {
      document.cookie = `${nom}=; Max-Age=0; path=/${domaine ? `; domain=${domaine}` : ""}`;
    }
  }
}

/** Bandeau cookies : Accepter et Refuser pèsent le même poids, comme le demande la CNIL. */
export function Consentement() {
  const [visible, setVisible] = useState(false);
  const premierBouton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    // Le choix n'est lisible qu'au navigateur : le bandeau apparaît juste après le premier affichage.
    const apparition = document.documentElement.dataset.consentement
      ? 0
      : requestAnimationFrame(() => setVisible(true));

    // « Gérer les cookies » (pied de page, politique de confidentialité) rouvre le bandeau.
    function ouvrir(event: MouseEvent) {
      const lien = (event.target as Element | null)?.closest("[data-consent-ouvrir]");

      if (lien) {
        event.preventDefault();
        setVisible(true);
        requestAnimationFrame(() => premierBouton.current?.focus());
      }
    }

    document.addEventListener("click", ouvrir);
    return () => {
      cancelAnimationFrame(apparition);
      document.removeEventListener("click", ouvrir);
    };
  }, []);

  function choisir(valeur: Choix) {
    const w = window as FenetreGoogle;
    const etat = valeur === "oui" ? "granted" : "denied";

    try {
      localStorage.setItem(CLE, JSON.stringify({ v: valeur, t: Date.now() }));
    } catch {
      // Stockage bloqué : le bandeau reviendra à la prochaine visite.
    }

    document.documentElement.dataset.consentement = valeur;
    w.gtag?.("consent", "update", Object.fromEntries(SIGNAUX.map((signal) => [signal, etat])));

    if (valeur === "non") {
      effacerCookiesGoogle();
    }

    setVisible(false);
  }

  if (!visible) {
    return null;
  }

  return (
    <section aria-label="Cookies" className="consentement">
      <p>
        Avec votre accord, le site mesure l’efficacité de ses annonces Google grâce à des cookies Google Ads et
        Google Analytics. Sans accord, aucun cookie de mesure n’est déposé.{" "}
        <Link href="/politique-confidentialite#cookies">En savoir plus</Link>
      </p>
      <div className="consentement__choix">
        <button className="button button--outline" onClick={() => choisir("oui")} ref={premierBouton} type="button">
          Accepter
        </button>
        <button className="button button--outline" onClick={() => choisir("non")} type="button">
          Refuser
        </button>
      </div>
    </section>
  );
}

/** Une réservation confirmée dans l'agenda Calendly part au dataLayer, pour les conversions Google Ads. */
export function signalerRendezVous() {
  const w = window as FenetreGoogle;
  w.dataLayer?.push({ event: "rdv_calendly" });
}
