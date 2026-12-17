import { TestBed } from '@angular/core/testing';
import { Origem } from './origem';

describe('Origem', () => {
  let service: Origem;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Origem);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
