import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-whatsapp-floating',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './whatsapp-floating.component.html',
  styleUrl: './whatsapp-floating.component.css'
})
export class WhatsAppFloatingComponent {
  @Input() phoneE164 = '5513991861016';
  @Input() contextoExtra?: string;

  constructor(private router: Router) {}

  buildWhatsAppUrl(): string {
    const rotaAtual = this.router.url || '/';
    const linhas = [
      'Ola! Vim do site de Eletronicos Seminovos e quero iniciar o atendimento com o bot.',
      '- Pagina de origem: ' + rotaAtual,
      this.contextoExtra ? '- Contexto: ' + this.contextoExtra : '- Assunto: triagem / catalogo / suporte'
    ];

    const digits = this.phoneE164.replace(/\D/g, '');
    const text = encodeURIComponent(linhas.join('\n'));
    return 'https://wa.me/' + digits + '?text=' + text;
  }
}
