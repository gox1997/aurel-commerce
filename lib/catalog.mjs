/**
 * @typedef {"Necklaces" | "Earrings" | "Rings" | "Bracelets"} ProductCategory
 *
 * @typedef {Object} Product
 * @property {string} slug
 * @property {string} number
 * @property {string} name
 * @property {ProductCategory} category
 * @property {string} description
 * @property {string} story
 * @property {string[]} designNotes
 * @property {string} image
 * @property {string} imageAlt
 */

/** @type {readonly ProductCategory[]} */
export const productCategories = ["Necklaces", "Earrings", "Rings", "Bracelets"];

/** @type {readonly Product[]} */
export const products = [
  {
    slug: "solis-pendant",
    number: "01",
    name: "The Solis Pendant",
    category: "Necklaces",
    description: "A quiet focal point, designed to be worn close.",
    story:
      "The Solis study explores the appeal of a single, sculptural focal point. Its restrained silhouette is intended to feel personal rather than occasion-bound.",
    designNotes: [
      "A clear central silhouette",
      "Soft, rounded proportions",
      "A study in understated contrast",
    ],
    image: "/art/solis-pendant.svg",
    imageAlt: "Concept illustration of a sculptural pendant on a warm ivory background",
  },
  {
    slug: "forma-hoops",
    number: "02",
    name: "The Forma Hoops",
    category: "Earrings",
    description: "Softly sculpted shapes with a considered presence.",
    story:
      "The Forma study looks at familiar proportions through a softer, more architectural lens. The pair is presented as an exploration of shape, balance and negative space.",
    designNotes: [
      "A softly sculpted hoop silhouette",
      "Balanced proportions",
      "A considered use of negative space",
    ],
    image: "/art/forma-hoops.svg",
    imageAlt: "Concept illustration of sculptural hoop earrings with pearl-like details",
  },
  {
    slug: "contour-ring",
    number: "03",
    name: "The Contour Ring",
    category: "Rings",
    description: "An expressive silhouette in its simplest form.",
    story:
      "The Contour study is an exercise in line and volume. A single expressive form gives the design its character without relying on excess detail.",
    designNotes: [
      "An expressive oval composition",
      "A sculptural band profile",
      "A minimal, balanced silhouette",
    ],
    image: "/art/contour-ring.svg",
    imageAlt:
      "Concept illustration of a sculptural ring with an oval champagne-toned detail",
  },
  {
    slug: "line-bracelet",
    number: "04",
    name: "The Line Bracelet",
    category: "Bracelets",
    description: "A delicate detail for the everyday.",
    story:
      "The Line study focuses on continuity and proportion. Its restrained composition is designed to complement rather than compete with the wearer.",
    designNotes: [
      "A fine linear composition",
      "A small central focal detail",
      "An understated everyday direction",
    ],
    image: "/art/line-bracelet.svg",
    imageAlt: "Concept illustration of a fine bracelet with a small central detail",
  },
];

/**
 * @param {string} slug
 * @returns {Product | undefined}
 */
export function getProductBySlug(slug) {
  return products.find((product) => product.slug === slug);
}
