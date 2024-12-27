import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TutorialHex2binComponent } from './tutorial.hex2bin.component';

describe('TutorialHex2binComponent', () => {
  let component: TutorialHex2binComponent;
  let fixture: ComponentFixture<TutorialHex2binComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TutorialHex2binComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TutorialHex2binComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
