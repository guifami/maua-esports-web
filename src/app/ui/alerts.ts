import { Injectable } from '@angular/core';

/** Pop-up messages. The library is only downloaded when the first one is shown. */
@Injectable({ providedIn: 'root' })
export class Alerts {
  success(message: string): Promise<void> {
    return this.show(message, 'success');
  }

  error(message: string): Promise<void> {
    return this.show(message, 'error');
  }

  private async show(text: string, icon: 'success' | 'error'): Promise<void> {
    const { default: Swal } = await import('sweetalert2');
    void Swal.fire({ text, icon });
  }
}
