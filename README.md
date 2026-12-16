# Match | Me

**Closet organizer, outfit planner and personal stylist: "Pinterest meets Tinder" for your own wardrobe.** Snap your clothes into a virtual closet, mix and match looks, plan them on a calendar, and let the Match | Me stylist build outfits around any piece you own.

Researched, designed and built end to end by **Liat Inbar Reis**: from user research and Figma design to a working app, built with AI coding tools.

**▶ Try it:** [Original version](https://liatinbar.github.io/matchme/) · [Second version](https://liatinbar.github.io/matchme/v2/) · **📖 [Full case study](https://liatinbar.github.io/portfolio/work/matchme.html)**

<img src="docs/cover.jpg" width="720" alt="Match | Me, UX/UI case study">

> This is a portfolio prototype. Everything you add stays in your own browser and nothing is uploaded.

| | |
|---|---|
| **Role** | UX, interaction, UI and visual design, build |
| **Context** | UX/UI course project, Netcraft Academy |
| **Scope** | 6-week design project · 15 app screens · working app |

## From research to product

| Step | What I did |
|---|---|
| Research | Compared 4 closet and styling apps, surveyed 30 people and held 5 one-on-one interviews. 85% named effortless uploading as the most important feature, and no competitor combined organizing, inspiration and shopping around the user's own closet. |
| Definition | Two personas (a busy working mom and a fashion-oriented young woman), product requirements, user flows, customer journey and information architecture |
| Design and testing | 15 wireframes, then a usability test with 10 people on 5 missions. 90% couldn't find the stylist, so a prominent **Match \| Me** button now sits next to every item. |
| Build | Turned the Figma screens into this working app with AI coding tools, with the usability-test fixes built in |

## What works

- **Upload:** take a photo or pick one from the gallery, rotate, crop and cut out the background automatically, then tag the item (category, colour, season, occasion).
- **Closet:** wardrobe by category, with filters by season, occasion and colour.
- **Match outfit:** pick pieces row by row (accessories, jackets, tops, bottoms, dresses, shoes) and save the look.
- **Match | Me stylist:** choose one item and get five complete outfits from your closet, plus pieces to add to a wish list.
- **Outfits:** a pin board of saved looks, filtered by occasion or by plan.
- **Calendar:** plan outfits by day, see most-worn and forgotten items, and build packing lists for trips.

The stylist is a rule-based stand-in for an AI model: it matches colour families, prints, season and occasion.

## Second version

`v2/` is a second take on the same app, made with AI tools and inspired by fashion e-commerce: a paper background, condensed black type, square controls, Match | Me pink as the single accent, and a hanger rail where every new piece lands. All features work the same as in the original.

## How it's built

No framework and no build step: plain HTML, CSS and JavaScript, so it runs from any static host.

| File | Role |
|---|---|
| `index.html` | The app shell |
| `app.js` | The whole app: screens, closet, matching, stylist rules and calendar |
| `data.js` | Sample closet and outfits |
| `cutout.js` | In-browser background removal for uploaded photos |
| `styles.css` | Design tokens and screen styles, matching the Figma design |
| `v2/` | The second version |

Data is saved in the browser (`localStorage`).

## Run it locally

```
node serve.mjs   # http://localhost:5191
```

Open it in a phone-sized window.

## What's next

A stylist model that learns from what each user actually wears and saves, and retailer integration so wish-list pieces can be bought in the app.

## Credits

Background removal runs in the browser with U²-Net (u2netp, Apache-2.0) on ONNX Runtime Web (MIT), see `vendor/README.md`. If the model can't run, the app falls back to removing a plain backdrop. Clothing photos are cut from the UI-kit board of the original design.
