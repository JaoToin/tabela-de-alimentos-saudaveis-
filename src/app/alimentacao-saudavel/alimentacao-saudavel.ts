import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Tabela } from './tabela';

@Component({
  selector: 'app-alimentacao-saudavel',
  imports: [FormsModule],
  templateUrl: './alimentacao-saudavel.html',
  styleUrl: './alimentacao-saudavel.css',
})
export class AlimentacaoSaudavel {
  alimento?: string;
  valor?: number | string; // Permitimos string temporariamente vinda do input
  descricaoProduto? : string;
  listaTabela: Tabela[] = [];

  addTabela() {
    let tabela = new Tabela();

    tabela.idProduto = this.listaTabela.length + 1;
    tabela.alimentoSaudavel = this.alimento;
    tabela.descricao = this.descricaoProduto;
    
    // Converte o valor digitado para número antes de salvar.
    // Se estiver vazio ou inválido, salva como 0.
    tabela.valorAlimento = Number(this.valor) || 0; 

    this.listaTabela.push(tabela);

    this.alimento = '';
    this.valor = ''; // Limpamos o input
    this.descricaoProduto = '';
  }

  limparTudo() {
    this.listaTabela = [];
  }
}