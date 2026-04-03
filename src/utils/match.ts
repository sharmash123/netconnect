import type { User, AppEvent } from '../types';

function tokenize(textArray: string[]): string[] {
  return textArray
    .join(' ')
    .toLowerCase()
    .replace(/[^\w\s]/g, '')
    .split(/\s+/)
    .filter(Boolean);
}

function calculateCosineSimilarity(vecA: Record<string, number>, vecB: Record<string, number>): number {
  const allKeys = new Set([...Object.keys(vecA), ...Object.keys(vecB)]);
  
  let dotProduct = 0;
  let normA = 0;
  let normB = 0;

  allKeys.forEach((key) => {
    const aVal = vecA[key] || 0;
    const bVal = vecB[key] || 0;
    dotProduct += aVal * bVal;
    normA += aVal * aVal;
    normB += bVal * bVal;
  });

  if (normA === 0 || normB === 0) return 0;
  return dotProduct / (Math.sqrt(normA) * Math.sqrt(normB));
}

function buildFrequencyMap(tokens: string[]): Record<string, number> {
  const map: Record<string, number> = {};
  tokens.forEach(t => { map[t] = (map[t] || 0) + 1; });
  return map;
}

export function calculateMatch(userA: User, userB: User, events: AppEvent[] = []): { score: number, reason: string, vector: number[] } {
  if (userA.id === userB.id) return { score: 0, reason: 'Same user', vector: [] };

  // 1. Prepare Vectors for Skills and Interests
  const tokensA = tokenize([...userA.skills, ...userA.interests]);
  const tokensB = tokenize([...userB.skills, ...userB.interests]);

  const mapA = buildFrequencyMap(tokensA);
  const mapB = buildFrequencyMap(tokensB);

  let nlpSimilarityScore = calculateCosineSimilarity(mapA, mapB) * 100; // 0 to 100

  // 2. Role Compatibility Boost
  // Recruiter + Seeker match well
  if (
    (userA.role === 'Recruiter' && userB.role === 'Seeker') ||
    (userA.role === 'Seeker' && userB.role === 'Recruiter')
  ) {
    nlpSimilarityScore += 10;
  }

  // 3. Session-Awareness (Events)
  const sharedEvents = events.filter(e => e.joined_users.includes(userA.id) && e.joined_users.includes(userB.id));
  if (sharedEvents.length > 0) {
    nlpSimilarityScore += 15 * sharedEvents.length;
  }

  // Cap at 99% (so it feels realistic and competitive)
  let finalScore = Math.min(Math.max(nlpSimilarityScore, 10), 99);
  
  // Format visual fake feature vector
  const visualVector = [
    parseFloat((nlpSimilarityScore / 100).toFixed(2)),
    sharedEvents.length > 0 ? 0.8 : 0.1,
    userA.role !== userB.role ? 0.9 : 0.3,
    parseFloat((Math.random() * (0.9 - 0.1) + 0.1).toFixed(2)),
    parseFloat((Math.random() * (0.9 - 0.1) + 0.1).toFixed(2))
  ];

  // Derive highest overlap reason
  const overlapSkills = userA.skills.filter(s => userB.skills.includes(s));
  const overlapInterests = userA.interests.filter(i => userB.interests.includes(i));
  
  let reason = "High Role Compatibility";
  if (overlapSkills.length > 0) {
    reason = `Matches your skills in ${overlapSkills[0]}`;
  } else if (overlapInterests.length > 0) {
    reason = `Matches your interest in ${overlapInterests[0]}`;
  } else if (sharedEvents.length > 0) {
    reason = `Attending the same event: ${sharedEvents[0].title}`;
  }

  return {
    score: Math.round(finalScore),
    reason,
    vector: visualVector
  };
}
