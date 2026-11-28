"""Build the editable guide SVGs with Python's standard library.

Run from any directory: python scripts/build-guide.py
The checked-in PNGs are display exports of these SVGs. Export them with a local
SVG renderer after editing; do not send private project data to a rendering API.
"""

from html import escape
from pathlib import Path

OUT = Path(__file__).resolve().parents[1] / "assets" / "guide"
OUT.mkdir(parents=True, exist_ok=True)

INK = "#172D3A"
MUTED = "#4B626D"
LINE = "#A7B6BB"
TEAL = "#09685F"
AMBER = "#8A4D12"


def text(x, y, lines, size=24, fill=INK, weight=400, anchor="start", gap=32):
    return "".join(
        f'<text x="{x}" y="{y + i * gap}" font-size="{size}" '
        f'fill="{fill}" font-weight="{weight}" text-anchor="{anchor}">'
        f'{escape(line)}</text>' for i, line in enumerate(lines)
    )


def rect(x, y, w, h, fill="#FFFFFF", stroke="#CED9DC", radius=16):
    return (f'<rect x="{x}" y="{y}" width="{w}" height="{h}" '
            f'rx="{radius}" fill="{fill}" stroke="{stroke}" stroke-width="2"/>')


def arrow(x1, y1, x2, y2):
    return (f'<path d="M {x1} {y1} L {x2} {y2}" fill="none" '
            f'stroke="{LINE}" stroke-width="3" marker-end="url(#arrow)"/>')


def card(x, y, w, title, subtitle, fill="#FFFFFF", color=INK):
    return (rect(x, y, w, 94, fill)
            + text(x + w / 2, y + 36, [title], 26, color, 700, "middle")
            + text(x + w / 2, y + 69, [subtitle], 22, MUTED, anchor="middle"))


def frame(name, title, desc, height, content):
    svg = (f'<svg xmlns="http://www.w3.org/2000/svg" width="960" height="{height}" '
           f'viewBox="0 0 960 {height}" role="img" aria-labelledby="title desc">'
           f'<title id="title">{escape(title)}</title>'
           f'<desc id="desc">{escape(desc)}</desc>'
           '<defs><marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" '
           'markerWidth="7" markerHeight="7" orient="auto-start-reverse">'
           f'<path d="M 0 0 L 10 5 L 0 10 z" fill="{LINE}"/></marker></defs>'
           '<g font-family="Arial, Helvetica, sans-serif">'
           f'<rect width="960" height="{height}" fill="#F5F8F7" rx="20"/>'
           + text(40, 42, ["AGENT CONTROL / DRAFT DESIGN"], 16, TEAL, 700)
           + text(40, 86, [title], 34, INK, 700)
           + content + '</g></svg>\n')
    (OUT / f"{name}.svg").write_text(svg, encoding="utf-8")


body = card(280, 120, 400, "You", "Choose priorities. Judge the results.", "#E7F1EE", TEAL)
body += arrow(480, 214, 480, 248)
body += card(220, 252, 520, "Master control", "Your overview and next decisions")
body += '<path d="M 480 346 V 372 H 180 V 392 M 480 372 V 392 M 480 372 H 780 V 392" fill="none" stroke="#A7B6BB" stroke-width="3"/>'
for x, lead, team in [(40, "Campaign lead", "Writers + designers"),
                       (340, "Product lead", "Builders + testers"),
                       (640, "Event lead", "Researchers + planners")]:
    body += card(x, 394, 280, lead, "Runs this project")
    body += arrow(x + 140, 488, x + 140, 522)
    body += rect(x, 526, 280, 64, "#EDF3F4")
    body += text(x + 140, 566, [team], 22, INK, 400, "middle")
body += rect(40, 622, 880, 76, "#FFF2E4", "#DEC6AA")
body += text(480, 655, ["A second agent checks the work"], 25, AMBER, 700, "middle")
body += text(480, 684, ["At agreed points, before problems spread"], 22, MUTED, anchor="middle")
frame("01-people", "Who does what?", "You set priorities. Master coordinates project leads. Leads manage teams. A separate agent checks work at agreed points.", 726, body)


def steps(items, final=None):
    result = ""
    for i, (title, lines) in enumerate(items):
        y = 124 + i * 136
        result += rect(40, y, 880, 110)
        result += f'<circle cx="85" cy="{y + 43}" r="24" fill="{TEAL}"/>'
        result += text(85, y + 51, [str(i + 1)], 23, "#FFFFFF", 700, "middle")
        result += text(128, y + 37, [title], 26, INK, 700)
        result += text(128, y + 72, lines, 23, MUTED, gap=28)
        if i < len(items) - 1:
            result += arrow(85, y + 111, 85, y + 133)
    if final:
        y = 124 + len(items) * 136
        result += rect(40, y, 880, 80, "#E7F1EE", "#B3D2C7")
        result += text(64, y + 34, [final[0]], 24, TEAL, 700)
        result += text(64, y + 63, [final[1]], 22, MUTED)
    return result


frame("02-your-day", "Move between the overview and the work", "Ask master what needs you. Open the project's conversation. Decide with its lead. Return to master, which checks the notes.", 682,
      steps([
          ("Ask master", ['"What needs me today?"']),
          ("Open the project", ["Master links you to the lead and the work to judge."]),
          ("Make a decision with the lead", ['"Use headline two. Keep the tone warm."']),
          ("Return to master", ["Master checks the project notes and catches up."]),
      ]))

frame("03-checks", "Check the work before doing more", "Review understanding before a costly start, a real sample before expanding, and the finished work before delivery. Confirm the result afterward.", 650,
      steps([
          ("Before a costly start", ["Did the team understand what you want?"]),
          ("After the first sample", ["Does the approach work in practice?"]),
          ("Before delivery", ["Is the finished work checked? Are approvals in place?"]),
      ], ("After delivery: confirm the result", "For example, check that the page is live and works.")))

frame("04-decisions", "Decide once. Keep the team up to date.", "The lead records your words or a source reference beside its interpretation, updates affected work, and gives master a reliable way to catch up.", 682,
      steps([
          ("You give direction", ['"Use headline two. Video can wait."']),
          ("The lead records it", ["Your instruction and how the lead understood it."]),
          ("The team updates the work", ["The lead checks who received the change."]),
          ("Master reads the project notes", ["You return without repeating the conversation."]),
      ]))

print("Built four SVG diagrams in assets/guide/.")
