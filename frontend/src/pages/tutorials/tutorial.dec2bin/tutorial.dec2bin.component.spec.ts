import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TutorialDec2binComponent } from './tutorial.dec2bin.component';

describe('TutorialDec2binComponent', () => {
  let component: TutorialDec2binComponent;
  let fixture: ComponentFixture<TutorialDec2binComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TutorialDec2binComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TutorialDec2binComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
