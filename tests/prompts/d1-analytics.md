Redesign the analytics page of our product Tahiti, a hosting service for websites.

The two pictures `before-1.jpg` and `before-2.jpg` show the page of today. It has everything, but it looks like nobody designed it. The filters take a lot of space, and the numbers that people come for are just four lines of text. Please redesign the whole page. You may change controls, move them, group them, or remove what is there twice.

It needs a light and a dark theme, with a switch.

Data you can use:
- Workspace: Tahiti, plan "Outlaw plan". Website: tahiti.co. User: Dana Reyes, dana@tahiti.co. One unread notification.
- Menu: Overview, Analytics (open now), Audiences, Events. Infrastructure: Deployments, Logs (3 new), Observability, Firewall. Also Settings and Profile. People often search in the app.
- Tabs of this page: Overview, Pages, Referrers, Events, Devices.
- Visitors 24.8k (last week 22.0k), page views 89.2k (up 8.1%), bounce rate 38.4% (down 2.4%), average duration 2m 48s (down 4.1%).
- Visitors per day, Mon to Sun: 3040, 3720, 3380, 4020, 3660, 4480, 4960. The week before: 2600, 3000, 2900, 3400, 3200, 3800, 4100. Sunday is September 13.
- Top pages (visitors, average time): / 8,214, 3m 12s. /pricing 5,902, 2m 41s. /blog/one-last-job 4,338, 4m 05s. /docs 3,120, 5m 33s. /changelog 2,057, 1m 58s.
- Top referrers (visitors): google.com 9,480. Direct 6,120. github.com 3,310. news.ycombinator.com 2,240. x.com 1,190.
- Export button. Time range: last 7 days.
- Filters: environment (Production), country (all), device (all), chart type (line, bar, area), metrics (visitors, page views, bounce rate, sessions), compare with the previous period (on), sampling (82%, a higher value is more exact but slower).

Main size: 1440 x 810. It must also work on a phone, 375 px wide.
