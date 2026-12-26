import { Component, OnInit } from '@angular/core';

interface Slide {
  id: number;
  src: string;
  title: string;
  subtitle: string;
  category: string;
}

@Component({
  selector: 'app-carousel',
  templateUrl: './carousel.component.html',
  styleUrls: ['./carousel.component.scss'],
})
export class CarouselComponent implements OnInit {
  slides: Slide[] = [];

  constructor() {}

  ngOnInit(): void {
    this.slides = [
      {
        id: 0,
        src: '/assets/Apple-MacBook-Pro-M2.jpg',
        title: 'MacBook Pro M2',
        subtitle: 'Desempenho de outro nível para quem cria.',
        category: 'Notebooks',
      },
      {
        id: 1,
        src: '/assets/g15.jpg',
        title: 'Notebook Gamer',
        subtitle: 'Placa de vídeo dedicada e tela de alta taxa.',
        category: 'Notebooks',
      },
      {
        id: 2,
        src: '/assets/tv.jpg',
        title: 'Smart TVs',
        subtitle: '4K, HDR e imagens incríveis para sua sala.',
        category: 'TVs',
      },
      {
        id: 3,
        src: '/assets/notebook_gamer_acer_nitro_5_intel_core_i5_8gb_gtx_1650_ssd_512gb_tela_15_6_fhd_windows_11_an515_57_5_9679_1_ada2776f2b0be7d7c4b7cd5194f0f360.jpg',
        title: 'Acer Nitro 5',
        subtitle: 'Jogue com fluidez em qualquer lugar.',
        category: 'Notebooks',
      },
      {
        id: 4,
        src: '/assets/Xiaomi-13-featured-image-packshot-review-Recovered.jpg',
        title: 'Xiaomi 13',
        subtitle: 'Fotografia e desempenho no seu bolso.',
        category: 'Celulares',
      },
      {
        id: 5,
        src: '/assets/XSX_XSS_Design_HERO.jpg',
        title: 'Xbox Series X|S',
        subtitle: 'Nova geração de jogos.',
        category: 'Video Games',
      },
      {
        id: 6,
        src: '/assets/iphone.jpg',
        title: 'iPhone',
        subtitle: 'O smartphone que redefiniu o mercado.',
        category: 'Celulares',
      },
    ];
  }
}
