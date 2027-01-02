
import aeternus from '../assets/projetos/aeternuspoison.png'
import hexfall from '../assets/projetos/hexfall.png'
import egito from '../assets/projetos/Egito.png'
import fennec from '../assets/projetos/fennecFrenzy.png'
import pxDeserto from '../assets/projetos/pixelScenes/deserto.jpg'
import pxNeve from '../assets/projetos/pixelScenes/neve.jpg'
import pxDoctorWho from '../assets/projetos/pixelScenes/doctorwho.jpg'

export const contactEmail = 'synthhive.studio@gmail.com'

export const projects = [
  {
    id: 'egito',
    title: 'Egito',
    category: 'Série animada 3D',
    image: egito,
    featured: 4,
    description: '',
  },
  {
    id: 'hexfall',
    title: 'Hexfall',
    category: 'Jogo',
    image: hexfall,
    featured: 1,
    description: '',
  },
  {
    id: 'fennec-frenzy',
    title: 'Fennec Frenzy',
    category: 'Jogo',
    image: fennec,
    featured: 2,
    description: '',
  },
  {
    id: 'pixel-scenes',
    title: 'Pixel Scenes',
    category: 'Pixel art',
    image: pxDeserto,
    // images: várias imagens → o card vira um carrossel
    images: [
      { src: pxDeserto, alt: 'Cena em pixel art: deserto' },
      { src: pxNeve, alt: 'Cena em pixel art: neve' },
      { src: pxDoctorWho, alt: 'Cena em pixel art: Doctor Who' },
    ],
    featured: false,
    description: '',
  },
  {
    id: 'aeternus-poison',
    title: 'Aeternus Poison',
    category: 'Thumbnail',
    image: aeternus,
    featured: false,
    description: '',
  },
]

export const services = [
  {
    name: 'Animação 2D e 3D',
    desc: 'Personagens, cenários e séries animadas, do concept art à animação final.',
  },
  {
    name: 'Desenvolvimento de jogos',
    desc: 'Jogos indie, mobile e experiências interativas, do protótipo à versão final.',
  },
  {
    name: 'Motion design',
    desc: 'Vinhetas, comerciais, visualizers e animação de interface.',
  },
]

export const socials = [
  { name: 'Instagram', url: '' },
  { name: 'Behance', url: '' },
  { name: 'LinkedIn', url: '' },
  { name: 'YouTube', url: '' },
]
