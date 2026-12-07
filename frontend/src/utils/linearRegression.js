// Shared Ordinary Least Squares (OLS) Linear Regression with optional seasonal decomposition

const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export class LinearRegressionForecastingModel {
  constructor() {
    this.slope = 0;
    this.intercept = 0;
    this.rSquared = 0;
    this.trained = false;
    this.lastRetrained = null;
    this.retrainThreshold = 3;
    this.newDataPoints = [];
    this.seasonalFactors = new Array(12).fill(1);
    this.usesSeasonality = false;
    this.monthlyStats = [];
    this.confidenceIntervals = [];
    this.sampleCount = 0;
    this.xMean = 0;
    this.xVariance = 0;
    this.residualStdError = 0;
    this.accuracyMetrics = {
      mae: 0,
      mape: 0,
      rmse: 0,
      forecastBias: 0
    };
  }

  addDataPoint(time, demand) {
    this.newDataPoints.push({ time, demand });
    if (this.newDataPoints.length >= this.retrainThreshold) {
      return this.incrementalRetrain();
    }
    return false;
  }

  incrementalRetrain() {
    if (this.newDataPoints.length === 0) return false;
    this.lastRetrained = new Date();
    this.newDataPoints = [];
    return true;
  }

  _computeFitMetrics(actualY, predictedY) {
    const n = actualY.length;
    if (n === 0) return;

    const yMean = actualY.reduce((a, b) => a + b, 0) / n;
    const ssTot = actualY.reduce((sum, yi) => sum + Math.pow(yi - yMean, 2), 0);
    const ssRes = actualY.reduce((sum, yi, i) => sum + Math.pow(yi - predictedY[i], 2), 0);

    if (ssTot === 0) {
      this.rSquared = ssRes === 0 ? 1 : 0;
    } else {
      this.rSquared = Math.max(0, Math.min(1, 1 - ssRes / ssTot));
    }

    const absErrors = actualY.map((yi, i) => Math.abs(yi - predictedY[i]));
    const mae = absErrors.reduce((a, b) => a + b, 0) / n;
    const rmse = Math.sqrt(ssRes / n);

    const nonZeroPctErrors = actualY
      .map((yi, i) => (yi !== 0 ? Math.abs((yi - predictedY[i]) / yi) * 100 : null))
      .filter((v) => v !== null);
    const mape =
      nonZeroPctErrors.length > 0
        ? nonZeroPctErrors.reduce((a, b) => a + b, 0) / nonZeroPctErrors.length
        : 0;

    const totalActual = actualY.reduce((a, b) => a + b, 0);
    const totalPred = predictedY.reduce((a, b) => a + b, 0);
    const forecastBias = totalActual !== 0 ? (totalPred - totalActual) / totalActual : 0;

    const dof = Math.max(1, n - 2);
    this.residualStdError = Math.sqrt(ssRes / dof);

    this.accuracyMetrics = {
      mae: Math.round(mae),
      mape: Number(mape.toFixed(1)),
      rmse: Math.round(rmse),
      forecastBias: Number(forecastBias.toFixed(3))
    };
  }

  train(X, y) {
    if (!Array.isArray(X) || !Array.isArray(y) || X.length !== y.length || X.length === 0) {
      throw new Error('Invalid training data');
    }

    const n = X.length;
    this.sampleCount = n;
    this.usesSeasonality = false;
    this.seasonalFactors = new Array(12).fill(1);

    const sumX = X.reduce((a, b) => a + b, 0);
    const sumY = y.reduce((a, b) => a + b, 0);
    const sumXY = X.reduce((sum, xi, i) => sum + xi * y[i], 0);
    const sumX2 = X.reduce((sum, xi) => sum + xi * xi, 0);

    const denom = n * sumX2 - sumX * sumX;
    if (n < 2 || denom === 0) {
      this.slope = 0;
      this.intercept = sumY / n;
    } else {
      this.slope = (n * sumXY - sumX * sumY) / denom;
      this.intercept = (sumY - this.slope * sumX) / n;
    }

    this.xMean = sumX / n;
    this.xVariance = X.reduce((sum, xi) => sum + Math.pow(xi - this.xMean, 2), 0);

    const fittedY = X.map((xi) => this.slope * xi + this.intercept);
    this._computeFitMetrics(y, fittedY);

    this.confidenceIntervals = X.map((xi, i) => {
      const leverage = this.xVariance > 0 ? Math.pow(xi - this.xMean, 2) / this.xVariance : 0;
      const se = this.residualStdError * Math.sqrt(1 / n + leverage);
      return {
        lower: Math.max(0, y[i] - 1.96 * se),
        upper: y[i] + 1.96 * se
      };
    });

    this.trained = true;
    this.lastRetrained = new Date();

    return {
      slope: this.slope,
      intercept: this.intercept,
      rSquared: this.rSquared,
      lastRetrained: this.lastRetrained
    };
  }

  trainWithSeasonality(X, y) {
    if (!Array.isArray(X) || !Array.isArray(y) || X.length !== y.length || X.length === 0) {
      throw new Error('Invalid training data');
    }

    const monthlyAverages = new Array(12).fill(0);
    const monthlyCounts = new Array(12).fill(0);

    X.forEach((x, i) => {
      const monthIndex = ((Math.round(x) - 1) % 12 + 12) % 12;
      monthlyAverages[monthIndex] += y[i];
      monthlyCounts[monthIndex]++;
    });

    for (let i = 0; i < 12; i++) {
      if (monthlyCounts[i] > 0) {
        monthlyAverages[i] /= monthlyCounts[i];
      }
    }

    const populated = monthlyAverages.filter((_, i) => monthlyCounts[i] > 0);
    const overallAverage = populated.length > 0 ? populated.reduce((a, b) => a + b, 0) / populated.length : 0;

    const computedFactors = monthlyAverages.map((avg, i) =>
      monthlyCounts[i] > 0 && overallAverage > 0 ? avg / overallAverage : 1
    );

    this.monthlyStats = monthlyAverages.map((avg, i) => ({
      month: MONTH_NAMES[i],
      averageDemand: Math.round(avg),
      factor: computedFactors[i].toFixed(2),
      seasonalFactor: computedFactors[i].toFixed(2),
      multiplier: computedFactors[i].toFixed(2),
      impact:
        computedFactors[i] > 1.15
          ? 'Peak Season'
          : computedFactors[i] > 1.05
            ? 'High Demand'
            : computedFactors[i] < 0.9
              ? 'Low Season'
              : computedFactors[i] < 0.98
                ? 'Below Average'
                : 'Average'
    }));

    // Seasonal multiplicative decomposition requires >= 24 months (>= 2 cycles)
    // so that dividing by monthly means does not collapse single-year data to a flat line.
    const hasMultipleCycles = X.length >= 24 && monthlyCounts.some((c) => c >= 2);

    if (hasMultipleCycles) {
      this.seasonalFactors = computedFactors;
      const yAdjusted = y.map((value, i) => {
        const monthIndex = ((Math.round(X[i]) - 1) % 12 + 12) % 12;
        const factor = this.seasonalFactors[monthIndex] || 1;
        return factor > 0 ? value / factor : value;
      });

      this.train(X, yAdjusted);
      this.usesSeasonality = true;
      this.seasonalFactors = computedFactors;

      // Recompute accuracy metrics against actual unadjusted y using seasonal predictions
      const seasonalPreds = this.predictWithSeasonality(X);
      this._computeFitMetrics(y, seasonalPreds);
    } else {
      this.train(X, y);
      this.seasonalFactors = computedFactors;
      this.usesSeasonality = false;
    }

    return {
      slope: this.slope,
      intercept: this.intercept,
      rSquared: this.rSquared,
      lastRetrained: this.lastRetrained
    };
  }

  predict(X) {
    if (!this.trained) {
      throw new Error('Model not trained');
    }
    return X.map((x) => this.slope * x + this.intercept);
  }

  predictWithSeasonality(X) {
    const basePredictions = this.predict(X);
    if (!this.usesSeasonality) {
      return basePredictions;
    }
    return basePredictions.map((pred, i) => {
      const monthIndex = ((Math.round(X[i]) - 1) % 12 + 12) % 12;
      return pred * (this.seasonalFactors[monthIndex] || 1);
    });
  }

  predictWithConfidence(X, confidence = 0.95) {
    const predictions = this.usesSeasonality ? this.predictWithSeasonality(X) : this.predict(X);
    const zScore = confidence >= 0.99 ? 2.576 : confidence >= 0.95 ? 1.96 : 1.645;
    const n = Math.max(1, this.sampleCount);
    const baseErr = this.residualStdError > 0 ? this.residualStdError : Math.max(1, this.accuracyMetrics.mae);

    return predictions.map((rawPred, i) => {
      const pred = Math.max(0, rawPred);
      const x = X[i];
      const leverage = this.xVariance > 0 ? Math.pow(x - this.xMean, 2) / this.xVariance : 0;
      const se = baseErr * Math.sqrt(1 + 1 / n + leverage);
      const margin = zScore * se;

      return {
        prediction: Math.round(pred),
        lowerBound: Math.max(0, Math.round(pred - margin)),
        upperBound: Math.round(pred + margin),
        confidence: Math.round(confidence * 100)
      };
    });
  }

  getStatus() {
    return {
      trained: this.trained,
      lastRetrained: this.lastRetrained,
      pendingUpdates: this.newDataPoints.length,
      rSquared: this.rSquared,
      accuracy: this.rSquared,
      slope: this.slope,
      intercept: this.intercept,
      usesSeasonality: this.usesSeasonality,
      accuracyMetrics: this.accuracyMetrics,
      dataPoints: this.sampleCount
    };
  }

  getSeasonalInsights() {
    return this.monthlyStats;
  }
}

export function aggregateQuarterly(monthlyData) {
  if (!Array.isArray(monthlyData) || monthlyData.length === 0) return [];
  const quarters = {};

  monthlyData.forEach((item) => {
    const q = Math.ceil(item.month / 3);
    const key = `${item.year}-Q${q}`;
    if (!quarters[key]) {
      quarters[key] = {
        id: key,
        year: item.year,
        quarter: q,
        month: `Q${q}`,
        period: `Q${q} ${item.year}`,
        demand: 0,
        revenue: 0,
        orders: 0
      };
    }
    quarters[key].demand += item.demand || 0;
    quarters[key].revenue += item.revenue || 0;
    quarters[key].orders += item.orders || item.orderCount || 0;
  });

  return Object.values(quarters).sort((a, b) =>
    a.year !== b.year ? a.year - b.year : a.quarter - b.quarter
  );
}
