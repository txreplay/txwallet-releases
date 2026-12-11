# txwallet-releases

**txWallet** est une application Android qui réunit le portefeuille d'un foyer de deux personnes : cartes de
fidélité, bons d'achat et liste de courses, plus des listes de cadeaux partagées avec toute la famille. En caisse, la carte s'affiche dans son format
d'origine, en plein écran et luminosité au maximum ; le solde des bons se calcule à partir des utilisations.
Tout se synchronise entre les deux téléphones et reste consultable sans réseau.

Ce dépôt sert à **distribuer l'app** : il contient les APK signés publiés par la CI, et le site de présentation.
Le code source de l'app n'est pas public.

🌐 **Site : https://txreplay.github.io/txwallet-releases/** — fonctionnalités, écrans, guide d'installation, nouveautés.

## Télécharger

La dernière version est sur la page **[Releases](https://github.com/txreplay/txwallet-releases/releases/latest)**,
dans la section *Assets* (`txwallet-x.y.z.apk`).

- Android **7.0** minimum, processeur ARM (`arm64-v8a` ou `armeabi-v7a`) : presque tous les téléphones.
- Connexion avec un compte Google. Gratuit, sans pub.
- Sur iPhone ou ordinateur : la version web, [txwallet.pages.dev](https://txwallet.pages.dev), sans scan ni import de captures.

## Installer

1. Télécharge l'APK depuis le téléphone, puis ouvre-le.
2. Android demande d'autoriser les installations depuis cette source (navigateur ou app Fichiers) : accepte.
3. Play Protect peut afficher un avertissement, comme pour toute app hors Play Store :
   *Plus de détails → Installer quand même*.

Chaque release indique l'empreinte **SHA-256** de l'APK. Pour vérifier le fichier depuis un ordinateur :

```sh
shasum -a 256 txwallet-x.y.z.apk
```

## Mises à jour automatiques avec Obtainium

[Obtainium](https://github.com/ImranR98/Obtainium) suit les releases GitHub et installe les nouvelles versions :
*Ajouter une app* → colle `https://github.com/txreplay/txwallet-releases` → *Ajouter* → *Installer*.

> Installe chaque nouvelle version **par-dessus** l'ancienne. Les données du foyer sont synchronisées :
> désinstaller n'efface que ce qui n'a pas encore été envoyé, faute de réseau.

## Signaler un problème

Bug, capture mal lue, idée ou question : [ouvre une issue](https://github.com/txreplay/txwallet-releases/issues/new/choose)
(un modèle par type), ou passe par le [formulaire du site](https://txreplay.github.io/txwallet-releases/#contact).
Les issues sont publiques : n'y mets jamais de numéro de carte, de code de bon ni de PIN.

## Contenu du dépôt

| Emplacement | Rôle |
|---|---|
| [Releases](https://github.com/txreplay/txwallet-releases/releases) | APK signés, publiés à chaque tag par la CI de l'app. |
| `docs/` | Site de présentation, servi par GitHub Pages. |
| `.github/ISSUE_TEMPLATE/` | Modèles d'issue : bug, capture mal lue, idée, question. |

---

txWallet est un projet indépendant, non affilié aux enseignes citées. Fiches produits : [Open Food Facts](https://world.openfoodfacts.org).
