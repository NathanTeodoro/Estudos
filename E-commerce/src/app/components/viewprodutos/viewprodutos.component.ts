import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { CarrinhoService } from '../../services/carrinho.service';
import { ProdutosService } from '../../services/produtos.service';
import { CartItem } from '../../services/carrinho.service';

@Component({
  selector: 'app-viewprodutos',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './viewprodutos.component.html',
  styleUrls: ['./viewprodutos.component.scss'],
})
export class ViewprodutosComponent implements OnInit {
  itens$ = this.carrinho.itens$;
  total$ = this.carrinho.itens$; // derivado no template via carrinho.total

  constructor(
    public carrinho: CarrinhoService,
    private produtosService: ProdutosService
  ) {}

  ngOnInit(): void {
    this.carrinho.itens$.subscribe();
  }

  trackById = (_: number, item: CartItem) => item.id;

  rotuloCategoria(categoria: string): string {
    return this.produtosService.rotuloCategoria(categoria);
  }

  adicionarUm(item: CartItem) {
    this.carrinho.add(item);
  }

  removerUm(item: CartItem) {
    this.carrinho.remover(item.id);
  }

  removerItem(id: string) {
    this.carrinho.removerTodos(id);
  }

  finalizar() {
    // placeholder: futuramente integra checkout/pagamento
    this.carrinho.limpar();
  }
}
