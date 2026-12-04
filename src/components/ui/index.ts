// I componenti editoriali condivisi (TASK-004), da un solo indirizzo:
//   import { DisplayHeading, Eyebrow, OutlineButton } from '../components/ui';
// Ognuno ha il suo file .tsx e il suo .css accanto; esempi d'uso in docs/design-system.md §8.

export { default as CtaBand, type CtaBandProps } from './CtaBand';
export { default as DisplayHeading, type DisplayHeadingProps } from './DisplayHeading';
export { default as EditorialSplit, type EditorialSplitProps } from './EditorialSplit';
export { default as Eyebrow, type EyebrowProps } from './Eyebrow';
export { default as FullBleedImage, type FullBleedImageProps } from './FullBleedImage';
export { default as OutlineButton, type OutlineButtonProps } from './OutlineButton';
export { default as PageHero, type PageHeroProps } from './PageHero';
export { default as PlaceholderNotice, type PlaceholderNoticeProps } from './PlaceholderNotice';
export { default as QuoteBlock, type QuoteBlockProps } from './QuoteBlock';
export { default as SageBand, type SageBandProps } from './SageBand';
