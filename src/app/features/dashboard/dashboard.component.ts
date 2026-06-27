import { Component, OnDestroy, OnInit } from '@angular/core';
import { DashboardApiService } from 'src/app/core/services/dashboard-api.service';
import { LocalDbService } from 'src/app/core/services/local-db.service';
import { ToastService } from 'src/app/core/services/toast.service';
import { DashboardResponse } from 'src/app/core/models/dashboard.model';

import * as am5 from '@amcharts/amcharts5';
import * as am5xy from '@amcharts/amcharts5/xy';
import * as am5percent from '@amcharts/amcharts5/percent';
import am5themes_Animated from '@amcharts/amcharts5/themes/Animated';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.sass'],
})
export class DashboardComponent implements OnInit, OnDestroy {
  overview: DashboardResponse = {
    success: false,
    chartDonut: [],
    chartBar: [],
    tableUsers: [],
  };

  isLoading = true;
  loadError = '';

  private donutChartRoot?: am5.Root;
  private barChartRoot?: am5.Root;

  constructor(
    private dashboardApi: DashboardApiService,
    private localDb: LocalDbService,
    private toast: ToastService,
  ) {}

  ngOnInit(): void {
    this.dashboardApi.fetchOverview().subscribe({
      next: async (data) => {
        this.overview = data;
        await this.localDb.saveDashboardOverview(data);
        this.isLoading = false;
        this.renderCharts();
      },
      error: async () => {
        const cached = await this.localDb.getDashboardOverview();

        if (cached) {
          this.overview = cached;
          this.isLoading = false;
          this.toast.show('success', 'Showing cached dashboard data (offline mode).');
          this.renderCharts();
          return;
        }

        this.isLoading = false;
        this.loadError = 'Unable to load dashboard data.';
        this.toast.show('error', this.loadError);
      },
    });
  }

  ngOnDestroy(): void {
    this.disposeCharts();
  }

  private renderCharts(): void {
    setTimeout(() => {
      this.disposeCharts();
      this.buildDonutChart();
      this.buildBarChart();
    });
  }

  private disposeCharts(): void {
    this.donutChartRoot?.dispose();
    this.barChartRoot?.dispose();
  }

  private buildDonutChart(): void {
    this.donutChartRoot = am5.Root.new('donutChart');
    this.donutChartRoot.setThemes([am5themes_Animated.new(this.donutChartRoot)]);

    const chart = this.donutChartRoot.container.children.push(
      am5percent.PieChart.new(this.donutChartRoot, {
        layout: this.donutChartRoot.verticalLayout,
      }),
    );

    const series = chart.series.push(
      am5percent.PieSeries.new(this.donutChartRoot, {
        valueField: 'value',
        categoryField: 'name',
        innerRadius: am5.percent(55),
      }),
    );

    series.data.setAll(this.overview.chartDonut);
  }

  private buildBarChart(): void {
    this.barChartRoot = am5.Root.new('barChart');
    this.barChartRoot.setThemes([am5themes_Animated.new(this.barChartRoot)]);

    const chart = this.barChartRoot.container.children.push(
      am5xy.XYChart.new(this.barChartRoot, {}),
    );

    const xAxis = chart.xAxes.push(
      am5xy.CategoryAxis.new(this.barChartRoot, {
        categoryField: 'name',
        renderer: am5xy.AxisRendererX.new(this.barChartRoot, {
          minGridDistance: 20,
        }),
      }),
    );

    xAxis.data.setAll(this.overview.chartBar);

    const yAxis = chart.yAxes.push(
      am5xy.ValueAxis.new(this.barChartRoot, {
        renderer: am5xy.AxisRendererY.new(this.barChartRoot, {}),
      }),
    );

    const series = chart.series.push(
      am5xy.ColumnSeries.new(this.barChartRoot, {
        xAxis,
        yAxis,
        valueYField: 'value',
        categoryXField: 'name',
      }),
    );

    series.data.setAll(this.overview.chartBar);
  }
}
