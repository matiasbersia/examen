import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { producto } from '../../../interface/producto';


@Component({
  selector: 'app-productos',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './productos.component.html',
  styleUrls: ['./productos.component.css']
})
export class ProductosComponent {
  @Input() productos:producto[]=[]
}
