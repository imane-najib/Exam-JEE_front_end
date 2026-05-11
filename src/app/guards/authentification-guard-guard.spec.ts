import { TestBed } from '@angular/core/testing';
import { CanActivateFn } from '@angular/router';

import { authentificationGuardGuard } from './authentification-guard-guard';

describe('authentificationGuardGuard', () => {
  const executeGuard: CanActivateFn = (...guardParameters) =>
    TestBed.runInInjectionContext(() => authentificationGuardGuard(...guardParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeGuard).toBeTruthy();
  });
});
