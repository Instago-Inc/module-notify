## v1.0.2 - Discord notification polish
Notify clarifies Discord webhook defaults and folder handling while keeping helpers on the latest `log` and `discord` releases so link alerts stay predictable.

### Changed
- Refreshed the documentation and examples to highlight `notify.webhook` semantics, default headers, and `sendLinks` folder handling so integrators can configure alerts more confidently.
- Pointed the runtime to `log@latest` and `discord@latest` to match current helper sources and reinforced the `{ ok: true, sent: false }` behavior when no links go out.

## v1.0.1 - Notify stability refresh
The notify module release keeps version metadata aligned with the verified changes and reinforces predictable delivery for downstream consumers.

### Changed
- Bumped the package version to 1.0.1 after confirming there were no tracked code changes since the last release.
