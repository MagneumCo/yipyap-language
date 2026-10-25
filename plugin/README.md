# YipYap (Language)

When enabled on supported Claude Code and Codex hosts, this plugin loads in
root tasks. While your YipYap account has Learning Mode on and a level above
0, it can mix target-language words into ordinary replies. It contacts the
YipYap service before each teaching-eligible final reply to check current
account settings and limited vocabulary context, and may save up to two
proposed new words per reply to your personal My Lexicon. It stops automatic
service calls after a verified level 0 or unavailable teaching context; a chat
`pause`, `YipYap off`, or clear request to stop mixing ends all YipYap calls
for the rest of that root task. These chat controls do not change account-held
Learning Mode.

YipYap is one provider-neutral language-learning Skill for Claude
and ChatGPT/Codex. The AI is the conversational teacher: it prefers bounded
vocabulary supplied by YipYap and may generate useful new target-language
items within the verified level dose and introduction cap. The YipYap app and
service remain authoritative for account access, Learning Mode, durable
settings, the master My Lexicon, cross-provider combination and deduplication,
privacy, sync, review, and learner records.

The hosted YipYap connector is the primary product surface: claude.ai, the
Claude mobile app, and ChatGPT connect to `https://api.magneum.co` directly,
and the service carries the same teaching procedure as instructions and a
prompt. This plugin is the developer-host add-on for Claude Code and Codex,
where a packaged Skill and lifecycle hook can run locally. Claude Code
2.1.290 or later also loads a small mod that places the packaged Skill text in
the root system prompt. On tool calls, the mod checks the tool name and agent
ID and denies YipYap Connector operations from subagents and teammates. Root
tool calls pass through. The mod reads only the packaged Skill file; it does
not inspect tool arguments, call the connector, inspect account state, or
store conversation content. Both surfaces share one teaching meaning.

A new or disconnected installation is safe by default: it operates at
effective level L0 and introduces no YipYap teaching items.

Send exact `YipYap help` to see the static command menu, including app-only
controls and unavailable features. Help works without an account connection
and makes no account or update calls. Teaching footers include the quiet
`help: YipYap help` hint only in packages that support this command.

The v0.3 package selects the exact `future-production` API-origin profile at
`https://api.magneum.co`. Its connector uses a provider- and profile-bound
local credential file and does not inherit the legacy environment token or
legacy credential path. Existing v0.2 installations are never silently
repointed. One explicit, consequence-aware promotion authorization may both
make `future-production` the default and cover every non-deleted production
installation; it does not require a second approval merely because an
installation already exists.

The app and service, not this plugin or updater, own that cohort migration.
They must preserve continuity of the exact account, installation, provider,
exact granted scopes, lifecycle state, and customer/learning data while issuing
a separately bound future-production credential for each still-authorized
connection. Revoked or disconnected installations keep that state and receive
no replacement credential; their next connection path moves to future
production. Legacy bearer bytes remain unchanged and are never copied,
retagged, or inherited. Missing and legacy bindings migrate, an exact future
binding counts as an idempotent no-op, and malformed or contradictory rows
block instead of disappearing from accounting. Isolated development is never
part of the production sweep. Preparation and commit are transactional,
idempotent, and resumable: an abort before commit leaves the legacy binding
untouched, while a completed target-profile commit is forward-only and must be
repaired or rolled forward. It never redirects, falls back, mirrors, or dual
writes to the legacy origin.
The app-owned production origin is live and has passed a content-free
four-surface synthetic read-only window; that service result is not proof that
this v0.3 package is signed, installed, activated, directory-listed, or
customer-promoted.

## What installation does

Installation makes the shared Skill and connector available. It does not:

- connect a YipYap account;
- enable Learning Mode;
- prove that a lifecycle hook ran;
- prove that current teaching context is available; or
- authorize the model to grade, promote, or save learner activity.

The connector reads fresh, bounded account projections when the current host
and account are ready. Teaching-eligible reply shaping starts with connection
status, teaching settings, and teaching context reads. After a valid draft, the Skill
may best-effort sync a maximum-12, exact-tuple-deduplicated ephemeral set of
generated vocabulary through `item_proposed`; sync never gates teaching.

The shared language boundary is multilingual: target and instruction pairs use
the packet's bounded BCP 47 tag grammar plus an explicit matching script. There
is no Spanish- or English-only allowlist. The six tracks in the pinned lexical
normalization vectors are conformance coverage, not the product boundary. A
host that cannot reliably render the selected contract-valid pair fails that
reply closed instead of inferring from locale or substituting a language.

The provider event tools (the local `providerSubmitLearnerEvent`, and one tool
per kind on the hosted account connector) admit only
`item_proposed`, `item_edited`, `item_archived`, `item_rendered`, and
`playback_completed`. Review-only `response_submitted` and `answer_revealed`
are structurally unavailable to provider hosts; no adapter requests
`events.response`. Automatic teaching uses only `item_proposed` for vocabulary
membership/provenance; the other admitted kinds still require a separately
reviewed explicit learner action.

## Behavior by surface

Lifecycle hooks are not universal across provider products. The plugin makes
only these bounded claims:

