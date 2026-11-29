"""Checks content.json: shape (SPEC section 2) and that every link is https, mailto or #.
Run before each commit:  python tools/check_content.py   (exit code 0 = ok)
Stdlib only."""
import json, re, sys
from pathlib import Path

URL_KEYS = {"href", "url", "linkedin", "github"}
OK_LINK = re.compile(r"^(https://\S+|mailto:\S+@\S+|#\S*)$")

# key -> expected type; a nested dict is a required sub-shape, [shape] is a list of that shape
STR, INT = str, (int, float)
SHAPE = {
    "meta": {"title": STR, "description": STR, "url": STR},
    "hero": {"name": STR, "roles": [STR], "avatar": STR, "statement": [STR], "now": STR, "where": [{"place": STR, "note": STR}]},
    "about": {"paragraphs": [STR]},
    "projects": [{
        "id": STR, "title": STR, "meta": STR, "summary": STR, "problem": STR, "built": [STR],
        "decisions": [{"title": STR, "body": STR}],
        "learned": STR, "next": [STR], "stack": [STR], "links": [{"label": STR, "href": STR}],
    }],
    "independent": [{"title": STR, "meta": STR, "summary": STR, "tags": [STR]}],
    "productLens": [{"skill": STR, "evidence": STR}],
    "skills": [{"group": STR, "items": [STR]}],
    "experience": [{"title": STR, "org": STR, "start": STR, "end": STR, "summary": STR, "tags": [STR], "points": [STR]}],
    "education": [{"degree": STR, "school": STR, "year": STR}],
    "goals": {"paragraphs": [STR]},
    "contact": {"email": STR, "linkedin": STR, "github": STR, "location": STR},
    "ui": {"sections": dict},
}


def shape(v, spec, path, errs):
    if isinstance(spec, dict):
        if not isinstance(v, dict):
            return errs.append(f"{path}: expected an object")
        for k, s in spec.items():
            if k not in v:
                errs.append(f"{path}.{k}: missing")
            else:
                shape(v[k], s, f"{path}.{k}", errs)
    elif isinstance(spec, list):
        if not isinstance(v, list):
            return errs.append(f"{path}: expected a list")
        for i, x in enumerate(v):
            shape(x, spec[0], f"{path}[{i}]", errs)
    elif spec is dict:
        if not isinstance(v, dict):
            errs.append(f"{path}: expected an object")
    elif isinstance(v, bool) or not isinstance(v, spec):
        errs.append(f"{path}: wrong type ({type(v).__name__})")


def links(v, path, errs):
    if isinstance(v, dict):
        for k, x in v.items():
            if k in URL_KEYS and isinstance(x, str) and x:
                if not OK_LINK.match(x):
                    errs.append(f"{path}.{k}: link must be https://, mailto: or # (got {x!r})")
            else:
                links(x, f"{path}.{k}", errs)
    elif isinstance(v, list):
        for i, x in enumerate(v):
            links(x, f"{path}[{i}]", errs)


def check(data):
    errs = []
    shape(data, SHAPE, "$", errs)
    links(data, "$", errs)
    email = data.get("contact", {}).get("email", "") if isinstance(data, dict) else ""
    if isinstance(email, str) and email and not re.match(r"^[^@\s]+@[^@\s]+\.[^@\s]+$", email):
        errs.append("$.contact.email: not an email address")
    avatar = data.get("hero", {}).get("avatar", "") if isinstance(data, dict) else ""
    if isinstance(avatar, str) and avatar and not (Path(__file__).resolve().parent.parent / avatar).is_file():
        errs.append(f"$.hero.avatar: file not found ({avatar})")
    return errs


def self_check():
    """A bad sample must fail, so the checker cannot silently pass everything."""
    bad = {"meta": {"title": "x", "description": "y", "url": "http://insecure.example"}, "hero": {}}
    errs = check(bad)
    assert errs and any("http://insecure" in e for e in errs) and any("hero.name" in e for e in errs), errs


if __name__ == "__main__":
    self_check()
    path = Path(__file__).resolve().parent.parent / "content.json"
    try:
        data = json.loads(path.read_text(encoding="utf-8"))
    except (OSError, ValueError) as e:
        sys.exit(f"FAIL: cannot read {path.name}: {e}")
    errs = check(data)
    if errs:
        print("FAIL")
        print("\n".join(" - " + e for e in errs))
        sys.exit(1)
    print("OK: content.json shape and links are valid (self-check passed)")
