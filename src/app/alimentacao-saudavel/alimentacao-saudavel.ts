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
  alimento? : string;
  valor? : number;
  listaTabela: Tabela[] = []

  addTabela(){

    let  tabela = new Tabela();

    tabela.idProduto = this.listaTabela.length + 1
    tabela.alimentoSaudavel = this.alimento
    tabela.valorAlimento = this.valor

    this.listaTabela.push(tabela)

    this.alimento = ''
    this.valor = 0.0
  }

  limparTudo(){
    this.listaTabela = []
  }


}
