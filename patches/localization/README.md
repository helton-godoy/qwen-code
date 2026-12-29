# Brazilian Portuguese release ports

`qwen-code-v0.32.0-ptbr.patch.gz` is the complete Web Shell pt-BR source port used for the installed Qwen Code 0.32.0 build. It was generated against the clean upstream `desktop-v0.32.0` tag at commit `7d4842bec52fc7aa13987cc30280516aeef780b4`; do not apply it to another base. The gzip wrapper preserves the patch's source whitespace exactly.

## Apply the 0.32.0 port

From a clone of this repository, add and fetch the upstream Qwen Code repository once:

```bash
git remote add upstream https://github.com/QwenLM/qwen-code.git
git fetch upstream --tags
git switch -c localization/pt-br-v0.32.0 desktop-v0.32.0
gzip -dc patches/localization/qwen-code-v0.32.0-ptbr.patch.gz | git apply --check
gzip -dc patches/localization/qwen-code-v0.32.0-ptbr.patch.gz | git apply
```

Then run the checks listed in `docs/design/web-shell-pt-br.md`, review the diff, and commit the port on this release branch.

## Apply the 0.34.0 port

The current port is based on upstream commit `b7e4cd3749e4ef48b71b279b337850f512fabf3b`. Create a clean branch at that commit before applying it:

```bash
git fetch origin
git switch -c localization/pt-br-v0.34.0 b7e4cd3749e4ef48b71b279b337850f512fabf3b
gzip -dc patches/localization/qwen-code-v0.34.0-ptbr.patch.gz | git apply --check
gzip -dc patches/localization/qwen-code-v0.34.0-ptbr.patch.gz | git apply
```

Then run the checks listed in `docs/design/web-shell-pt-br.md`, review the diff, and commit the port on this release branch.

## Port to a later upstream release

Start a new branch from the new upstream tag. Cherry-pick the previous release's committed pt-BR port, resolve conflicts in locale registration and translated message modules, and translate any new keys. Keep the `PT_BR`/`EN` parity test passing. Run the focused pt-BR tests, Web Shell typecheck and build, export renderer build, and repository build before packaging. Commit the new port so it becomes the source commit for the next upgrade.
