// Conteúdo do site num lugar só: edite aqui sem mexer nos componentes.

import aeternus from '../assets/projetos/aeternuspoison.png'
import hexfall from '../assets/projetos/hexfall.png'
import egito from '../assets/projetos/Egito.png'
import skiter from '../assets/projetos/skiter.png'
import fennec from '../assets/projetos/fennecFrenzy.png'

export const contactEmail = 'eragondoledrag@gmail.com'

// A ordem da lista é a ordem da grade de projetos.
// featured: número → aparece no carrossel do topo, nessa ordem (1 primeiro). false = fora do carrossel.
// description: texto curto (1–2 frases). Vazio = não aparece.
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
    id: 'skiter',
    title: 'Skiter',
    category: 'Visualizer · clipe musical',
    image: skiter,
    featured: 3,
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

// Preencha a url para a rede aparecer no rodapé. Sem url, ela fica escondida.
export const socials = [
  { name: 'Instagram', url: '' },
  { name: 'Behance', url: '' },
  { name: 'LinkedIn', url: '' },
  { name: 'YouTube', url: '' },
]
