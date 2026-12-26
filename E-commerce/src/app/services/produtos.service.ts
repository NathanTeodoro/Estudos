import { Injectable } from '@angular/core';
import { Product, PRODUCTS } from '../data/products';

@Injectable({
  providedIn: 'root',
})
export class ProdutosService {
  private produtos: Product[] = PRODUCTS;

  listar(): Product[] {
    return [...this.produtos];
  }

  buscar(termo: string): Product[] {
    if (!termo) return this.listar();
    const t = termo.toLowerCase().trim();
    return this.produtos.filter(
      (p) =>
        p.titulo.toLowerCase().includes(t) ||
        p.categoria.toLowerCase().includes(t)
    );
  }

  categorias(): string[] {
    // normaliza categorias (remove '+', deixa legível)
    const uniq = new Set<string>();
    this.produtos.forEach((p) => uniq.add(p.categoria));
    return Array.from(uniq).sort();
  }

  rotuloCategoria(categoria: string): string {
    return categoria
      .split('+')
      .map((p) => p.charAt(0).toUpperCase() + p.slice(1))
      .join(' ');
  }

  porCategoria(categoria: string): Product[] {
    return this.produtos.filter((p) => p.categoria === categoria);
  }

  porId(id: string): Product | undefined {
    return this.produtos.find((p) => p.id === id);
  }
}
