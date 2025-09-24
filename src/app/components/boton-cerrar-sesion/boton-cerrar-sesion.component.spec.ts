import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BotonCerrarSesionComponent } from './boton-cerrar-sesion.component';

describe('BotonCerrarSesionComponent', () => {
  let component: BotonCerrarSesionComponent;
  let fixture: ComponentFixture<BotonCerrarSesionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BotonCerrarSesionComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BotonCerrarSesionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
