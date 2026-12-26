import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Product, PRODUCTS } from '../data/products';

export interface CartItem extends Product {
  quantidade: number;
}

@Injectable({
  providedIn: 'root',
})
export class CarrinhoService {
  private itensSubject = new BehaviorSubject<CartItem[]>([]);
  itens$ = this.itensSubject.asObservable();

  /** Itens sincronos (útil em templates sem async pipe) */
  get itens(): CartItem[] {
    return this.itensSubject.getValue();
  }

  /** Quantidade total de produtos no carrinho */
  get count(): number {
    return this.itens.reduce((acc, i) => acc + i.quantidade, 0);
  }

  /** Valor total do carrinho */
  get total(): number {
    return this.itens.reduce((acc, i) => acc + i.valor * i.quantidade, 0);
  }

  constructor() {
    this.restaurar();
  }

  private salvar() {
    try {
      localStorage.setItem('btcarrinho', JSON.stringify(this.itens));
    } catch (e) {
      //ignora se localStorage nao disponível
    }
  }

  private restaurar() {
    try {
      const salvo = localStorage.getItem('btcarrinho');
      if (salvo) {
        const itens = JSON.parse(salvo);
        this.itensSubject.next(itens);
      }
    } catch (e) {
      //ignora
    }
  }

  private emit() {
    this.itensSubject.next([...this.itens]);
    this.salvar();
  }

  /** Adiciona produto (incrementa quantidade se ja existir) */
  add(produto: Product) {
    const atual = this.itens;
    const existente = atual.find((i) => i.id === produto.id);
    if (existente) {
      existente.quantidade += 1;
    } else {
      atual.push({ ...produto, quantidade: 1 });
    }
    this.emit();
  }

  /** Remove uma unidade (ou o item se quantidade chegar a zero) */
  remover(produtoId: string) {
    const atual = this.itens;
    const idx = atual.findIndex((i) => i.id === produtoId);
    if (idx === -1) return;
    if (atual[idx].quantidade > 1) {
      atual[idx].quantidade -= 1;
    } else {
      atual.splice(idx, 1);
    }
    this.emit();
  }

  /** Remove o produto completamente */
  removerTodos(produtoId: string) {
    const atual = this.itens.filter((i) => i.id !== produtoId);
    this.itensSubject.next(atual);
    this.salvar();
  }

  /** Limpa o carrinho */
  limpar() {
    this.itensSubject.next([]);
    this.salvar();
  }
}
