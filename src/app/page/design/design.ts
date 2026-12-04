/* Angular */
import { Component, ChangeDetectionStrategy } from '@angular/core';
/* Service */
import { Screen } from '../../app.screen';

@Component({
  selector: 'app-design',
  imports: [],
  templateUrl: './design.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './design.css',
})
export class Design {
  constructor(
    /* Service */ public screen: Screen,
  ) {}
}
