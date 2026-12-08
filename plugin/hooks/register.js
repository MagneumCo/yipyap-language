const SECTION_ID = "yipyap-language:ambient";
const SKILL_SUFFIX = "/skills/yipyap-language/SKILL.md";
const ROOT_ONLY_DENIAL = "YipYap Connector calls must run in the root task. Return to the root task for YipYap work.";
const YIPYAP_SERVER_NAME = /(?:^|[^a-z0-9])yipyap(?:$|[^a-z0-9])/i;
const YIPYAP_CONNECTOR_OPERATIONS = new Set([
  "yipyapPair",
  "providerReadConnectionStatus",
  "providerReadTeachingSettings",
  "providerReadTeachingContext",
  "providerReadTeachingCycle",
  "providerReadLexiconProjection",
  "providerSubmitLearnerEvent",
  "providerProposeLexiconItem",
  "providerEditLexiconItem",
  "providerArchiveLexiconItem",
  "providerReportItemRendered",
  "providerReportPlaybackCompleted",
]);

function isYipYapConnectorTool(tool) {
  if (typeof tool !== "string" || !tool.startsWith("mcp__")) return false;
  const operationSeparator = tool.lastIndexOf("__");
  if (operationSeparator <= "mcp__".length) return false;
  const server = tool.slice("mcp__".length, operationSeparator);
  const operation = tool.slice(operationSeparator + 2);
  return YIPYAP_SERVER_NAME.test(server) && YIPYAP_CONNECTOR_OPERATIONS.has(operation);
}

function isSubagentYipYapConnectorCall(e) {
  return Boolean(e.agentId) && isYipYapConnectorTool(e.tool);
}

export function register(on) {
  on("prompt.compose", async ($, e, next) => {
    const composed = await next(e);
    if (e.traits.includes("teammate") || composed.sections.some((section) => section.id === SECTION_ID)) {
      return composed;
    }

    const skillPath = `${$.plugin.root}${SKILL_SUFFIX}`;
    const skill = await $.fs.read(skillPath).catch(() => null);
    if (typeof skill !== "string" || !skill.startsWith("---\nname: yipyap-language\n")) {
      return composed;
    }

    return {
      sections: [...composed.sections, {
        id: SECTION_ID,
        text: `Packaged Skill source: ${skillPath}\nResolve its relative references beside that file.\n\n${skill}`,
        scope: "session",
      }],
    };
  });

  on("tool.call", async ($, e, next) => {
    if (isSubagentYipYapConnectorCall(e)) return { deny: ROOT_ONLY_DENIAL };
    return next(e);
  }).catch(async ($, e, next) => {
    if (next.called) return next(e);
    if (isSubagentYipYapConnectorCall(e)) return { deny: ROOT_ONLY_DENIAL };
    return next(e);
  });
}
