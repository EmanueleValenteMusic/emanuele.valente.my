import type { PhotoItem } from '$lib/types/content';

export type SectionPhotoAsset = {
	id: string;
	thumbSrc: string;
	src: string;
	alt: string;
	width: number;
	height: number;
};

export const sectionPhotos: Record<'biografia' | 'formazione' | 'didattica' | 'progetti' | 'contatti', SectionPhotoAsset> = {
  "contatti": {
    "id": "live-08",
    "thumbSrc": "./images/live/thumbs/live-08.jpg",
    "src": "./images/live/full/live-08.jpg",
    "alt": "Profilo dal vivo al contrabbasso",
    "width": 1280,
    "height": 854
  },
  "biografia": {
    "id": "live-18",
    "thumbSrc": "./images/live/thumbs/live-18.jpg",
    "src": "./images/live/full/live-18.jpg",
    "alt": "Emanuele Valente al contrabbasso",
    "width": 1280,
    "height": 854
  },
  "didattica": {
    "id": "live-20",
    "thumbSrc": "./images/live/thumbs/live-20.jpg",
    "src": "./images/live/full/live-20.jpg",
    "alt": "Emanuele Valente al contrabbasso sul palco",
    "width": 1280,
    "height": 854
  },
  "formazione": {
    "id": "live-23",
    "thumbSrc": "./images/live/thumbs/live-23.jpg",
    "src": "./images/live/full/live-23.jpg",
    "alt": "Emanuele Valente al leggio durante un concerto",
    "width": 1280,
    "height": 854
  },
  "progetti": {
    "id": "live-25",
    "thumbSrc": "./images/live/thumbs/live-25.jpg",
    "src": "./images/live/full/live-25.jpg",
    "alt": "Emanuele Valente dal vivo in quartetto al contrabbasso",
    "width": 1280,
    "height": 720
  }
};

