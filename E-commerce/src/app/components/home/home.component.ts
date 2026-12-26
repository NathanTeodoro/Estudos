import { Component } from '@angular/core';
import { ProdutosService } from '../../services/produtos.service';
import { CarrinhoService } from '../../services/carrinho.service';
import { Product } from '../../data/products';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss'],
})
export class HomeComponent {
  categorias: string[] = [];
  destaques: Product[] = [];

  constructor(
    private produtosService: ProdutosService,
    public carrinho: CarrinhoService
  ) {
    this.categorias = this.produtosService.categorias().slice(0, 8);
    this.destaques = this.produtosService.listar().slice(0, 8);
  }

  rotuloCategoria(categoria: string): string {
    return this.produtosService.rotuloCategoria(categoria);
  }

  irCategoria(categoria: string) {
    // navegacao por query param feita no toolbar/produtos
  }

  trackById = (_: number, item: Product) => item.id;

  adicionar(produto: Product) {
    this.carrinho.add(produto);
  }
}
