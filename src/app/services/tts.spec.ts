import { TestBed } from '@angular/core/testing';

import { TtsComponent } from '../components/tts/tts';

describe('TtsComponent', () => {
  let service: TtsComponent;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TtsComponent);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
