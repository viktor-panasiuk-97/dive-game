# Builds on the server PC

Preview APK below; Play internal testing release at the end.

`eas build --local` in WSL on the second Windows PC. It uses no EAS cloud build. Only committed `main` is built.

**Always create fresh build.** Delete the previous APK on this PC and on the server, and the build folders in WSL, then build again. Never install an APK left from an earlier run.

```bash
rm -f E:/Claude/apk/subdrill-preview.apk
ssh admin@192.168.0.22 'del /q E:\Android\subdrill-preview.apk & wsl -d Ubuntu -- bash -c "rm -rf ~/subdrill ~/eas-work-subdrill ~/subdrill-preview.apk /tmp/metro-* /tmp/haste-map-*"'
```

## Access

- `ssh admin@192.168.0.22` from the local network (key auth, no password). The remote shell is `cmd.exe`.
- Builds run in WSL (`wsl -d Ubuntu`).
- Run the build in the foreground: a detached job is killed when the SSH session ends.

## What WSL has

- Node, JDK 17, Android SDK in `~/Android/Sdk`
- Expo login (`npx eas-cli@latest whoami`)
- `~/.npmrc` with a `read:packages` token for the engine package
- `~/.sentry-token`: Sentry organization token (`selfemployed-92`), uploads source maps

Local builds can't read EAS variables with `Secret` visibility, so the tokens come from these files.

## Script

`E:\Android\wsl-subdrill-preview.sh` on the server:

```bash
set -eo pipefail
[ -s ~/.sentry-token ] && export SENTRY_AUTH_TOKEN=$(tr -d "\r\n " < ~/.sentry-token)
export ANDROID_HOME=$HOME/Android/Sdk ANDROID_SDK_ROOT=$HOME/Android/Sdk
export EAS_LOCAL_BUILD_WORKINGDIR=$HOME/eas-work-subdrill
rm -rf ~/subdrill ~/eas-work-subdrill ~/subdrill-preview.apk
git clone -q -b main /mnt/e/subdrill.bundle ~/subdrill
cd ~/subdrill
git log --oneline -1
npm ci --no-audit --no-fund 2>&1 | tail -3
CI=1 npx --yes eas-cli@latest build --local -p android --profile preview --non-interactive --output $HOME/subdrill-preview.apk
cp ~/subdrill-preview.apk /mnt/e/Android/subdrill-preview.apk
```

## Run

From the project folder on this PC (Git Bash):

```bash
git bundle create subdrill.bundle main
scp subdrill.bundle admin@192.168.0.22:E:/subdrill.bundle
rm subdrill.bundle
ssh -o ServerAliveInterval=30 admin@192.168.0.22 "wsl -d Ubuntu -- bash /mnt/e/Android/wsl-subdrill-preview.sh"
scp admin@192.168.0.22:E:/Android/subdrill-preview.apk E:/Claude/apk/
adb install -r E:/Claude/apk/subdrill-preview.apk
```

The package is `com.subdrill.app.preview`.

## Play internal testing release

```bash
npm run release:internal                                  # build and upload
npm run release:internal -- E:/Claude/aab/<file>.aab      # only upload, e.g. after a failed upload
```

`scripts/release-internal.sh` sends committed `main` to the server, where `scripts/server/build-production.sh` runs `npm run check` and builds the production AAB in WSL. It then copies the AAB to `E:/Claude/aab/` and runs `eas submit` with the `internal` profile of `eas.json`. EAS bumps `versionCode`. Release notes and the promotion to production are done in Play Console.

It needs:

- an EAS login on this PC
- the Google service account key in `.secrets/google-play-submit.json` (gitignored; never commit it)
- the app `com.subdrill.app` in Play Console, with the service account allowed to release it. If Play rejects the first upload through the API, upload that AAB by hand once.
