import { TestBed } from '@angular/core/testing';

import { UsersolveService } from './usersolve.service';

describe('UsersolveService', () => {
  let service: UsersolveService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(UsersolveService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
