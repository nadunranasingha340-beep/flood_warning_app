import { useState, useEffect } from 'react';
import API, { explainStation } from '../services/api';

const riskChip = (risk) =>
  risk === 'HIGH'
    ? 'bg-red-500 text-white'
    : risk === 'MEDIUM'
      ? 'bg-amber-500 text-slate-950'
      : 'bg-emerald-500 text-slate-950';

export default function ExplainableAIPage() {
  const [xai, setXai] = useState(null);
  const [stationExplanations, setStationExplanations] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    API.get('/explainability')
      .then(res => setXai(res.data))
      .catch(console.error);
  }, []);

  useEffect(() => {
    let active = true;
    const loadStationExplanations = async () => {
      setLoading(true);
      try {
        const predRes = await API.get('/predictions-comparison');
        const predictions = predRes.data ?? [];
        if (!predictions.length) {
          if (active) setStationExplanations([]);
          return;
        }

        // Get the most recent prediction per station
        const latestByStation = new Map();
        for (const p of predictions) {
          const existing = latestByStation.get(p.station_id);
          if (!existing || new Date(p.prediction_date) > new Date(existing.prediction_date)) {
            latestByStation.set(p.station_id, p);
          }
        }

        const explanations = [];
        for (const [, latest] of latestByStation) {
          try {
            const explRes = await explainStation({ station_id: latest.station_id, date: latest.prediction_date });
            explanations.push({
              station_name: latest.station_name,
              station_code: latest.station_code,
              date: latest.prediction_date,
              predicted_water_level: latest.predicted_water_level,
              risk_level: latest.risk_level,
              model_used: latest.model_used,
              ...explRes.data,
            });
          } catch (err) {
            console.error(`Failed to explain ${latest.station_name}:`, err);
          }
        }

        if (active) setStationExplanations(explanations);
      } catch (err) {
        console.error('Failed to load station explanations:', err);
        if (active) setStationExplanations([]);
      } finally {
        if (active) setLoading(false);
      }
    };
    loadStationExplanations();
    return () => { active = false; };
  }, []);

  if (!xai) return <div className="text-slate-400 p-6">Loading Explainable AI analytics...</div>;

  const makeComment = (recent) => {
    const contributions = recent.contributions ?? [];
    const topFactors = contributions.slice(0, 3);
    const prediction = recent.predicted_water_level;
    const threshold = recent.threshold_m;
    const isHigh = recent.risk_level === 'HIGH';
    const lead = topFactors.map(f => f.feature).join(', ');
    return isHigh
      ? `Elevated flood risk for ${recent.station_name} on ${recent.date.split('T')[0]}. Predicted level ${prediction?.toFixed(3)} m exceeds the threshold of ${threshold?.toFixed(3)} m. Key contributing factors: ${lead}.`
      : `Flood risk for ${recent.station_name} on ${recent.date.split('T')[0]} is ${recent.risk_level}. Predicted level ${prediction?.toFixed(3)} m against a threshold of ${threshold?.toFixed(3)} m. Key contributing factors: ${lead}.`;
  };

  return (
    <div>
      <h2 className="text-3xl font-bold mb-6">Explainable AI (XAI) & Feature Importances</h2>
      <div className="grid grid-cols-3 gap-6 mb-8">
        <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700 shadow-xl">
          <h3 className="text-slate-400 text-sm font-medium">Selected Best Model</h3>
          <p className="text-2xl font-bold text-cyan-400 mt-2">{xai.best_model}</p>
        </div>
        <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700 shadow-xl">
          <h3 className="text-slate-400 text-sm font-medium">Test RMSE Accuracy</h3>
          <p className="text-2xl font-bold text-emerald-400 mt-2">{xai.metrics.RMSE.toFixed(4)} m</p>
        </div>
        <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700 shadow-xl">
          <h3 className="text-slate-400 text-sm font-medium">R² Score</h3>
          <p className="text-2xl font-bold text-indigo-400 mt-2">{(xai.metrics.R2 * 100).toFixed(2)}%</p>
        </div>
      </div>

      <div className="bg-slate-800 p-8 rounded-2xl border border-slate-700 shadow-xl mb-8">
        <h3 className="text-xl font-bold mb-6">Most Recent Prediction Explanation per Station</h3>
        {loading ? (
          <div className="h-64 bg-slate-900 rounded-xl flex items-center justify-center text-slate-500">
            <p>Loading station explanations...</p>
          </div>
        ) : stationExplanations.length === 0 ? (
          <div className="h-64 bg-slate-900 rounded-xl flex items-center justify-center text-slate-500 border border-slate-800">
            <p>No recent predictions found. Add readings on the Data Entry page.</p>
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {stationExplanations.map((recent) => {
              const contributions = recent.contributions ?? [];
              const topFactors = contributions.slice(0, 4);
              const prediction = recent.predicted_water_level;
              const threshold = recent.threshold_m;
              return (
                <div key={recent.station_code} className="bg-slate-900/50 p-5 rounded-xl border border-slate-700/50">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <p className="text-xs text-slate-400 uppercase font-medium mb-1">{recent.station_name}</p>
                      <p className="text-[10px] text-slate-500 uppercase">{recent.station_code}</p>
                    </div>
                    <span className={`px-2 py-1 rounded-full text-[10px] font-bold ${riskChip(recent.risk_level)}`}>
                      {recent.risk_level}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 mb-2">{recent.date.split('T')[0]}</p>
                  <div className="mb-3">
                    <p className="text-[10px] text-slate-500 uppercase mb-1">Predicted Level</p>
                    <div className="flex items-baseline gap-1">
                      <span className="text-xl font-bold text-cyan-400">{prediction?.toFixed(3)}</span>
                      <span className="text-xs text-slate-500">m</span>
                    </div>
                    <p className="text-[10px] text-slate-500 mt-1">Threshold: {threshold?.toFixed(3)} m</p>
                  </div>
                  <p className="text-xs text-slate-300 mb-3">{makeComment(recent)}</p>
                  <div className="space-y-1.5">
                    <h4 className="text-[10px] font-semibold text-slate-400 uppercase mb-2">Key Contributing Factors (SHAP)</h4>
                    {topFactors.map((f, i) => (
                      <div key={i} className="flex items-center gap-2">
                        <span className="w-6 text-center text-[10px] font-bold text-slate-500">#{i + 1}</span>
                        <span className="text-xs text-slate-200 truncate">{f.feature}</span>
                        <span className="ml-auto text-[10px] font-mono text-cyan-400">{f.shap_value?.toFixed(4)}</span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {xai && Object.keys(xai.feature_importances ?? {}).length > 0 && (
        <div className="bg-slate-800 p-8 rounded-2xl border border-slate-700 shadow-xl">
          <h3 className="text-xl font-bold mb-6">Key Influencing Factors (Global Feature Importances)</h3>
          <div className="space-y-4">
            {Object.entries(xai.feature_importances).slice(0, 10).map(([feat, score]) => (
              <div key={feat}>
                <div className="flex justify-between text-sm font-medium mb-1.5">
                  <span>{feat}</span>
                  <span className="text-cyan-400">{(score * 100).toFixed(1)}%</span>
                </div>
                <div className="w-full bg-slate-900 h-2.5 rounded-full overflow-hidden">
                  <div className="bg-gradient-to-r from-cyan-500 to-blue-600 h-full rounded-full" style={{ width: `${score * 100}%` }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
