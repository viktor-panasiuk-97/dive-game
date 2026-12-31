#!/usr/bin/env bash
# Runs in WSL on the server PC: all checks, then the production AAB of the bundled `main`.
set -eo pipefail
[ -s ~/.sentry-token ] && export SENTRY_AUTH_TOKEN=$(tr -d "\r\n " < ~/.sentry-token)
export ANDROID_HOME=$HOME/Android/Sdk ANDROID_SDK_ROOT=$HOME/Android/Sdk
export EAS_LOCAL_BUILD_WORKINGDIR=$HOME/eas-work-subdrill
rm -rf ~/subdrill ~/eas-work-subdrill ~/subdrill-production.aab /tmp/metro-* /tmp/haste-map-* /mnt/e/Android/subdrill-production.aab
git clone -q -b main /mnt/e/subdrill.bundle ~/subdrill
cd ~/subdrill
git log --oneline -1
npm ci --no-audit --no-fund 2>&1 | tail -3
npm run check
CI=1 npx --yes eas-cli@latest build --local -p android --profile production --non-interactive --output $HOME/subdrill-production.aab
cp ~/subdrill-production.aab /mnt/e/Android/subdrill-production.aab
