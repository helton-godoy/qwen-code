# Brazilian Portuguese for Web Shell

[English](web-shell-pt-br.md) | [简体中文](web-shell-pt-br.zh-CN.md)

## Status

Implementation and automated verification are complete. Manual browser inspection remains pending.

## Problem and current state

Web Shell previously fell back to English for Brazilian Portuguese. Its messages include a main catalog and imported message objects, including functions that format runtime values. The locale selection and catalog loading path now supports English, Simplified Chinese, Traditional Chinese, Russian, Arabic, Japanese, and Brazilian Portuguese.

## Goals

- Add a complete Brazilian Portuguese catalog for Web Shell.
- Map Portuguese language settings to `pt-BR` and preserve the existing language persistence behavior.
- Keep dynamic values, technical commands, identifiers, URLs, and file paths intact.
- Keep the interface left-to-right.

## Scope

Add a `pt-BR` Web Shell catalog and language selection, including visible labels that need wiring into the existing message catalogs. Terminal UI catalogs, model output, and other applications remain outside this change.

## Proposed design

Keep message keys and runtime expressions unchanged. Store the full translation in a lazy-loaded `PT_BR` catalog for the interactive Web Shell. Normalize `pt`, `pt-*`, `pt_BR`, and Portuguese language names to `pt-BR`. Keep the existing English fallback for missing keys. Standalone transcript exports use a separate 759-key `PT_BR_TRANSCRIPT` catalog matching the current transcript-specific Arabic catalog, which keeps the export renderer within its size budget.

Generate candidate translations in batches with placeholder validation using `maritaca-s5-nano` served locally by RustingStrata. Review technical commands, plurals, dynamic messages, and short labels in their key context before publishing the catalog. The 0.34.0 port includes 9,783 main catalog keys and 55 translated auxiliary maps across 51 source files; the review also added 363 dynamic Event Inbox messages and seven template fragments that the first extraction pass missed.

## Constraints

- The `PT_BR` catalog must have the same keys as `EN`.
- Preserve message interpolation variables and runtime expressions, including their values and semantics.
- Preserve product names, command names and flags, URLs, configuration keys, and file paths.
- Do not change behavior for existing locales.

## Risks

Machine translations can misinterpret ambiguous labels, short batches can still return a translation under the wrong key, and Portuguese wording can change layout through text expansion. Plural and gender agreement needs review for dynamic counts. The standalone transcript uses only the transcript-specific catalog; other keys fall back to English. Its 759 translated entries contribute to a measured document runtime of 2,238,040 bytes in Node 24.23.0; the export renderer budget was updated from that measurement. Hardcoded text outside the catalog requires separate inspection.

## Validation

Check catalog key parity and formatting with representative variables and counts. Test language normalization, persistence, English fallback, transcript key coverage, and dynamic values. For the 0.34.0 port, the catalog parity test passes at 9,783 keys, the transcript catalog has 759 keys, 228 focused Web Shell tests and nine PR conflict prompt tests pass, and the full monorepo build and global typecheck pass. Manually inspect Git, scheduled task, skill, goal, and daemon messages in the running Web Shell, including a narrow viewport; this browser review is pending.

## Version updates

The maintained source is the tracked `PT_BR` catalog, transcript catalog, locale registration, and the translated message modules. Do not preserve the translation only in a generated bundle or installed package. The 0.32.0 port is archived in `patches/localization/qwen-code-v0.32.0-ptbr.patch.gz`, based on `desktop-v0.32.0` at `7d4842bec52fc7aa13987cc30280516aeef780b4`. The current 0.34.0 port is based on upstream commit `b7e4cd3749e4ef48b71b279b337850f512fabf3b` and is archived in `patches/localization/qwen-code-v0.34.0-ptbr.patch.gz`. Apply each patch only to its stated clean base. For later upstream versions, create a branch from the new tag and port the previous translation commit or patch onto it. Resolve source conflicts while keeping locale registration and translated modules. The catalog parity test must pass after every port; it intentionally fails when upstream adds English catalog keys that have not been translated. Review new standalone message maps, then run focused localization tests, Web Shell typecheck and build, export renderer build, full monorepo build, and global typecheck before packaging. Commit each completed port on its new version branch so the next upgrade has a source commit to carry forward.

## Acceptance criteria

- `pt`, `pt-BR`, and `pt_BR` load the Brazilian Portuguese catalog.
- The language picker shows `Português (Brasil) [pt-BR]` and the interface remains left-to-right.
- The interactive catalog has complete key parity with `EN` at 9,783 keys; the transcript catalog covers the current 759 transcript keys, and representative dynamic messages preserve all runtime values.
- Existing locale tests, focused pt-BR tests, typecheck, and all builds pass; the document export renderer remains within its updated size budget.
- Each upstream version port is committed from source and passes the catalog parity test before packaging.
- No known placeholder, command, URL, or source-key alignment errors remain in the reviewed catalog.

## Open questions

The Web Shell may contain visible text outside the message catalogs. A separate inventory is needed before claiming full application-wide Brazilian Portuguese coverage.
