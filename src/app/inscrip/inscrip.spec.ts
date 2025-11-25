import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Inscrip } from './inscrip';

describe('Inscrip', () => {
  let component: Inscrip;
  let fixture: ComponentFixture<Inscrip>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Inscrip]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Inscrip);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