| Surface | Startup behavior |
| --- | --- |
| Claude Code 2.1.290 or later | When mods are enabled, the packaged mod supplies the shared Skill text to the root prompt. The separate trusted `SessionStart` carrier identifies a fresh task or continuation. Neither delivery is evidence of account connection or teaching readiness. |
| Claude Chat | Ordinary Claude Chat does not run the packaged lifecycle hook. Use the hosted YipYap connector there; if this plugin is also present, invoke YipYap explicitly. |
| Codex | A Codex host that supports and runs the packaged lifecycle carrier may bootstrap or restore the shared Skill. Verify the current host before claiming automatic startup. |
| ChatGPT | ChatGPT does not run Codex lifecycle hooks. Invoke YipYap explicitly; the connected public-directory experience also depends on the app-owned remote MCP service. |

When a carrier is disabled, untrusted, skipped, unsupported, or fails, the
Skill remains explicitly invocable. The plugin must not claim automatic
startup merely because it is installed, enabled, or selected by the host.

## Three local-host use cases

1. **Check setup truth.** Ask, “Use YipYap to show my current setup
   status.” The reply separates installation, startup, connection, stored
   level, and effective level instead of inferring one from another.
2. **Understand the learning model.** Ask, “Use YipYap to explain
   how its levels work.” The Skill can explain the published teaching rules
   without claiming access to private account state.
3. **Use bounded immersion during ordinary work.** Ask, “Use YipYap
   while helping me plan my day.” Mixed language appears only when fresh
   connection, settings, private Learning Mode, and teaching-context gates all
   pass. The AI follows the verified active language and script, prefers
   supplied vocabulary, may generate within the cap, and adds a compact
   current-reply level/new/review footer. Otherwise the complete reply remains
   at effective L0.

These examples work through explicit invocation even on a host that does not
execute plugin hooks.

## Explicit fallback

If automatic startup is unavailable, say:

> Use YipYap for this reply. Check the current connection before
> using any teaching context, and use effective L0 if it cannot be verified.

On hosts that expose Skill names directly, `$yipyap-language` is the equivalent
explicit selection. Explicit invocation does not turn Learning Mode on and
does not permit cached teaching context.

## Pairing and privacy boundary

Account pairing is app-led. Provide only the short, one-time pairing code
created by the YipYap app through the host's supported plugin invocation
path. Never paste a YipYap session token into a conversation, command,
configuration prompt, log, issue, or support message. The connector redeems
the one-time code, stores the resulting credential locally, and never returns
that credential to the model.

The Skill contract forbids sending conversation text, prompts, transcripts,
hidden instructions, files, repository context, embeddings, provider task or
session identifiers, email addresses, or identity-provider credentials to
YipYap. The teaching-context request carries no reply text or zone flags, and raw account/installation
identities are stripped from model output. The closed proposal schema admits
only target, meaning, and track, but code cannot prove semantically that a model
did not copy those strings from conversation; compliance therefore also relies
on the Skill instruction and service-side validation/abuse controls.

The model cannot infer learner truth from conversation. Displaying, repeating,
correcting, or syncing text does not prove exposure, recall, correctness,
mastery, or known status. A generated `item_proposed` sync records only
vocabulary membership and provider provenance. Its reply-local tuple contains
only the verified target track, target item, and instruction-language
meaning—never conversation text, identifiers, scores, evidence, or unrelated
context. The full set is discarded after that reply's bounded attempt.

To prevent account-switch races, the local connector holds two bounded,
process-memory-only coherence guards between calls: one for the ordered
status/settings/context cycle and one for at most two proposal attempts after
context. They contain credential digests and raw binding facts that never reach
the model, plus settings/track/count as needed; they contain no conversation or
pending vocabulary text, persist nowhere, and clear on a new status cycle,
pairing, completion, or failure. It separately remembers only the digest of a
credential rejected by the service, so that credential is not sent again; a
newly paired credential may proceed.

The [YipYap privacy notice](https://yipyap.magneum.co/privacy.html) explains
the account data and retention periods. Personal words and settings remain for
your account until removed through supported controls or account deletion;
archiving a word keeps its membership and history. Provider proposals and
rendering events become eligible for removal after 180 days. In the YipYap
iPhone app, view words in My Lexicon and use Settings to export your data,
manage connections and Learning Mode, or start account deletion in Your
account data. The standard export excludes authentication secrets and some
internal service records; the privacy notice describes those exclusions and
the protected recovery copies. Review events become eligible for removal after
730 days. Account deletion normally completes within 30 days, while protected
database backups can remain for up to seven days afterward. For help, use the app's verified support case
and contact [support@magneum.co](mailto:support@magneum.co).

See [SETUP.md](SETUP.md) for runtime, pairing, reconnect, and troubleshooting
details.

Magneum Industries LLC licenses this proprietary client package under the
[YipYap Client License, version 1.0](LICENSE.md). Both provider manifests use
`LicenseRef-YipYap-Client-License-1.0`. Ordinary installation, personal and
paid-work use, and distribution through approved directories are permitted as
specified there. [NOTICE.md](NOTICE.md) identifies the covered package and
points to the complete offline license.
