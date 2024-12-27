import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TutorialBin2hexComponent } from './tutorial.bin2hex.component';

describe('TutorialBin2hexComponent', () => {
  let component: TutorialBin2hexComponent;
  let fixture: ComponentFixture<TutorialBin2hexComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TutorialBin2hexComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TutorialBin2hexComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
