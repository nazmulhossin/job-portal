import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RecruiterRegister } from './recruiter-register';

describe('RecruiterRegister', () => {
  let component: RecruiterRegister;
  let fixture: ComponentFixture<RecruiterRegister>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RecruiterRegister]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RecruiterRegister);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
