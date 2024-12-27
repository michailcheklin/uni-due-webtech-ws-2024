import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TutorialDec2hexComponent } from './tutorial.dec2hex.component';

describe('TutorialDec2hexComponent', () => {
  let component: TutorialDec2hexComponent;
  let fixture: ComponentFixture<TutorialDec2hexComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TutorialDec2hexComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TutorialDec2hexComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
