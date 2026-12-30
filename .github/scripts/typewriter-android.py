#!/usr/bin/env python3
"""Helpers for typewriter-android.yml.

release-step NAME  runs one step of release.yml's build-android job, so this
                   fork follows upstream's Android changes without a copy.
rename             gives the generated project its own app ID and name.
"""
import argparse
import json
import re
import subprocess
import sys
from pathlib import Path

APP_NAME = "OpenDraft Typewriter"
ID_SUFFIX = ".typewriter"
APP = Path("src-tauri/gen/android/app")


def release_step(name):
    import yaml

    workflow = yaml.safe_load(Path(".github/workflows/release.yml").read_text(encoding="utf-8"))
    for step in workflow["jobs"]["build-android"]["steps"]:
        if step.get("name") == name:
            script = step["run"]
            if "${{" in script:
                sys.exit(f"::error::release.yml step '{name}' now needs GitHub values; update the Typewriter build.")
            subprocess.run(["bash", "-e", "-c", script], check=True)
            return
    sys.exit(f"::error::release.yml no longer has a build-android step called '{name}'.")


def patch(path, pattern, replacement):
    text = path.read_text(encoding="utf-8")
    text, count = re.subn(pattern, replacement, text)
    if not count:
        sys.exit(f"::error::Could not find {pattern!r} in {path}")
    path.write_text(text, encoding="utf-8")


def rename(version_code):
    # Only the install ID changes. The Kotlin package and namespace stay.
    patch(APP / "build.gradle.kts", r'(\n(\s*)applicationId = "[^"]+")', rf'\1\n\2applicationIdSuffix = "{ID_SUFFIX}"')
    strings = APP / "src/main/res/values/strings.xml"
    for key in ("app_name", "main_activity_title"):
        patch(strings, rf'(<string name="{key}">)[^<]*(</string>)', rf"\g<1>{APP_NAME}\g<2>")

    # Each build needs a higher version number than the last one installed.
    conf_path = Path("src-tauri/tauri.conf.json")
    conf = json.loads(conf_path.read_text(encoding="utf-8"))
    conf["build"]["beforeBuildCommand"] = ""
    conf["build"]["beforeDevCommand"] = ""
    conf["bundle"].pop("externalBin", None)
    conf["bundle"].setdefault("android", {})["versionCode"] = version_code
    conf_path.write_text(json.dumps(conf, indent=2), encoding="utf-8")


def main():
    parser = argparse.ArgumentParser()
    commands = parser.add_subparsers(dest="command", required=True)
    commands.add_parser("release-step").add_argument("name")
    commands.add_parser("rename").add_argument("--version-code", type=int, required=True)
    args = parser.parse_args()
    if args.command == "release-step":
        release_step(args.name)
    else:
        rename(args.version_code)


if __name__ == "__main__":
    main()
