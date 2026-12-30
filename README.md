# March Delfin

[Public site](https://marchonmarchon.github.io/) · [Visual editor](https://marchonmarchon.github.io/editor.html) · [Deployments](https://github.com/marchonmarchon/marchonmarchon.github.io/actions)

## Edit without code

1. Open **Edit site** in the footer. Edit the introduction, About or Contact, or open a project to change its text, links and order. Add entries below each list.
2. Choose **Apply to preview**. Undo, redo and preview before publishing. Drafts live only in this tab. Download a copy before leaving if you need to keep it.
3. Choose **Save & publish** and review the changes. Enter a fine-grained token and select **Commit & publish**. GitHub Pages rebuilds from main and may take a few minutes. Use the commit link to confirm the save.

## GitHub authorization

As the repository owner, create a [fine-grained token](https://github.com/settings/personal-access-tokens/new) for **only marchonmarchon.github.io** with **Contents → Read and write**. Keep the expiration short. Store it privately in a password manager. This grants write access across that repository. Never send it to a chat, store it in a draft, or commit it. Only enter it on the trusted HTTPS editor URL above. The editor keeps no token in site storage. Public visitors can edit a temporary preview but publishing requires GitHub write permission.

A save compares the content with the latest version and submits the file SHA to GitHub. If another editor changed it, download your draft, reload, and reapply the affected text. The download is a backup for reference. There is no automatic merge.

## Maintenance

GitHub Pages uses Jekyll in the root of main. Both editors and collaborators should use this repository as the source of truth. Content is in `_data/portfolio.json`. Keep existing project IDs stable. The public template is `index.html`; the public styles, project toggles and plot are in `style.css`, `trace.js` and `lorenz.js`. The editor uses a simplified Markdown preview for paragraphs, italics and links. `portfolio-data.json` supplies a read-only fallback snapshot when GitHub's API is unavailable. IBM Plex is bundled under the SIL Open Font License in `font-license.txt`.
