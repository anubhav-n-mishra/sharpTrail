#!/usr/bin/env bash
set -euo pipefail

# Use the same SDK on Vercel and CI. Hashes come from Microsoft's .NET 10
# release metadata at dotnetcli.blob.core.windows.net/dotnet/release-metadata/10.0/releases.json.
version=10.0.405
case "$(uname -m)" in
  x86_64)
    arch=x64
    sha512=04194d97c08e371b9a91fa0617ad23dc6b228d3f7c776201c01af1433d569f95f3f30c88c6617c3bbc70f54eb8b4c4333a8b02bdb3ec80fb684dce54e2a37da5
    ;;
  aarch64)
    arch=arm64
    sha512=edd11c67120c01ca567547f5eaf018fbff6dad7f3bf09b2528b81f4e52c99aec931be3a486552578b988937ef3fabf7a097e9d9fdc91473c79503ae3cee8d7bb
    ;;
  *) echo "Unsupported Linux architecture: $(uname -m)" >&2; exit 1 ;;
esac

export DOTNET_ROOT="$PWD/tmp/dotnet-$version-$arch"
export PATH="$DOTNET_ROOT:$PATH"
# Minimal Linux build images can lack ICU. Keep Roslyn satellite locales
# recognizable to MSBuild while using invariant globalization.
export DOTNET_SYSTEM_GLOBALIZATION_INVARIANT=1
export DOTNET_SYSTEM_GLOBALIZATION_PREDEFINED_CULTURES_ONLY=0
export DOTNET_CLI_TELEMETRY_OPTOUT=1
export DOTNET_NOLOGO=1
if [[ ! -x "$DOTNET_ROOT/dotnet" ]]; then
  mkdir -p "$DOTNET_ROOT"
  archive="tmp/dotnet-sdk-$version-$arch.tar.gz"
  echo "Installing .NET SDK $version for Linux $arch"
  curl -fsSL --retry 3 "https://builds.dotnet.microsoft.com/dotnet/Sdk/$version/dotnet-sdk-$version-linux-$arch.tar.gz" -o "$archive"
  echo "$sha512  $archive" | sha512sum -c -
  tar -xzf "$archive" -C "$DOTNET_ROOT"
  rm -f "$archive"
fi

npm run compiler
npm run build
