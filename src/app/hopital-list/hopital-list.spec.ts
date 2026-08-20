import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HopitalList } from './hopital-list';

describe('HopitalList', () => {
  let component: HopitalList;
  let fixture: ComponentFixture<HopitalList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HopitalList],
    }).compileComponents();

    fixture = TestBed.createComponent(HopitalList);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
