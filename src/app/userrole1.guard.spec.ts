import { TestBed } from '@angular/core/testing';

import { Userrole1Guard } from './userrole1.guard';

describe('Userrole1Guard', () => {
  let guard: Userrole1Guard;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    guard = TestBed.inject(Userrole1Guard);
  });

  it('should be created', () => {
    expect(guard).toBeTruthy();
  });
});
