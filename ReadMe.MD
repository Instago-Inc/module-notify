# module/notify - V8 module

Notify keeps shared updates simple by turning a list of links into a clean Discord message. It is designed for everyday handoffs: new files, fresh reports, or anything that deserves a quick, readable alert.

Learn more at https://instago.ai.

## Technical reference

### Exports
- `sendLinks(opts)`

### Usage
```js
const notify = require('notify@latest');

await notify.sendLinks({
  header: 'New files:',
  links: [
    { title: 'Report', url: 'https://example.com/report.pdf' },
    { title: 'Folder', url: 'https://example.com/folder/' }
  ],
  useEmbeds: true
});
```

### Configuration
- `notify.webhook` (optional env) - Default webhook URL used by `sendLinks` if `opts.webhook` is not provided.
- `sendLinks(opts.webhook)` - Overrides the env webhook for this call.

### `sendLinks(opts)`
Options:
- `webhook` - Discord webhook URL.
- `header` - Text shown before the list of links.
- `links` - Array of `{ title, url }` objects.
- `folderUrl` - Optional folder link to include.
- `folderTitle` - Label for the folder link (defaults to "Folder").
- `max` - Maximum number of items to include (default 20).
- `useEmbeds` - When true, send embeds (up to 10).
- `maskLinks` - When true, format links as markdown titles.
- `pairWithFolder` - When true, pairs each item with the folder link.

Returns `{ ok, sent }`. Throws if no webhook is available.

### Examples
```js
const notify = require('notify@latest');

await notify.sendLinks({
  webhook: env.notify.webhook,
  header: 'New items:',
  folderTitle: 'Uploads',
  links: [
    { title: 'Invoice 001', url: 'https://example.com/invoices/001.pdf' },
    { title: 'Invoice 002', url: 'https://example.com/invoices/002.pdf' }
  ],
  maskLinks: true
});
```
