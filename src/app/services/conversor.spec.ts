import { TestBed } from '@angular/core/testing';

import { ConversorComponent } from '../components/conversor/conversor';

describe('ConversorComponent', () => {
  let service: ConversorComponent;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ConversorComponent);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
