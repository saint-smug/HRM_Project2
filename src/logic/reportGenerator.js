export function generateCounselingReport({ primary, secondary, ranked }) {
  const scoreGap = primary.score - secondary.score;
  const isBlended = scoreGap <= 2;
  const lowAnchors = ranked.slice(-2).map((anchor) => anchor.shortName).join(' and ');

  const executiveSummary = isBlended
    ? `Your profile shows a blended career identity led by ${primary.name}, closely reinforced by ${secondary.name}. This means your most satisfying roles should honor both motivations rather than forcing a choice between them. Career decisions are likely to feel strongest when ${primary.shortName.toLowerCase()} needs are met while ${secondary.shortName.toLowerCase()} priorities are explicitly designed into the role.`
    : `Your results show a clearly differentiated primary anchor: ${primary.name}. ${secondary.name} appears as a secondary influence, which means it should be considered in role design, but it is unlikely to outweigh the needs represented by your primary anchor. Career options that ignore ${primary.shortName.toLowerCase()} drivers may look attractive on paper yet feel misaligned over time.`;

  const interpretation = `The lower relative scores for ${lowAnchors} do not indicate weakness. They indicate that those motives are less likely to be the central criteria you use when judging career fit. This distinction matters: a role can require those capabilities without needing to become the main source of career satisfaction.`;

  const counselingPosition = `From a counseling perspective, your next career move should be evaluated through three questions: whether the role protects your ${primary.shortName.toLowerCase()} drivers, whether it gives enough room for ${secondary.shortName.toLowerCase()} needs, and whether the day-to-day environment reduces the predictable friction points associated with those anchors.`;

  return {
    executiveSummary,
    interpretation,
    counselingPosition,
    combinedTheme: `${primary.shortName} with ${secondary.shortName} influence`
  };
}
