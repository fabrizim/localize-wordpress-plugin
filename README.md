# Localize - WordPress Plugin

Official WordPress plugin for [Localize](https://localizejs.com). Translate your WordPress site into multiple languages in minutes.

Available on the [WordPress Plugin Directory](https://wordpress.org/plugins/localizejs/).

## Features

- Easily translate your site, no coding required
- Unlimited languages, collaborators, and phrases
- Auto-detect browser locale and translate the page
- Automatically identify new strings when content changes
- SEO support via subdirectories or subdomains
- Order professional human translations

## Installation

Install directly from the WordPress Plugin Directory by searching for **"Localizejs"** in Plugins > Add New, or see `trunk/readme.txt` for manual installation instructions.

## Repository Structure

```
trunk/          # Active development (latest plugin code)
tags/vX.Y.Z/    # Tagged releases
assets/         # WordPress.org plugin page assets
docker/         # Local development environment
```

## Contributing

Contributions are welcome! Here's how to get started:

1. **Fork** the repository and create a feature branch from `master`.
2. Make your changes in the `trunk/` directory.
3. **Test** your changes against a local WordPress installation.
4. Submit a **pull request** with a clear description of what you changed and why.

### Guidelines

- Keep PRs focused — one fix or feature per PR.
- Follow the existing code style and conventions.
- Do not bump version numbers or update the changelog — maintainers handle releases.
- Do not modify files in `tags/` — those are release snapshots.

### Reporting Issues

Open a [GitHub Issue](../../issues) with steps to reproduce, your WordPress version, and PHP version.

## License

GPLv2 or later. See [LICENSE](http://www.gnu.org/licenses/gpl-2.0.html).
