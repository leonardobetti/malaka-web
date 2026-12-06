export const RELEASE = {
  version: 'v0.1.0-beta.2',
  license: 'AGPL-3.0-only',
  licenseUrl: 'https://www.gnu.org/licenses/agpl-3.0.en.html',
  repoUrl: 'https://github.com/leonardobetti/malaka',
  specUrl: 'https://github.com/leonardobetti/malaka/blob/main/SPEC.md',
  securityUrl: 'https://github.com/leonardobetti/malaka/blob/main/SECURITY.md',
  releasesUrl: 'https://github.com/leonardobetti/malaka/releases/tag/v0.1.0-beta.2',
  checksumsUrl:
    'https://github.com/leonardobetti/malaka/releases/download/v0.1.0-beta.2/SHA256SUMS.txt',
  downloads: {
    macosArm64: {
      label: 'macOS Apple Silicon',
      arch: 'M1 / M2 / M3 / M4',
      filename: 'Malaka-v0.1.0-beta.2-aarch64-apple-darwin.app.tar.gz',
      url: 'https://github.com/leonardobetti/malaka/releases/download/v0.1.0-beta.2/Malaka-v0.1.0-beta.2-aarch64-apple-darwin.app.tar.gz',
    },
    macosX64: {
      label: 'macOS Intel',
      arch: 'x86_64',
      filename: 'Malaka-v0.1.0-beta.2-x86_64-apple-darwin.app.tar.gz',
      url: 'https://github.com/leonardobetti/malaka/releases/download/v0.1.0-beta.2/Malaka-v0.1.0-beta.2-x86_64-apple-darwin.app.tar.gz',
    },
    linuxAppImage: {
      label: 'Linux AppImage',
      arch: 'x86_64',
      filename: 'Malaka-v0.1.0-beta.2-x86_64.AppImage',
      url: 'https://github.com/leonardobetti/malaka/releases/download/v0.1.0-beta.2/Malaka-v0.1.0-beta.2-x86_64.AppImage',
    },
    windowsX64: {
      label: 'Windows Desktop',
      arch: 'x86_64 (.zip)',
      filename: 'malaka-desktop-v0.1.0-beta.2-x86_64-pc-windows-msvc.zip',
      url: 'https://github.com/leonardobetti/malaka/releases/download/v0.1.0-beta.2/malaka-desktop-v0.1.0-beta.2-x86_64-pc-windows-msvc.zip',
    },
  },
  commands: {
    installDesktop:
      'curl -fsSL https://raw.githubusercontent.com/leonardobetti/malaka/main/scripts/install.sh | sh -s -- --version v0.1.0-beta.2 --with-desktop',
    installCli:
      'curl -fsSL https://raw.githubusercontent.com/leonardobetti/malaka/main/scripts/install.sh | sh',
    homebrew:
      'brew install --formula https://raw.githubusercontent.com/leonardobetti/malaka/main/packaging/homebrew/malaka-cli.rb',
    source: 'mise install && mise exec -- cargo build --release --workspace',
    linuxRun:
      'sha256sum -c SHA256SUMS.txt --ignore-missing\nchmod +x Malaka-v0.1.0-beta.2-x86_64.AppImage\n./Malaka-v0.1.0-beta.2-x86_64.AppImage',
  },
} as const;
