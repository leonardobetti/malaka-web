export const RELEASE = {
  version: 'v0.2.0',
  license: 'AGPL-3.0-only',
  licenseUrl: 'https://www.gnu.org/licenses/agpl-3.0.en.html',
  repoUrl: 'https://github.com/leonardobetti/malaka',
  specUrl: 'https://github.com/leonardobetti/malaka/blob/main/SPEC.md',
  securityUrl: 'https://github.com/leonardobetti/malaka/blob/main/SECURITY.md',
  releasesUrl: 'https://github.com/leonardobetti/malaka/releases/tag/v0.2.0',
  checksumsUrl:
    'https://github.com/leonardobetti/malaka/releases/download/v0.2.0/SHA256SUMS.txt',
  downloads: {
    macosArm64: {
      label: 'macOS Apple Silicon',
      arch: 'M1 / M2 / M3 / M4',
      filename: 'Malaka-v0.2.0-aarch64-apple-darwin.app.tar.gz',
      url: 'https://github.com/leonardobetti/malaka/releases/download/v0.2.0/Malaka-v0.2.0-aarch64-apple-darwin.app.tar.gz',
    },
    macosX64: {
      label: 'macOS Intel',
      arch: 'x86_64',
      filename: 'Malaka-v0.2.0-x86_64-apple-darwin.app.tar.gz',
      url: 'https://github.com/leonardobetti/malaka/releases/download/v0.2.0/Malaka-v0.2.0-x86_64-apple-darwin.app.tar.gz',
    },
    linuxAppImage: {
      label: 'Linux AppImage',
      arch: 'x86_64',
      filename: 'Malaka-v0.2.0-x86_64.AppImage',
      url: 'https://github.com/leonardobetti/malaka/releases/download/v0.2.0/Malaka-v0.2.0-x86_64.AppImage',
    },
    windowsX64: {
      label: 'Windows Desktop',
      arch: 'x86_64 (.zip)',
      filename: 'malaka-desktop-v0.2.0-x86_64-pc-windows-msvc.zip',
      url: 'https://github.com/leonardobetti/malaka/releases/download/v0.2.0/malaka-desktop-v0.2.0-x86_64-pc-windows-msvc.zip',
    },
    androidArm64: {
      label: 'Android APK (ARM64)',
      arch: 'arm64-v8a · Modern phones (~20 MB)',
      filename: 'Malaka-v0.2.0-android-arm64-v8a.apk',
      url: 'https://github.com/leonardobetti/malaka/releases/download/v0.2.0/Malaka-v0.2.0-android-arm64-v8a.apk',
    },
    androidUniversal: {
      label: 'Android APK (Universal)',
      arch: 'arm64-v8a, armeabi-v7a, x86_64',
      filename: 'Malaka-v0.2.0-android-universal.apk',
      url: 'https://github.com/leonardobetti/malaka/releases/download/v0.2.0/Malaka-v0.2.0-android-universal.apk',
    },
  },
  commands: {
    installDesktop:
      'curl -fsSL https://raw.githubusercontent.com/leonardobetti/malaka/main/scripts/install.sh | sh',
    installCli:
      'curl -fsSL https://raw.githubusercontent.com/leonardobetti/malaka/main/scripts/install.sh | sh',
    homebrew:
      'brew install --formula https://raw.githubusercontent.com/leonardobetti/malaka/main/packaging/homebrew/malaka-cli.rb',
    linuxRun:
      'sha256sum -c SHA256SUMS.txt --ignore-missing\nchmod +x Malaka-v0.2.0-x86_64.AppImage\n./Malaka-v0.2.0-x86_64.AppImage',
  },
} as const;
