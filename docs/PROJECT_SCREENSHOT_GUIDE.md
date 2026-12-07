# Project screenshot checklist

Use genuine captures from the running application. Do not use stock images or generated UI mockups as substitutes for the actual product.

Store screenshots in each repository under `docs/screenshots/`. Use PNG for crisp UI captures or WebP for photographs and larger captures. Keep the original aspect ratio; aim for 1440px wide for desktop screens and 900px wide for mobile screens.

## Recommended captures

| Repository | Capture | Suggested filename |
| --- | --- | --- |
| [Team Calendar](https://github.com/BaeDoge/python-share-calender) | Calendar overview with month/week navigation and sample events | `docs/screenshots/calendar-overview.png` |
| Team Calendar | To-do board or task list with statuses and due dates | `docs/screenshots/todo-board.png` |
| Team Calendar | Event detail showing comments and attachments | `docs/screenshots/event-detail.png` |
| [Knowledge Vault](https://github.com/BaeDoge/python-knowledge-store) | Main knowledge dashboard with categories and search | `docs/screenshots/knowledge-dashboard.png` |
| Knowledge Vault | Search results with title, category, tags, and snippets | `docs/screenshots/search-results.png` |
| Knowledge Vault | Create/edit form showing tags and attachments | `docs/screenshots/knowledge-editor.png` |
| Knowledge Vault | CLI search result in a terminal | `docs/screenshots/cli-search.png` |
| [BUYMA Price Manager](https://github.com/BaeDoge/python-buyma-management) | Price-change preview before confirmation | `docs/screenshots/price-preview.png` |
| BUYMA Price Manager | Execution summary and per-item result | `docs/screenshots/execution-summary.png` |
| [AI News Crawler](https://github.com/BaeDoge/python-ai-news-crawler) | Streamlit start screen with sample mode | `docs/screenshots/app-overview.png` |
| AI News Crawler | Generated report preview or PDF first page | `docs/screenshots/report-preview.png` |
| [Music Library](https://github.com/BaeDoge/python-youtube-audio-library-crawler) | Desktop menu or library browser | `docs/screenshots/library-overview.png` |
| Music Library | Playlist editor and rendered mix timeline | `docs/screenshots/playlist-editor.png` |
| [BAND NIGHT](https://github.com/BaeDoge/nextjs-band-concert-webpage) | Mobile home/event information | `docs/screenshots/mobile-home.png` |
| BAND NIGHT | Audience participation and post-event photo archive | `docs/screenshots/audience-and-archive.png` |
| [Baejoon](https://github.com/BaeDoge/nextjs-tech-blog) | Blog home, category list, and a representative article | `docs/screenshots/blog-overview.png` |
| [Stay-at](https://github.com/BaeDoge/nextjs-hotel-platform) | Hotel listing and multi-platform rating comparison | `docs/screenshots/hotel-comparison.png` |
| [20years-ago](https://github.com/BaeDoge/python-20years-ago-platform) | Finished multi-card news output with source/date details | `docs/screenshots/card-news-output.png` |

## Capture checklist

- Use realistic but fabricated demo records. Never expose customer, employee, company-internal, personal, or production data.
- Remove API keys, access tokens, email addresses, usernames, local file paths, and browser profile details.
- Capture the application itself, not the source code or a README diagram.
- Show the most important workflow in the first screenshot. Additional screenshots should prove distinct features rather than repeat the same page.
- For desktop applications, capture the full application window and include a second close-up only when the text would otherwise be unreadable.
- Name files consistently and compress them before committing. Avoid committing raw recordings or unnecessarily large originals.

## Embedding screenshots in a README

After adding the files, place a short section near the top of the corresponding README:

```md
## Screenshots

![Knowledge Vault dashboard](docs/screenshots/knowledge-dashboard.png)
![Knowledge Vault search results](docs/screenshots/search-results.png)
```
