import { TestBed } from '@angular/core/testing';

import { CandyGuard } from './candy.guard';

describe('CandyGuard', () => {
  let guard: CandyGuard;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    guard = TestBed.inject(CandyGuard);
  });

  it('should be created', () => {
    expect(guard).toBeTruthy();
  });
});
