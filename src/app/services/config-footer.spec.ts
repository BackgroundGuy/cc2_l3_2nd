import { TestBed } from '@angular/core/testing';

import { ConfigFooter } from './config-footer';

describe('ConfigFooter', () => {
  let service: ConfigFooter;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ConfigFooter);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
