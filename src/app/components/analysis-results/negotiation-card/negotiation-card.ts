import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NegotiationStrategy } from '../../../models/invoice.model';

@Component({
  selector: 'app-negotiation-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './negotiation-card.html',
  styleUrls: ['./negotiation-card.css']
})
export class NegotiationCardComponent {
  @Input() strategy!: NegotiationStrategy;
  copied = false;

  copyToClipboard() {
    navigator.clipboard.writeText(this.strategy.email_draft).then(() => {
      this.copied = true;
      setTimeout(() => this.copied = false, 2000);
    });
  }
}
