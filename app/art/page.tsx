import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Art Gallery — Megan Penn', description: 'A selection of drawings by Megan Penn.' };

const artworks = [
  { title: 'Dessert', medium: 'Colored pencil on paper', image: '/art/dessert.png', original: '/art/dessert_colored_pencil.pdf', alt: 'A colorful still life of desserts arranged on a plate', description: 'A still life of desserts on a plate, created as a study of realism and color.' },
  { title: 'Silverware', medium: 'Graphite on paper', image: '/art/silverware.png', original: '/art/silverware_graphite.pdf', alt: 'A graphite still life of multiple pieces of silverware', description: 'A still life of multiple pieces of silverware, exploring shading through the shadows and highlights that shape the composition.' },
  { title: 'Keep Driving', medium: 'Colored pencil on paper', image: '/art/diner.png', original: '/art/diner_colored_pencil.pdf', alt: 'A colored pencil drawing of a diner scene', description: 'An original composition inspired by “Keep Driving” by Harry Styles, created as a study in storytelling and detail.' },
];

export default function ArtPage() {
  return <main id="main" className="wrap interior-page art-page">
    <div className="page-intro"><p className="eyebrow">Art · 2023</p><h1>Art <em>gallery.</em></h1><p>A selection of studies in color, light, and storytelling.</p></div>
    <div className="art-gallery">{artworks.map(artwork => <article className="artwork" key={artwork.title}>
      <a className="artwork-image" href={artwork.original} target="_blank" rel="noreferrer" aria-label={`View full scan of ${artwork.title}`}><img src={artwork.image} alt={artwork.alt}/></a>
      <div className="artwork-copy"><p className="eyebrow">{artwork.medium} · 2023</p><h2>{artwork.title}</h2><p>{artwork.description}</p><a className="text-link" href={artwork.original} target="_blank" rel="noreferrer">View full scan ↗</a></div>
    </article>)}</div>
  </main>;
}
