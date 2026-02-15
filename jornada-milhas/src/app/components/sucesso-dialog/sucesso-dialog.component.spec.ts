import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SucessoDialogComponent } from './sucesso-dialog.component';

describe('SucessoDialogComponent', () => {
  let component: SucessoDialogComponent;
  let fixture: ComponentFixture<SucessoDialogComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SucessoDialogComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SucessoDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
