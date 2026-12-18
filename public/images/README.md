# Photos for the homepage

The photos from the Figma design are **not included** in this project.
Until each file below is added, the site shows `placeholder.svg` in its place.

## Why they are missing

The Figma file stores its photos on Figma's servers, and those links expire after about 7 days.
Export the photos from Figma and save them here with the exact names below.

## How to export from Figma

1. Open the Figma file: https://www.figma.com/design/DLxjOLIjppsbRGGif2q4CW
2. Select the image layer (for example "Palm-fringed golden beach..." on node `4:63`).
3. In the right panel, under **Export**, choose **JPG**, scale **2x**. Click **Export**.
4. Rename the file to the name in the table below and copy it into this folder.

Layer names and node IDs are listed in the table. The node ID is shown in the Figma URL after `node-id=`.

## Files to add

| File name (save in `public/images/`) | Figma node | Used in |
|---|---|---|
| `hero-sunrise-tea-plantations.jpg` | 4:38 | Hero background |
| `cat-beaches.jpg` | 4:63 | Discover Sri Lanka: Beaches |
| `cat-mountains.jpg` | 4:71 | Discover Sri Lanka: Mountains |
| `cat-heritage.jpg` | 4:79 | Discover Sri Lanka: Heritage |
| `cat-wildlife.jpg` | 4:87 | Discover Sri Lanka: Wildlife |
| `cat-adventure.jpg` | 4:95 | Discover Sri Lanka: Adventure |
| `cat-entertainment.jpg` | 4:103 | Discover Sri Lanka: Entertainment |
| `dest-ella.jpg` | 4:126 | Popular Destinations: Ella |
| `dest-sigiriya.jpg` | 4:140 | Popular Destinations: Sigiriya |
| `dest-mirissa.jpg` | 4:154 | Popular Destinations: Mirissa |
| `dest-nuwara-eliya.jpg` | 4:168 | Popular Destinations: Nuwara Eliya |
| `exp-rafting.jpg` | 4:189 | Explore Experiences: Adventure |
| `exp-leopard.jpg` | 4:199 | Explore Experiences: Nature |
| `exp-kandyan-dance.jpg` | 4:209 | Explore Experiences: Culture |
| `exp-family-lagoon.jpg` | 4:219 | Explore Experiences: Family |
| `gallery-galle-fort.jpg` | 4:236 | Photo Gallery: left tall |
| `gallery-train.jpg` | 4:239 | Photo Gallery: centre top |
| `gallery-mirissa.jpg` | 4:241 | Photo Gallery: centre bottom |
| `gallery-tea-leaves.jpg` | 4:243 | Photo Gallery: right tall. **Not in the Figma export** (empty frame). Supply a photo. |
| `about-eco-pavilion.jpg` | 4:247 | About Us. **Not in the Figma export** (empty frame). Supply a photo. |

Note: two photos (`gallery-tea-leaves.jpg` and `about-eco-pavilion.jpg`) have no image fill in the Figma file. Get them from the designer.

## Tips

- Use JPG for photos (about 1600 px wide is enough for the largest slot). The site converts them to WebP or AVIF automatically.
- Keep each file under about 400 KB for fast loading on mobile.
- Images need no change in code once added. Restart `npm run dev` if the page was already open.
