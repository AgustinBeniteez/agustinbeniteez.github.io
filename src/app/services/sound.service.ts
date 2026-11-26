import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class SoundService {
  public soundEnabled = false;

  playPaperFlip(): void {}

  playChime(): void {}

  toggleSound(): boolean {
    this.soundEnabled = false;
    return false;
  }
}
