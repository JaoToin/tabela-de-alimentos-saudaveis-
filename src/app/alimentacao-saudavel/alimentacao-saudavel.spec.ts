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
});
