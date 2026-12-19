import { Directive, ElementRef, OnDestroy, OnInit, inject, input } from '@angular/core';
import {
  ArcElement,
  BarController,
  BarElement,
  CategoryScale,
  Chart,
  ChartConfiguration,
  DoughnutController,
  Legend,
  LineController,
  LineElement,
  LinearScale,
  PointElement,
  Tooltip,
} from 'chart.js';

Chart.register(
  ArcElement,
  BarController,
  BarElement,
  CategoryScale,
  DoughnutController,
  Legend,
  LineController,
  LineElement,
  LinearScale,
  PointElement,
  Tooltip,
);

/** Draws a Chart.js chart on a canvas. */
@Directive({ selector: 'canvas[appChart]' })
export class ChartCanvas implements OnInit, OnDestroy {
  readonly appChart = input.required<ChartConfiguration>();
  private readonly canvas = inject<ElementRef<HTMLCanvasElement>>(ElementRef).nativeElement;
  private chart?: Chart;

  ngOnInit(): void {
    this.chart = new Chart(this.canvas, this.appChart());
  }

  ngOnDestroy(): void {
    this.chart?.destroy();
  }
}
