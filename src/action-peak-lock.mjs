/**
 * Action-Peak Lock — concrete improvement for Thedeeps Autoediting Bot
 * Detects peak motion + audio transient and locks it to nearest strong beat/cut.
 * Also aggressively removes empty travel in shorts.
 */

export function actionPeakLock(clips, analysis, beats, options = {}) {
  const peakWindow = options.peakWindow ?? 0.3; // seconds around peak
  const maxShift = options.maxShift ?? 0.25;
  const emptyTravelThreshold = options.emptyTravelThreshold ?? 0.45;

  return clips.map(clip => {
    const peak = findPeakAction(analysis, clip.start, clip.end);
    if (!peak) return clip;

    // Find nearest strong beat or scene cut
    const target = findNearestAnchor(peak.time, beats, analysis.sceneCuts, maxShift);
    if (!target) return clip;

    const shift = target - peak.time;
    let newStart = clip.start + shift;
    let newEnd = clip.end + shift;

    // Trim empty travel (low motion stretches)
    const trimmed = trimEmptyTravel({ start: newStart, end: newEnd }, analysis, emptyTravelThreshold);
    return { ...clip, start: trimmed.start, end: trimmed.end, peakLocked: true, peakAt: target };
  });
}

function findPeakAction(analysis, start, end) {
  // Combine motion energy and loudness transients
  let best = null;
  let bestScore = -Infinity;
  for (let t = start; t < end; t += 0.1) {
    const motion = analysis.motionAt(t) ?? 0;
    const loud = analysis.loudnessAt(t) ?? -60;
    const score = motion * 0.7 + Math.max(0, (loud + 40) / 40) * 0.3;
    if (score > bestScore) {
      bestScore = score;
      best = { time: t, score };
    }
  }
  return bestScore > 0.3 ? best : null;
}

function findNearestAnchor(time, beats = [], sceneCuts = [], maxShift) {
  const candidates = [...beats, ...sceneCuts];
  let best = null;
  let bestDist = Infinity;
  for (const c of candidates) {
    const d = Math.abs(c - time);
    if (d < bestDist && d <= maxShift) {
      bestDist = d;
      best = c;
    }
  }
  return best;
}

function trimEmptyTravel(range, analysis, threshold) {
  // Remove leading/trailing low-motion stretches
  let start = range.start;
  let end = range.end;
  while (start < end && (analysis.motionAt(start) ?? 0) < threshold) start += 0.1;
  while (end > start && (analysis.motionAt(end - 0.1) ?? 0) < threshold) end -= 0.1;
  return { start: Math.max(range.start, start), end: Math.min(range.end, end) };
}
