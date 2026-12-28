export type ProjectImage = {
  src: string;
  alt: string;
};

export type Project = {
  id: number;
  title: string;
  description: string;
  images: [ProjectImage, ...ProjectImage[]];
};
