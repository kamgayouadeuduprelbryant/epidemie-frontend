import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HopitalForm } from './hopital-form';

describe('HopitalForm', () => {
  let component: HopitalForm;
  let fixture: ComponentFixture<HopitalForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HopitalForm],
    }).compileComponents();

    fixture = TestBed.createComponent(HopitalForm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
