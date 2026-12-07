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


## Priority captures for the professional KB projects

These are the most valuable screenshots to prepare for the portfolio's first three professional projects. The paths below are in the **portfolio repository** (not the application's source repository), because the case-study pages load their images from the portfolio's `public/` directory.

| Project | Capture | Portfolio path | Priority |
| --- | --- | --- | --- |
| KB Video Consultation | Customer's video consultation entry or waiting screen, using a demo account | `public/projects/hwasang/screenshots/video-consultation-entry.webp` | High |
| KB Video Consultation | Specialist/consultant screen with customer identifiers and personal data removed | `public/projects/hwasang/screenshots/consultation-agent-view.webp` | High |
| Real-name Verification Video Call | A synthetic example of the ID authenticity and face-matching steps; never use a real ID or face image | `public/projects/hwasang/screenshots/real-name-verification-flow.webp` | High |
| New Trust Subscription Video Call | Synthetic flow showing the new trust-subscription video-call journey | `public/projects/hwasang/screenshots/trust-subscription-call.webp` | High |
| KB Customer Chatbot GenAI Agent | Customer-facing chat example with a fabricated question and answer | `public/projects/chatbot-rag/screenshots/customer-chat-example.webp` | High |
| KB Customer Chatbot GenAI Agent | Sanitised view of a retrieved knowledge source or source citation, if publicly shareable | `public/projects/chatbot-rag/screenshots/retrieved-knowledge-example.webp` | High |
| KB Customer Chatbot GenAI Agent | Evaluation summary with fabricated/sanitised queries and no internal model names or thresholds | `public/projects/chatbot-rag/screenshots/agent-evaluation-summary.webp` | Medium |
| AI Learning Management Platform | Main dashboard showing channel-level activity and key indicators | `public/projects/kb-lms/screenshots/overview-dashboard.webp` | High |
| AI Learning Management Platform | Channel filter or chatbot/callbot selection | `public/projects/kb-lms/screenshots/channel-filter.webp` | High |
| AI Learning Management Platform | Similar-query clustering result | `public/projects/kb-lms/screenshots/similar-query-clusters.webp` | High |
| AI Learning Management Platform | Training-data or answer change history | `public/projects/kb-lms/screenshots/change-history.webp` | High |
| AI Learning Management Platform | Query trends / analytics visualisation | `public/projects/kb-lms/screenshots/query-analytics.webp` | Medium |
| KB AI Financial Assistant | Avatar conversation screen using a non-customer demonstration | `public/projects/kb-ai-assistant/screenshots/avatar-conversation.webp` | Medium |
| KB AI Financial Assistant | Non-sensitive operations or scaling view, only if approved for public disclosure | `public/projects/kb-ai-assistant/screenshots/operations-view.webp` | Low |

### How to capture tomorrow

1. Use a separate demo/test environment or fabricated sample data. Do not use a real customer session.
2. Capture the full page or app window at a readable resolution. For desktop screens, use around 1440 px wide; for mobile screens, use around 900 px wide.
3. Crop browser chrome only when it does not remove useful context. Keep the main UI and relevant labels visible.
4. Save the originals as PNG while reviewing. Convert approved images to WebP after cropping and redaction.
5. Keep each image focused on one point. A sequence of 3–5 different screens is more useful than several near-identical screenshots.
6. Before committing, review every pixel for customer names, phone numbers, account numbers, resident registration numbers, ID images, employee identifiers, internal URLs/IPs, internal dashboards, secrets, API keys, and operational figures that are not approved for public disclosure.

**Important for bank projects:** a screenshot being available to you internally does not automatically make it suitable for a public portfolio. Confirm disclosure approval before publishing screens from KB systems. Where a real screen cannot be shared, create a clearly labelled illustrative screen with synthetic data in a separate demo UI. Do not reconstruct confidential production details.

## Images already used in the case studies

Some case studies now include externally published service imagery with source links in the page:

| Case study | Image source | Usage note |
| --- | --- | --- |
| KB Video Consultation | [KB Kookmin Bank announcement (2026-04-17)](https://omoney.kbstar.com/quics?articleId=144201&bbsMode=view&boardId=647&page=C017648) and [Electronic Times report (2025-12-03)](https://v.daum.net/v/20251203085351189) | The page links the image back to the published source. Confirm reuse permission and retain attribution before wider redistribution. |
| KB AI Financial Assistant | [Newstomato report (2022-06)](https://www.newstomato.com/readNewspaper.aspx?no=1126892) | The page links the image back to the published report. Confirm reuse permission and retain attribution before wider redistribution. |

The existing `/projects/chatbot-rag/main.png` is an explanatory infographic, not a verified screenshot of the production customer chatbot. It can stay as a conceptual overview, but the real interface should be represented by a separately captured, approved demo image. Avoid using historical screenshots of the older keyword/rule-based chatbot as evidence of the newer generative Agent.

## Existing repository screenshot directories

For standalone repositories that are not hosted inside the portfolio's `public/` folder, place screenshots under each repository's own `docs/screenshots/` directory as listed above. Keep the portfolio case-study assets and the repository README assets separate; the portfolio page paths are served from the portfolio repository only.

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