// Le restanti 28 foto dalla cartella foto/ (mostrate in 05 Concerti).
export const concertLivePhotos: PhotoItem[] = [
  {
    "id": "live-01",
    "thumbSrc": "./images/live/thumbs/live-01.jpg",
    "src": "./images/live/full/live-01.jpg",
    "alt": "Foto live 01",
    "series": "Concerti",
    "width": 1024,
    "height": 1280,
    "aspectRatio": "portrait"
  },
  {
    "id": "live-02",
    "thumbSrc": "./images/live/thumbs/live-02.jpg",
    "src": "./images/live/full/live-02.jpg",
    "alt": "Foto live 02",
    "series": "Concerti",
    "width": 1024,
    "height": 1280,
    "aspectRatio": "portrait"
  },
  {
    "id": "live-03",
    "thumbSrc": "./images/live/thumbs/live-03.jpg",
    "src": "./images/live/full/live-03.jpg",
    "alt": "Foto live 03",
    "series": "Concerti",
    "width": 1280,
    "height": 800,
    "aspectRatio": "landscape"
  },
  {
    "id": "live-04",
    "thumbSrc": "./images/live/thumbs/live-04.jpg",
    "src": "./images/live/full/live-04.jpg",
    "alt": "Foto live 04",
    "series": "Concerti",
    "width": 676,
    "height": 1200,
    "aspectRatio": "portrait"
  },
  {
    "id": "live-05",
    "thumbSrc": "./images/live/thumbs/live-05.jpg",
    "src": "./images/live/full/live-05.jpg",
    "alt": "Foto live 05",
    "series": "Concerti",
    "width": 1280,
    "height": 854,
    "aspectRatio": "landscape"
  },
  {
    "id": "live-06",
    "thumbSrc": "./images/live/thumbs/live-06.jpg",
    "src": "./images/live/full/live-06.jpg",
    "alt": "Foto live 06",
    "series": "Concerti",
    "width": 1280,
    "height": 854,
    "aspectRatio": "landscape"
  },
  {
    "id": "live-07",
    "thumbSrc": "./images/live/thumbs/live-07.jpg",
    "src": "./images/live/full/live-07.jpg",
    "alt": "Foto live 07",
    "series": "Concerti",
    "width": 1280,
    "height": 854,
    "aspectRatio": "landscape"
  },
  {
    "id": "live-09",
    "thumbSrc": "./images/live/thumbs/live-09.jpg",
    "src": "./images/live/full/live-09.jpg",
    "alt": "Foto live 08",
    "series": "Concerti",
    "width": 1280,
    "height": 852,
    "aspectRatio": "landscape"
  },
  {
    "id": "live-10",
    "thumbSrc": "./images/live/thumbs/live-10.jpg",
    "src": "./images/live/full/live-10.jpg",
    "alt": "Foto live 09",
    "series": "Concerti",
    "width": 1244,
    "height": 934,
    "aspectRatio": "landscape"
  },
  {
    "id": "live-11",
    "thumbSrc": "./images/live/thumbs/live-11.jpg",
    "src": "./images/live/full/live-11.jpg",
    "alt": "Foto live 10",
    "series": "Concerti",
    "width": 1280,
    "height": 854,
    "aspectRatio": "landscape"
  },
  {
    "id": "live-12",
    "thumbSrc": "./images/live/thumbs/live-12.jpg",
    "src": "./images/live/full/live-12.jpg",
    "alt": "Foto live 11",
    "series": "Concerti",
    "width": 1200,
    "height": 900,
    "aspectRatio": "landscape"
  },
  {
    "id": "live-13",
    "thumbSrc": "./images/live/thumbs/live-13.jpg",
    "src": "./images/live/full/live-13.jpg",
    "alt": "Foto live 12",
    "series": "Concerti",
    "width": 900,
    "height": 1200,
    "aspectRatio": "portrait"
  },
  {
    "id": "live-14",
    "thumbSrc": "./images/live/thumbs/live-14.jpg",
    "src": "./images/live/full/live-14.jpg",
    "alt": "Foto live 13",
    "series": "Concerti",
    "width": 1200,
    "height": 900,
    "aspectRatio": "landscape"
  },
  {
    "id": "live-15",
    "thumbSrc": "./images/live/thumbs/live-15.jpg",
    "src": "./images/live/full/live-15.jpg",
    "alt": "Foto live 14",
    "series": "Concerti",
    "width": 1200,
    "height": 900,
    "aspectRatio": "landscape"
  },
  {
    "id": "live-16",
    "thumbSrc": "./images/live/thumbs/live-16.jpg",
    "src": "./images/live/full/live-16.jpg",
    "alt": "Foto live 15",
    "series": "Concerti",
    "width": 1200,
    "height": 900,
    "aspectRatio": "landscape"
  },
  {
    "id": "live-17",
    "thumbSrc": "./images/live/thumbs/live-17.jpg",
    "src": "./images/live/full/live-17.jpg",
    "alt": "Foto live 16",
    "series": "Concerti",
    "width": 1280,
    "height": 854,
    "aspectRatio": "landscape"
  },
  {
    "id": "live-19",
    "thumbSrc": "./images/live/thumbs/live-19.jpg",
    "src": "./images/live/full/live-19.jpg",
    "alt": "Foto live 17",
    "series": "Concerti",
    "width": 854,
    "height": 1280,
    "aspectRatio": "portrait"
  },
  {
    "id": "live-21",
    "thumbSrc": "./images/live/thumbs/live-21.jpg",
    "src": "./images/live/full/live-21.jpg",
    "alt": "Foto live 18",
    "series": "Concerti",
    "width": 846,
    "height": 854,
    "aspectRatio": "portrait"
  },
  {
    "id": "live-22",
    "thumbSrc": "./images/live/thumbs/live-22.jpg",
    "src": "./images/live/full/live-22.jpg",
    "alt": "Foto live 19",
    "series": "Concerti",
    "width": 1240,
    "height": 872,
    "aspectRatio": "landscape"
  },
  {
    "id": "live-24",
    "thumbSrc": "./images/live/thumbs/live-24.jpg",
    "src": "./images/live/full/live-24.jpg",
    "alt": "Foto live 20",
    "series": "Concerti",
    "width": 1280,
    "height": 1024,
    "aspectRatio": "landscape"
  },
  {
    "id": "live-26",
    "thumbSrc": "./images/live/thumbs/live-26.jpg",
    "src": "./images/live/full/live-26.jpg",
    "alt": "Foto live 22",
    "series": "Concerti",
    "width": 1280,
    "height": 720,
    "aspectRatio": "landscape"
  },
  {
    "id": "live-27",
    "thumbSrc": "./images/live/thumbs/live-27.jpg",
    "src": "./images/live/full/live-27.jpg",
    "alt": "Foto live 23",
    "series": "Concerti",
    "width": 852,
    "height": 1280,
    "aspectRatio": "portrait"
  },
  {
    "id": "live-28",
    "thumbSrc": "./images/live/thumbs/live-28.jpg",
    "src": "./images/live/full/live-28.jpg",
    "alt": "Foto live 24",
    "series": "Concerti",
    "width": 852,
    "height": 1280,
    "aspectRatio": "portrait"
  },
  {
    "id": "live-29",
    "thumbSrc": "./images/live/thumbs/live-29.jpg",
    "src": "./images/live/full/live-29.jpg",
    "alt": "Foto live 25",
    "series": "Concerti",
    "width": 854,
    "height": 1280,
    "aspectRatio": "portrait"
  },
  {
    "id": "live-30",
    "thumbSrc": "./images/live/thumbs/live-30.jpg",
    "src": "./images/live/full/live-30.jpg",
    "alt": "Foto live 26",
    "series": "Concerti",
    "width": 854,
    "height": 1280,
    "aspectRatio": "portrait"
  },
  {
    "id": "live-31",
    "thumbSrc": "./images/live/thumbs/live-31.jpg",
    "src": "./images/live/full/live-31.jpg",
    "alt": "Foto live 27",
    "series": "Concerti",
    "width": 854,
    "height": 1280,
    "aspectRatio": "portrait"
  },
  {
    "id": "live-32",
    "thumbSrc": "./images/live/thumbs/live-32.jpg",
    "src": "./images/live/full/live-32.jpg",
    "alt": "Foto live 28",
    "series": "Concerti",
    "width": 1280,
    "height": 854,
    "aspectRatio": "landscape"
  },
  {
    "id": "live-33",
    "thumbSrc": "./images/live/thumbs/live-33.jpg",
    "src": "./images/live/full/live-33.jpg",
    "alt": "Foto live 29",
    "series": "Concerti",
    "width": 854,
    "height": 1280,
    "aspectRatio": "portrait"
  }
];
