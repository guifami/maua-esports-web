import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ChartConfiguration } from 'chart.js';
import { MATCHES, OVERALL, RESULTS_BY_GAME, RESULTS_BY_MONTH } from '../../domain/statistics';
import { ChartCanvas } from '../../ui/chart-canvas';

const NAVY = '#081d3d';
const GOLD = '#fbb03c';
const noGrid = { grid: { display: false } };

@Component({
  selector: 'app-statistics',
  imports: [ChartCanvas],
  templateUrl: './statistics.html',
  styleUrl: './statistics.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Statistics {
  protected readonly charts: readonly {
    readonly name: string;
    readonly wide: boolean;
    readonly config: ChartConfiguration;
  }[] = [
    {
      name: 'Vitórias e derrotas por jogo',
      wide: true,
      config: {
        type: 'bar',
        data: {
          labels: RESULTS_BY_GAME.labels,
          datasets: [
            { label: 'Vitórias', data: RESULTS_BY_GAME.wins, backgroundColor: NAVY },
            { label: 'Derrotas', data: RESULTS_BY_GAME.losses, backgroundColor: GOLD },
          ],
        },
        options: { maintainAspectRatio: false, scales: { x: noGrid, y: { beginAtZero: true } } },
      },
    },
    {
      name: 'Proporção de vitórias',
      wide: false,
      config: {
        type: 'doughnut',
        data: {
          labels: OVERALL.labels,
          datasets: [{ data: OVERALL.share, backgroundColor: [NAVY, GOLD], borderWidth: 0 }],
        },
        options: { maintainAspectRatio: false },
      },
    },
    {
      name: 'Partidas por trimestre',
      wide: false,
      config: {
        type: 'bar',
        data: {
          labels: MATCHES.labels,
          datasets: [{ label: 'Partidas', data: MATCHES.played, backgroundColor: NAVY }],
        },
        options: {
          indexAxis: 'y',
          maintainAspectRatio: false,
          scales: { x: { ...noGrid, beginAtZero: true }, y: noGrid },
        },
      },
    },
    {
      name: 'Vitórias e derrotas por mês',
      wide: true,
      config: {
        type: 'line',
        data: {
          labels: RESULTS_BY_MONTH.labels,
          datasets: [
            {
              label: 'Vitórias',
              data: RESULTS_BY_MONTH.wins,
              backgroundColor: NAVY,
              borderColor: NAVY,
              borderWidth: 1,
              tension: 0.1,
            },
            {
              label: 'Derrotas',
              data: RESULTS_BY_MONTH.losses,
              backgroundColor: GOLD,
              borderColor: GOLD,
              borderWidth: 1,
            },
          ],
        },
        options: { maintainAspectRatio: false, scales: { x: noGrid, y: { beginAtZero: true } } },
      },
    },
  ];
}
