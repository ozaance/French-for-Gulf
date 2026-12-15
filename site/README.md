# French for Gulf — site

Page d'accueil de French for Gulf : Next.js (App Router) + TypeScript, sans backend, base de données ni paiement.
Le design reprend tel quel le dossier `../FrenchForGulf-handoff/` (`styles/tokens.css` et `styles/home.css` en sont des copies, sans modification).

## Installer et lancer

Il faut Node.js 20 ou plus récent.

```bash
npm install
npm run dev        # http://localhost:3000 (redirige vers /en)
npm run build      # build de production
npm start          # sert le build de production
npm run lint
```

Routes : `/en`, `/fr`, `/ar`. `/` redirige vers `/en` (voir `next.config.ts`).

En production, définir `NEXT_PUBLIC_SITE_URL` (par ex. `https://www.exemple.com`), utilisée pour les liens canonical et hreflang.

## Où modifier quoi

| Quoi | Fichier |
| --- | --- |
| Textes anglais | `content/en.ts` (texte de référence) |
| Textes français | `content/fr.ts` |
| Textes arabes | `content/ar.ts` |
| Tous les prix (programmes, examens, prix par leçon) | `lib/pricing.ts` |
| URL Instagram, URL du site, langues | `lib/site.ts` |
| Envoi d'une demande de cours d'essai | `lib/booking.ts` → `submitBookingRequest()` |
| Photos et logo | `public/images/` |
| Styles | `styles/home.css` (référence validée), ajouts dans `styles/globals.css` |

Un texte modifié dans une langue doit l'être aussi dans les deux autres : TypeScript signale toute clé manquante au build.

Le montant des prix vient de `lib/pricing.ts`. La façon de l'écrire dépend de la langue (`price` dans chaque fichier `content/*.ts` : « €290 » en anglais et en arabe, « 290 € » en français). Les textes autour d'un prix (par ex. « ≈ €73 per lesson ») sont de petites fonctions dans ces mêmes fichiers.

### Règles de contenu (à ne pas enfreindre)

- Aucun faux témoignage, aucune statistique, aucune qualification ou garantie inventée.
- Aucun prix pour le cours d'essai : le bouton dit seulement « Book a Trial Lesson ».
- Le texte de la garantie (`guarantee.text`) reprend le brief mot pour mot.

## Structure

```
app/[locale]/layout.tsx   <html lang dir>, polices, métadonnées, hreflang
app/[locale]/page.tsx     assemble les sections
components/               Header, Hero, Programs, ProgramCard, TwelveWeekCard, GuaranteeBand,
                          Exams, ExamCard, HowItWorks, Approach, CtaBand, Footer,
                          BookingDialog, BookButton, SiteProvider, LaurelBadge, EiffelLineArt
content/                  textes par langue (en, fr, ar) ; content/index.ts retombe sur l'anglais si une langue vaut null
lib/                      site.ts, pricing.ts, booking.ts
```

- Polices : Cormorant Garamond et Jost, plus Noto Naskh Arabic (titres) et IBM Plex Sans Arabic (texte) pour l'arabe. Toutes sont servies localement via `@fontsource`, sans aucune requête vers Google Fonts. Les polices arabes ne sont téléchargées que sur `/ar`.
- Arabe (`styles/globals.css`) : pas d'italique, pas d'espacement entre les lettres (il casserait les liaisons), interlignes plus grands pour les titres.
- Téléphone (`styles/globals.css`, section « Phones ») : vérifié de 320 à 430 px dans les trois langues, sans défilement horizontal. Ajouts à la référence : en-tête resserré sous 380 px (sous 340 px, le sélecteur de langue ne montre que le globe), cartes programmes et examens resserrées, zones tactiles de 44 px pour les liens dans les cartes et le logo, hauteur du dialogue et du menu en `dvh` (barre d'adresse mobile), pas d'effet de survol « collé » sur écran tactile.
- Menu : le hamburger s'affiche dès 1100 px, et non 900 px comme dans la référence. Entre 901 et 1100 px, les liens, le sélecteur de langue et le bouton ne tenaient pas (déjà en anglais, encore moins en français). Le reste de la mise en page garde les points de rupture 1100 / 900 / 640.
- RTL : `/ar` pose `dir="rtl"`. Le CSS n'utilise que des propriétés logiques ; les variables `--fx` / `--nx` inversent les flèches et le fondu du hero.
- Le badge laurier et la ligne Tour Eiffel sont repris des fichiers `assets/*.svg` du handoff, intégrés en SVG inline (`components/LaurelBadge.tsx`, `components/EiffelLineArt.tsx`) pour que le CSS puisse les colorer et animer le tracé.
- Le changement de langue recharge la page complète (`<a>` simple, pas `next/link`) : la langue change `<html lang dir>`, et une navigation côté client garderait l'ancienne page cachée dans le DOM.

## Ce qui reste à faire

1. **Méthode de réservation** : pas encore choisie (calendrier, WhatsApp ou e-mail). Pour l'instant, le formulaire n'envoie rien et affiche « Merci — thank you » avec la mention « nothing was sent ». Pour brancher la vraie méthode, remplacer uniquement le corps de `submitBookingRequest()` dans `lib/booking.ts`, puis retirer les mentions « Prototype only » (`booking.protoNote`, `booking.doneNote`, `booking.doneLead`) dans `content/en.ts`.
2. **URL Instagram** : renseigner `instagramUrl` dans `lib/site.ts`. L'icône du footer n'apparaît que si la valeur n'est pas vide.
3. **Logo SVG officiel** : le site utilise `public/images/logo-white.png`. Les `logo-*.svg` du handoff sont à corriger : ne pas les utiliser. Quand le SVG officiel du client sera là, remplacer le fichier dans `components/Logo.tsx`.
4. **Vraies photos** : les cinq photos sont générées par IA (Higgsfield). Elles portent toutes `data-provisional="ai-generated"`, et un commentaire les signale dans le code (`grep -rn ai-generated components`). Il faut faire valider leur usage par la cliente ou les remplacer par des photos sous licence ou commandées avant la mise en ligne. Garder les mêmes noms de fichiers, ou mettre à jour les chemins dans `Hero.tsx`, `Programs.tsx`, `TwelveWeekCard.tsx` et `Approach.tsx`.
5. **Relecture des traductions** : les textes français et arabes ont été traduits à partir de l'anglais. Ils doivent être relus par la cliente et, pour l'arabe, par un locuteur natif avant la mise en ligne. Noms des programmes en arabe : « الانطلاقة » (Kickstart), « تحدي الـ12 أسبوعًا », « تحدي الثنائي ». En français, Kickstart et Challenge Duo sont gardés tels quels.
6. **Autres points ouverts avec la cliente** : formulation de la promesse Kickstart (« Learn your first words in French. », cellule coupée dans le PDF), prix du cours d'essai, coordonnées et pages légales, favicon de la marque, vrais témoignages (seulement s'ils sont authentiques).
7. **Accessibilité, à compléter** : validation inline des champs avec `aria-describedby` (pour l'instant, c'est la validation native du navigateur), puis un audit automatique et un test avec lecteur d'écran.
