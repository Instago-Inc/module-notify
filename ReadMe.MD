# module/notify - V8 module

Notify makes quick, readable updates easy by turning a list of links into a Discord message. It is a lightweight helper for handoffs, drops, and daily updates when you just want the links to look clean.

Learn more at https://instago.ai.

## Technical reference

### Exports
- `sendLinks(opts)`

### Usage
```js
const notify = require('notify@latest');

await notify.sendLinks({
  webhook: 'https://discord.com/api/webhooks/...',
  header: 'New files:',
  links: [
    { title: 'Report', url: 'https://example.com/report.pdf' },
    { title: 'Folder', url: 'https://example.com/folder/' }
  ],
  useEmbeds: true
});
```

### Configuration
- `notify.webhook` (optional env) - Default webhook URL used when `opts.webhook` is not provided.

### `sendLinks(opts)`
Options:
- `webhook` - Discord webhook URL (overrides `notify.webhook`).
- `header` - Text shown before the list of links (default: `New items:`).
- `links` - Array of `{ title, url }` objects.
- `folderUrl` - Optional folder link to include. If omitted, it may be derived from the first link.
- `folderTitle` - Label for the folder link (default: `Folder`).
- `max` - Maximum number of items to include (default: 20).
- `useEmbeds` - When true, send embeds (capped at 10).
- `maskLinks` - When true, format links as markdown titles.
- `pairWithFolder` - When true, pairs each item with the folder link.

Returns `{ ok, sent }`. Returns `{ ok: true, sent: false }` when no links are sent. Throws if no webhook is available.

### Examples
```js
const notify = require('notify@latest');

await notify.sendLinks({
  header: 'Invoice uploads:',
  folderTitle: 'Uploads',
  folderUrl: 'https://example.com/invoices/',
  links: [
    { title: 'Invoice 001', url: 'https://example.com/invoices/001.pdf' },
    { title: 'Invoice 002', url: 'https://example.com/invoices/002.pdf' }
  ],
  maskLinks: true,
  pairWithFolder: true
});
```
