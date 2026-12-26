import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ProdutosService } from '../../services/produtos.service';
import { CarrinhoService } from '../../services/carrinho.service';
import { Product } from '../../data/products';

@Component({
  selector: 'app-produtos',
  templateUrl: './produtos.component.html',
  styleUrls: ['./produtos.component.scss'],
})
export class ProdutosComponent implements OnInit {
  produtos: Product[] = [];
  produtosFiltrados: Product[] = [];
  categorias: string[] = [];
  termo = '';
  categoriaAtiva = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private produtosService: ProdutosService,
    public carrinho: CarrinhoService
  ) {
    this.categorias = this.produtosService.categorias();
  }

  ngOnInit(): void {
    this.route.queryParams.subscribe((params) => {
      this.termo = (params['search'] || '').toString().trim();
      this.categoriaAtiva = (params['categoria'] || '').toString().trim();
      this.aplicarFiltros();
    });
  }

  aplicarFiltros(): void {
    let resultado = this.produtosService.listar();

    if (this.categoriaAtiva) {
      resultado = this.produtosService.porCategoria(this.categoriaAtiva);
    }

    if (this.termo) {
      resultado = this.produtosService.buscar(this.termo);
      // se houver categoria + termo, intersecta
      if (this.categoriaAtiva) {
        resultado = resultado.filter(
          (p) => p.categoria === this.categoriaAtiva
        );
      }
    }

    this.produtosFiltrados = resultado;
  }

  limparFiltros(): void {
    this.router.navigate(['/produtos'], { queryParams: {} });
    this.termo = '';
    this.categoriaAtiva = '';
  }

  limparCategoria(): void {
    this.filtrarCategoria('');
  }

  filtrarCategoria(categoria: string): void {
    this.categoriaAtiva = categoria;
    const params: any = {};
    if (this.termo) params['search'] = this.termo;
    if (categoria) params['categoria'] = categoria;
    this.router.navigate(['/produtos'], { queryParams: params });
    this.aplicarFiltros();
  }

  rotuloCategoria(categoria: string): string {
    return this.produtosService.rotuloCategoria(categoria);
  }

  trackById = (_: number, item: Product) => item.id;

  adicionar(produto: Product): void {
    this.carrinho.add(produto);
  }
}
