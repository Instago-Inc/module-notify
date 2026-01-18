// modules_cache/notify/1.0.0/index.js
// Minimal Discord notification helper for invoice uploads.

(function () {
  const log = require('log@latest').create('notify');
  function folderFromUrl(u) {
    if (!u || typeof u !== 'string') return '';
    var noFrag = u.split('#')[0];
    var noQ = noFrag.split('?')[0];
    var idx = noQ.lastIndexOf('/');
    if (idx <= 0) return '';
    return noQ.slice(0, idx + 1);
  }

  // Generic link notification to Discord via webhook.
  // opts: { webhook, header?, links: [{ title, url }], folderUrl?, folderTitle?, max?, useEmbeds?, maskLinks?, pairWithFolder? }
  async function sendLinks(opts) {
    opts = opts || {};
    var links = Array.isArray(opts.links) ? opts.links : [];
    const webhook = opts.webhook ||
      sys.env.get('notify.webhook') ||
      '';
    var folderUrl = (opts.folderUrl || '');
    var folderTitle = (opts.folderTitle || 'Folder');
    var header = (opts.header || 'New items:');
    var max = typeof opts.max === 'number' && opts.max > 0 ? opts.max : 20;
    var useEmbeds = !!opts.useEmbeds;
    var maskLinks = !!opts.maskLinks; // if true, uses [title](url); else prints raw URL after title
    var pairWithFolder = !!opts.pairWithFolder; // if true and folderUrl present, render: [Folder](..)/[Title](..)
    if (!webhook) throw new Error('notify: missing webhook');

    var discord;
    try { discord = require('discord@latest'); } catch (e) {
      log.error('missing discord module');
      throw new Error('notify: discord module unavailable');
    }

    if (useEmbeds) {
      // Build embeds (max 10)
      var embeds = [];
      for (var j = 0; j < links.length && embeds.length < Math.min(max, 10); j++) {
        var e = links[j] || {};
        var t = (e.title != null ? ('' + e.title) : 'item');
        var u = (e.url != null ? ('' + e.url) : '');
        if (!u) continue;
        if (!folderUrl) folderUrl = folderFromUrl(u);
        embeds.push({ title: t, url: u });
      }
      if (!embeds.length) return { ok: true, sent: false };
      discord.configure({ webhookUrl: webhook });
      var r1 = await discord.send({ content: (header || ''), embeds: embeds });
      if (!r1 || r1.ok !== true) log.error('sendLinks:embeds:failed');
    } else {
      // Plain content with raw URLs (most reliable clickability in Discord)
      var lines = [];
      for (var i = 0; i < links.length; i++) {
        var ln = links[i] || {};
        var title = (ln.title != null ? ('' + ln.title) : 'item');
        var url = (ln.url != null ? ('' + ln.url) : '');
        if (!url) continue;
        if (!folderUrl) folderUrl = folderFromUrl(url);
        if (maskLinks) {
          if (pairWithFolder && folderUrl) {
            lines.push('\u2022 [' + (folderTitle ? folderTitle : 'Folder') + '](' + folderUrl + ') / [' + title.split(']').join('') + '](' + url + ')');
          } else {
            lines.push('\u2022 [' + title.split(']').join('') + '](' + url + ')');
          }
        } else {
          if (pairWithFolder && folderUrl) {
            lines.push('\u2022 ' + (folderTitle ? folderTitle : 'Folder') + ' / ' + title + '\n  <' + folderUrl + '> / <' + url + '>');
          } else {
            lines.push('\u2022 ' + title + '\n  <' + url + '>');
          }
        }
        if (lines.length >= max) break;
      }
      if (!lines.length) return { ok: true, sent: false };
      var content = (header ? ('' + header) + '\n' : '') + lines.join('\n');
      if (folderUrl && !pairWithFolder) {
        if (maskLinks) {
          var ft = (folderTitle ? ('' + folderTitle) : 'Folder');
          content += '\n[' + ft.split(']').join('') + '](' + folderUrl + ')';
        } else {
          content += '\n' + (folderTitle ? ('' + folderTitle) : 'Folder') + ': <' + folderUrl + '>';
        }
      }
      discord.configure({ webhookUrl: webhook });
      var r2 = await discord.send({ content: content });
      if (!r2 || r2.ok !== true) log.error('sendLinks:content:failed');
    }
    return { ok: true, sent: true };
  }

  module.exports = { sendLinks };
})();
