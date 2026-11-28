"""Build the owner-facing target architecture with no remote renderer."""
from html import escape
from pathlib import Path

OUT = Path(__file__).resolve().parents[1] / 'assets' / 'guide'
OUT.mkdir(parents=True, exist_ok=True)
INK, MUTED, TEAL, LINE = '#172D3A', '#4B626D', '#09685F', '#8CA5AA'
parts = []


def text(x, y, lines, size=22, fill=INK, weight=400, anchor='start', gap=30):
    for i, line in enumerate(lines):
        parts.append(f'<text x="{x}" y="{y+i*gap}" font-size="{size}" fill="{fill}" font-weight="{weight}" text-anchor="{anchor}">{escape(line)}</text>')


def box(x, y, w, h, fill='#FFFFFF', stroke='#CED9DC', dashed=False):
    dash = ' stroke-dasharray="8 6"' if dashed else ''
    parts.append(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="16" fill="{fill}" stroke="{stroke}" stroke-width="2"{dash}/>')


def arrow(path, dashed=False):
    dash = ' stroke-dasharray="7 6"' if dashed else ''
    parts.append(f'<path d="{path}" fill="none" stroke="{LINE}" stroke-width="3" marker-end="url(#arrow)"{dash}/>')


text(40, 40, ['AGENT CONTROL / TARGET EXPERIENCE'], 16, TEAL, 700)
text(40, 87, ['You direct. The system keeps the thread.'], 34, INK, 700)
box(230, 122, 500, 94, '#E7F1EE', '#B3D2C7')
text(480, 158, ['You'], 28, TEAL, 700, 'middle')
text(480, 191, ['Set direction · inspect the plan · judge results'], 22, MUTED, anchor='middle')
arrow('M 355 216 V 237 H 252 V 256')
arrow('M 605 216 V 237 H 708 V 256')

box(40, 260, 424, 139)
text(64, 296, ['Briefing + master conversation'], 25, INK, 700)
text(64, 330, ['What needs me? What changed?', 'Priorities · decisions · exceptions'], 22, MUTED, gap=29)
text(64, 383, ['Portfolio is one click away'], 18, TEAL, 700)
box(496, 260, 424, 139)
text(520, 296, ['Project session + its lead'], 25, INK, 700)
text(520, 330, ['Speak directly about this project.', 'Inspect the plan; change a task.'], 22, MUTED, gap=29)
text(520, 383, ['Task bubble editing is proposed'], 18, '#8A4D12', 700)
arrow('M 252 399 V 428')
arrow('M 708 399 V 428')
box(80, 432, 800, 113, '#EDF3F4')
text(480, 468, ["The project's durable record"], 28, INK, 700, 'middle')
text(480, 501, ['Direction · task plan · dependencies · evidence · status'], 23, MUTED, anchor='middle')
text(480, 529, ['Lead acknowledges changes here; master catches up from the record.'], 19, TEAL, anchor='middle')
arrow('M 480 545 V 576')

box(40, 580, 880, 269, '#FFFFFF', '#93BDAF')
text(64, 612, ['BOUNDED EXECUTION'], 16, TEAL, 700)
box(64, 629, 832, 77, '#E7F1EE', '#B3D2C7')
text(480, 659, ['Run gate: approved scope, host and remaining allowance'], 23, TEAL, 700, 'middle')
text(480, 687, ['Every model start passes this gate, including review and automatic recovery.'], 19, MUTED, anchor='middle')
for x, title, lines in [
    (64, 'Claude does the task', ['Uses current direction', 'Returns actual work']),
    (350, 'Codex checks the work', ['At agreed checkpoints', 'Uses source + result']),
    (636, 'Record the outcome', ['Reviewable, blocked,', 'or verified complete']),
]:
    box(x, 727, 260, 99)
    text(x+130, 757, [title], 21, INK, 700, 'middle')
    text(x+130, 785, lines, 19, MUTED, anchor='middle', gap=26)
arrow('M 326 776 H 347')
arrow('M 612 776 H 633')
text(80, 874, ['Mac and Windows are execution locations.', 'Provider roles can swap.'], 18, MUTED, gap=24)
arrow('M 766 849 V 904 H 650 V 921')
box(80, 925, 800, 93, '#E7F1EE', '#B3D2C7')
text(480, 960, ['Back in your Briefing'], 27, TEAL, 700, 'middle')
text(480, 993, ['Checked results and exceptions reach you without a retelling.'], 22, MUTED, anchor='middle')
arrow('M 80 970 H 20 V 329 H 37')
box(80, 1040, 800, 66, '#F5F8F7', '#A7B6BB', dashed=True)
text(480, 1068, ['Later: AgentPulse observes health and missed runs'], 21, MUTED, 700, 'middle')
text(480, 1094, ['Health signals feed Briefing; execution stays behind the run gate.'], 18, MUTED, anchor='middle')
text(40, 1143, ['Today: fictional Mac execution loop + read-only Briefing. Windows and task editing are pending.'], 18, MUTED)
text(40, 1172, ['Paperclip holds the local trial tasks. The Git decision pilot is still a separate record.'], 18, MUTED)

svg = '<svg xmlns="http://www.w3.org/2000/svg" width="960" height="1200" viewBox="0 0 960 1200" role="img" aria-labelledby="title desc">'
svg += '<title id="title">Agent Control from the owner’s perspective</title><desc id="desc">Target design: the owner uses Briefing and direct project conversations. Leads record direction and evidence in durable records. A run gate covers execution, independent review and recovery. Results return to Briefing. The local Mac trial implements only the bounded fictional execution loop and readback.</desc>'
svg += f'<defs><marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="{LINE}"/></marker></defs>'
svg += '<rect width="960" height="1200" rx="20" fill="#F5F8F7"/><g font-family="Arial, Helvetica, sans-serif">' + ''.join(parts) + '</g></svg>\n'
(OUT / '05-control-center.svg').write_text(svg, encoding='utf-8')
