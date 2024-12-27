import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TutorialBin2decComponent } from './tutorial.bin2dec.component';

describe('TutorialBin2decComponent', () => {
  let component: TutorialBin2decComponent;
  let fixture: ComponentFixture<TutorialBin2decComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TutorialBin2decComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TutorialBin2decComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
