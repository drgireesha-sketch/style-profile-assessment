import { useState } from 'react';
import { Analytics } from '@vercel/analytics/react';
import Landing from './components/Landing';
import Intake from './components/Intake';
import Assessment from './components/Assessment';
import Report from './components/Report';
import { computeScores, resolveStyle } from './utils/scoring';

const STAGES = {
  LANDING: 'landing',
  INTAKE: 'intake',
  ASSESSMENT: 'assessment',
  REPORT: 'report',
};

export default function App() {
  const [stage, setStage] = useState(STAGES.LANDING);
  const [intake, setIntake] = useState(null);
  const [scores, setScores] = useState(null);
  const [styleResult, setStyleResult] = useState(null);

  function handleIntakeSubmit(data) {
    setIntake(data);
    setStage(STAGES.ASSESSMENT);
  }

  function handleAssessmentComplete(responses) {
    const computed = computeScores(responses);
    const resolved = resolveStyle(computed);
    setScores(computed);
    setStyleResult(resolved);
    setStage(STAGES.REPORT);
  }

  return (
    <>
      {stage === STAGES.LANDING && <Landing onStart={() => setStage(STAGES.INTAKE)} />}
      {stage === STAGES.INTAKE && <Intake onSubmit={handleIntakeSubmit} />}
      {stage === STAGES.ASSESSMENT && <Assessment onComplete={handleAssessmentComplete} />}
      {stage === STAGES.REPORT && scores && (
        <Report scores={scores} styleResult={styleResult} intake={intake} />
      )}
      <Analytics />
    </>
  );
}
