<div align="center">

# Barbie Dream Stay · Themed lodging website study

**A three-page website for a fictional themed lodging in Santiago, Chile: suites, priced experiences and direct booking through WhatsApp.**

[![Live demo](https://img.shields.io/badge/demo-live-E88FB8?style=flat-square)](https://betobelch.github.io/Barbie-Dream-Stay/)
![HTML](https://img.shields.io/badge/HTML-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
[![MIT License](https://img.shields.io/badge/license-MIT-blue?style=flat-square)](LICENSE)

[🇧🇷 Português](README.md) · 🇺🇸 English

</div>

![Home page: the headline "Viva o Sonho Barbie", an intro paragraph, Book and WhatsApp buttons and a pink room illustration](docs/inicio.png)

> Concept study (2025) with no affiliation to Mattel. Barbie is a registered trademark of Mattel, Inc. The lodging, prices and phone number are fictional, and the site is in Portuguese.

## The problem

Themed lodgings sell an experience, not just a bed. People researching them want to feel the atmosphere, understand
what each suite offers and see what the extras cost before talking to anyone. Without that, the booking gets postponed
or goes to a platform that charges a commission.

## The solution

A lightweight website with a strong visual identity (pink, gold and Playfair Display typography) and three pages:

- **Home:** introduction, highlights, gallery and a booking call to action.
- **Rooms:** four themed suites (Dream Princess, Glamour, Romance and Fun) with descriptions and amenities.
- **Experiences:** photo shoot, special breakfast, themed party, day spa, makeup and personal stylist, each with a price.
- **Direct booking:** buttons and a floating button open WhatsApp with the conversation ready, no middleman.
- **Responsive**, with a mobile menu and smooth scrolling.

![Rooms page with the "Quartos Temáticos" headline and the suite cards](docs/quartos.png)

## Tech stack

Semantic HTML, CSS custom properties for colors and spacing, and vanilla JavaScript for the menu, scrolling and header.
The illustrations in `img/` are lightweight SVGs made for the project. No frameworks and no build step.

## Results

- **Live demo** at [betobelch.github.io/Barbie-Dream-Stay](https://betobelch.github.io/Barbie-Dream-Stay/).
- **Working images:** all 20 images pointed to a `/placeholder.svg` that does not exist in the repository and showed up broken. They are now custom illustrations in the site's palette, a few KB each.
- **No console errors and no broken links** on any of the three pages.

## Running locally

Open `index.html` in a browser, or serve the folder:

```bash
npx serve .
```

To use it for a real business, replace the illustrations in `img/` with photos of the place and the `56912345678`
number in the `wa.me` links with the lodging's WhatsApp number.

## Project structure

```
index.html          home page
quartos.html        themed suites
experiencias.html   experiences and prices
styles.css          styles and palette
script.js           mobile menu, smooth scrolling and header
img/                SVG illustrations
docs/               screenshots
```

## License

Code released under the [MIT License](LICENSE). The Barbie name is used only as a study theme and belongs to Mattel, Inc.

---

<div align="center">

Made by **Roberto Belchior** · [Bit & Traço](https://any.bittracos.workers.dev)

</div>
