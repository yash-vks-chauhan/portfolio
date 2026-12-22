// The home and work cards use matching screenshots, colours and copy.
import { projectBySlug } from '../content/projects';
import { images } from './images';

export const projectPreviews = [
  {
    project: projectBySlug.forgeai,
    kicker: 'AI systems · Interactive demo',
    image: images['forgeai-chat'],
    alt: 'ForgeAI checking a parts quote against the approved catalogue and purchasing policy',
    tone: 'forgeai',
  },
  {
    project: projectBySlug.kalakraft,
    kicker: 'Full-stack · Live',
    image: images['kalakraft-catalogue'],
    alt: 'Kalakraft’s catalogue of handmade resin clocks with colour and price filters',
    tone: 'kalakraft',
  },
];
