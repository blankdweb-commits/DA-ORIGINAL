# Da Original

**Wear It. Show It. Defend It.**

Da Original is a frontend-only dark editorial Nigerian & African fashion social network built with Vite, React, TypeScript, Tailwind CSS, React Router, and Lucide React icons.

## Scope

This version runs **100% in the browser** using static local assets, curated mock Nigerian fashion profiles, and React local state:

- **Home / Stream**: Picture-first outfit feed with 8 feed tabs (`For You`, `Following`, `Trending`, `Men's Fashion`, `Women's Fashion`, `Streetwear`, `Luxury`, `Campus Drip`), likes, 1–5 ratings, inline comments, saving, and share link copy.
- **Explore**: Editorial spotlights, **D3.js 30-day growth & trending hashtag analytics** (interactive area/line chart and clickable horizontal bar chart), category and hashtag filtering, and popular creators with local follow toggles.
- **Sign In & Creator Setup**: Local session sign-in, quick demo creator switcher, and full creator profile setup (display name, handle, city, fashion category, bio, and portrait selector).
- **Create Post**: Local file picker (`FileReader`) and bundled lookbook presets with form validation, live card preview, and local stream publishing.
- **Fashion Court**: 1v1 outfit battles with countdown timer, anti-double-vote guard, live percentage bars, winner/runner-up summary, and rematch queue controls.
- **Gist Room**: Community fashion discussions across 6 categories with reactions, new thread composer, comments, and nested replies.
- **Style Fusion**: Curated Naira-budget (`₦`) lookbook recommendations matched by occasion, style, and colour preference (uses local rules and static imagery only—no AI image generation).
- **Profiles, Notifications, Saved & AI Personalities**: Creator portfolios, activity filters, saved lookbook archive, and a clearly labelled showcase of 5 fictional AI fashion personalities with pre-written sample text conversations.

## Installation & Development

```bash
# Install dependencies
npm install

# Run unit tests (pure fashion logic)
npx --yes tsx --test src/utils/fashionLogic.test.ts

# Start development server on port 3000
npm run dev

# Type-check and build for production
npm run lint
npm run build
```
