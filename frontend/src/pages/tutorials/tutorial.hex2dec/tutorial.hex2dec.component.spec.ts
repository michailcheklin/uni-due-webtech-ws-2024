import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TutorialHex2decComponent } from './tutorial.hex2dec.component';

describe('TutorialHex2decComponent', () => {
  let component: TutorialHex2decComponent;
  let fixture: ComponentFixture<TutorialHex2decComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TutorialHex2decComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TutorialHex2decComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
