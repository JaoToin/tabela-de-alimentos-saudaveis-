import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AlimentacaoSaudavel } from './alimentacao-saudavel';

describe('AlimentacaoSaudavel', () => {
  let component: AlimentacaoSaudavel;
  let fixture: ComponentFixture<AlimentacaoSaudavel>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AlimentacaoSaudavel],
    }).compileComponents();

    fixture = TestBed.createComponent(AlimentacaoSaudavel);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should convert the entered value into a number when adding a food', () => {
    component.alimento = 'Maçã';
    component.valor = '2.5' as unknown as number;

    component.addTabela();

    expect(component.listaTabela[0].alimentoSaudavel).toBe('Maçã');
    expect(component.listaTabela[0].valorAlimento).toBe(2.5);
  });
});
