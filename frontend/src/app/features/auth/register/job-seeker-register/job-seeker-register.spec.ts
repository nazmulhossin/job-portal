import { ComponentFixture, TestBed } from '@angular/core/testing';

import { JobSeekerRegister } from './job-seeker-register';

describe('JobSeekerRegister', () => {
  let component: JobSeekerRegister;
  let fixture: ComponentFixture<JobSeekerRegister>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [JobSeekerRegister]
    })
    .compileComponents();

    fixture = TestBed.createComponent(JobSeekerRegister);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
