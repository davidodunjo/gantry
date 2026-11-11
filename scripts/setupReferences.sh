#!/usr/bin/env bash
# Sets up the reference projects the handover reads from, at the paths it names.
# Safe to rerun: each step skips work that is already done.
set -euo pipefail

codebaseDirectory="$HOME/Codebase"
shadcnSourceDirectory="$codebaseDirectory/ui"
untitledProjectDirectory="$codebaseDirectory/untitled-ui"
shadcnProjectDirectory="$codebaseDirectory/shadcn-app"
shadcnComponents=(code-block direction item marker toast)

mkdir -p "$codebaseDirectory"

if [ ! -d "$shadcnSourceDirectory/.git" ]; then
    git clone --depth 1 --filter=blob:none --sparse https://github.com/shadcn-ui/ui.git "$shadcnSourceDirectory"
fi
git -C "$shadcnSourceDirectory" sparse-checkout set apps/v4/registry/bases/base/ui apps/v4/registry/styles

if [ ! -f "$untitledProjectDirectory/package.json" ]; then
    (cd "$codebaseDirectory" && bunx untitledui@0.1.69 init untitled-ui --vite --yes)
fi

if [ ! -f "$shadcnProjectDirectory/components.json" ]; then
    (cd "$codebaseDirectory" && bunx shadcn@4.23.0 init --template vite --base base --preset base-nova --name shadcn-app --no-monorepo --yes)
fi
(cd "$shadcnProjectDirectory" && bunx shadcn@4.23.0 add "${shadcnComponents[@]}" --yes)

test -f "$shadcnSourceDirectory/apps/v4/registry/bases/base/ui/toast.tsx"
test -f "$untitledProjectDirectory/package.json"
for componentName in "${shadcnComponents[@]}"; do
    test -f "$shadcnProjectDirectory/src/components/ui/$componentName.tsx"
done
echo "References ready in $codebaseDirectory"
