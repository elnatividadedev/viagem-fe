import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ShowOrigem } from './show-origem';

describe('ShowOrigem', () => {
  let component: ShowOrigem;
  let fixture: ComponentFixture<ShowOrigem>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ShowOrigem],
    }).compileComponents();

    fixture = TestBed.createComponent(ShowOrigem);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
