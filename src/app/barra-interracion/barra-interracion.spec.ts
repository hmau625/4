import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BarraInterracion } from './barra-interracion';

describe('BarraInterracion', () => {
  let component: BarraInterracion;
  let fixture: ComponentFixture<BarraInterracion>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BarraInterracion]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BarraInterracion);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
