import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PaginaSuperAdminComponent } from './pagina-super-admin.component';

describe('PaginaSuperAdminComponent', () => {
  let component: PaginaSuperAdminComponent;
  let fixture: ComponentFixture<PaginaSuperAdminComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PaginaSuperAdminComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PaginaSuperAdminComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
