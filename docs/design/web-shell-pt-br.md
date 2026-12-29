# Brazilian Portuguese for Web Shell

[English](web-shell-pt-br.md) | [简体中文](web-shell-pt-br.zh-CN.md)

## Status

Implementation and automated verification are complete. Manual browser inspection remains pending.

## Problem and current state

Web Shell currently falls back to English for Brazilian Portuguese. Its messages include a main catalog and imported message objects, including functions that format runtime values. The locale selection and catalog loading path support English, Simplified Chinese, Traditional Chinese, Russian, and Arabic.

## Goals

- Add a complete Brazilian Portuguese catalog for Web Shell.
- Map Portuguese language settings to `pt-BR` and preserve the existing language persistence behavior.
- Keep dynamic values, technical commands, identifiers, URLs, and file paths intact.
- Keep the interface left-to-right.

## Scope

Add a `pt-BR` Web Shell catalog and language selection, including visible labels that need wiring into the existing message catalogs. Terminal UI catalogs, model output, and other applications remain outside this change.

## Proposed design

Keep message keys and runtime expressions unchanged. Store the full translation in a lazy-loaded `PT_BR` catalog for the interactive Web Shell. Normalize `pt`, `pt-*`, `pt_BR`, and Portuguese language names to `pt-BR`. Keep the existing English fallback for missing keys. Standalone transcript exports use a separate 731-key `PT_BR_TRANSCRIPT` catalog matching the existing transcript-specific Arabic catalog, which keeps the export renderer within its size budget.

Generate candidate translations locally in batches with placeholder validation. Review technical commands, plurals, dynamic messages, and short labels in their key context before publishing the catalog.

## Constraints

- The `PT_BR` catalog must have the same keys as `EN`.
- Preserve message interpolation variables and runtime expressions, including their values and semantics.
- Preserve product names, command names and flags, URLs, configuration keys, and file paths.
- Do not change behavior for existing locales.

## Risks

Machine translations can misinterpret ambiguous labels, short batches can still return a translation under the wrong key, and Portuguese wording can change layout through text expansion. Plural and gender agreement needs review for dynamic counts. The standalone transcript uses only the transcript-specific catalog; other keys fall back to English. Its 731 translated entries add about 41 kB to the export renderer and require a measured budget update. Hardcoded text outside the catalog requires separate inspection.

## Validation

Check catalog key parity and formatting with representative variables and counts. Test language normalization, persistence, English fallback, transcript key coverage, and dynamic values. Run focused unit tests, typecheck, and builds for the Web Shell and export renderer. Manually inspect Git, scheduled task, skill, goal, and daemon messages in the running Web Shell, including a narrow viewport; this browser review is pending.

## Version updates

The maintained source is the tracked `PT_BR` catalog, transcript catalog, locale registration, and the translated message modules. Do not preserve the translation only in a generated bundle or installed package. The exact source port used for the installed 0.32.0 build is `patches/localization/qwen-code-v0.32.0-ptbr.patch.gz`; its base is upstream `desktop-v0.32.0`, commit `7d4842bec52fc7aa13987cc30280516aeef780b4`. Apply it only to that clean base. For later upstream versions, create a branch from the new tag and port the previous translation commit or patch onto it. Resolve source conflicts while keeping the locale registration and translated modules. The catalog parity test must pass after every port; it intentionally fails when upstream adds English catalog keys that have not been translated. Review new standalone message maps, then run the focused localization tests, Web Shell typecheck and build, export renderer build, and the full package build before making a release package. Commit each completed port on its new version branch so the next upgrade has a source commit to carry forward.

## Acceptance criteria

- `pt`, `pt-BR`, and `pt_BR` load the Brazilian Portuguese catalog.
- The language picker shows `Português (Brasil) [pt-BR]` and the interface remains left-to-right.
- The interactive catalog has complete key parity with `EN`; the transcript catalog covers the existing 731 transcript keys, and representative dynamic messages preserve all runtime values.
- Existing locale tests, focused pt-BR tests, typecheck, and all builds pass; the document export renderer remains within its updated size budget.
- Each upstream version port is committed from source and passes the catalog parity test before packaging.
- No known placeholder, command, URL, or source-key alignment errors remain in the reviewed catalog.

## Open questions

The Web Shell may contain visible text outside the message catalogs. A separate inventory is needed before claiming full application-wide Brazilian Portuguese coverage.
