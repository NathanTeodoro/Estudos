import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CarrinhoService } from '../../services/carrinho.service';
import { ProdutosService } from '../../services/produtos.service';

@Component({
  selector: 'app-toolbar',
  templateUrl: './toolbar.component.html',
  styleUrls: ['./toolbar.component.scss'],
})
export class ToolbarComponent {
  menuAberto = false;
  termoBusca = '';
  categorias: string[] = [];

  constructor(
    private router: Router,
    public carrinho: CarrinhoService,
    private produtosService: ProdutosService
  ) {
    this.categorias = this.produtosService.categorias();
  }

  get carrinhoCount(): number {
    return this.carrinho.count;
  }

  toggleMenu() {
    this.menuAberto = !this.menuAberto;
  }

  fecharMenu() {
    this.menuAberto = false;
  }

  onBuscar() {
    if (!this.termoBusca || !this.termoBusca.trim()) {
      this.router.navigate(['/home']);
      return;
    }
    this.router.navigate(['/produtos'], {
      queryParams: { search: this.termoBusca.trim() },
    });
  }

  limparBusca() {
    this.termoBusca = '';
    this.router.navigate(['/home']);
  }

  irCategoria(categoria: string) {
    this.fecharMenu();
    this.router.navigate(['/produtos'], {
      queryParams: { categoria },
    });
  }

  rotuloCategoria(categoria: string): string {
    return this.produtosService.rotuloCategoria(categoria);
  }
}
