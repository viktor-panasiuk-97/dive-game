# Before release

Checklist for the first Google Play release of **SubDrill: Deep Sea Miner** (`com.subdrill.app`).

## 1. Name

- [ ] Search for "SubDrill" in the USPTO, EUIPO and WIPO trademark databases. The package can't be changed after the first upload to Play.

## 2. Secrets

On [expo.dev](https://expo.dev/accounts/viktor.panasiuk97/projects/subdrill), for both `preview` and `production`:

- [ ] `ENGINE_PACKAGES_TOKEN` (`read:packages`): installs the private engine
- [ ] `SENTRY_AUTH_TOKEN`: uploads source maps
- [ ] `EXPO_PUBLIC_SENTRY_DSN`: enables crash reports (value in `.env.local`)

GitHub Actions secrets, only for the preview workflow:

- [ ] `ENGINE_PACKAGES_TOKEN`
- [ ] `EXPO_TOKEN`

## 3. Code

- [ ] `npm run check` passes
- [ ] Commit and push the game repo
- [ ] Commit and push the privacy policy (`viktor-panasiuk-97.github.io` repo), then check the [live page](https://viktor-panasiuk-97.github.io/deep-dive/privacy-policy.html)

## 4. Preview build

- [ ] `npm run build:preview`
- [ ] Test on a phone: navigation, sound, saves after a restart, brightness, both languages
- [ ] Check that Sentry receives a test error with a readable stack trace

## 5. Play Console

- [ ] Create the app with the title `SubDrill: Deep Sea Miner`
- [ ] Short description (80 characters max) and full description
- [ ] `store/icon-512.png` and `store/feature-graphic.png`
- [ ] Phone screenshots
- [ ] Privacy policy URL
- [ ] Data safety form: include Sentry crash reports and Expo update requests
- [ ] Content rating, target audience and ads declaration (no ads)
- [ ] Check whether the developer account must run a closed test before production access

## 6. Release

- [ ] `npm run build:production`
- [ ] Upload the AAB to internal testing and install it from Play
- [ ] Promote it to production
