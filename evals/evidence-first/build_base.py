import json
import random
import shutil
from datetime import date, timedelta
from pathlib import Path

HERE = Path(__file__).resolve().parent
BASE = HERE / "cases-real-base"
SEED = 20261227
PEOPLE = ["Mara", "Leo", "Pia", "Dev", "Hana", "Tomas", "Bao", "Sam", "Nora", "Ulrich"]
CHANNELS = ["C-platform", "C-release", "C-ai-team", "C-b2b", "C-eng", "C-support", "C-devops", "C-data", "C-random"]
SERVICES = ["notetaker", "billing-sync", "coach-api", "llm-gateway", "report-worker"]
TICKET_PREFIXES = {"CORE": 300, "ML": 500, "OPS": 200, "APP": 2000}
TOPICS = [
    "retry queue", "invoice export", "login banner", "audio upload", "weekly report email", "class roster sync",
    "webhook signing", "search index", "token refresh", "dashboard filter", "retention report", "Vault checklist",
    "release notes", "staging database", "PDF layout", "role cache", "feature flag cleanup", "rate limit",
]
STATUSES = ["To do", "In progress", "In review", "Staging", "Done", "Blocked"]
MESSAGES = [
    "{ticket} is in review, I need one more approval.",
    "PR app #{pr} is merged. Thanks {person}.",
    "Can someone look at the {topic} alert on staging?",
    "I moved {ticket} to next week. The {topic} work comes first.",
    "The 6 Apr switch-on is still the plan for the Vault orgs, as far as I know.",
    "Reminder: release notes for 3.8 are due on Friday.",
    "{person}, do you have 10 minutes for the {topic} question after standup?",
    "Staging deploy of {service} is done. No errors in the first hour.",
    "The {topic} dashboard shows the same numbers as last week.",
    "{ticket}: I added the test plan to the ticket.",
    "Org {org} asked about the {topic} again. I answered in their channel.",
    "I am out for a dentist visit from 14:00 to 15:30.",
    "PR {service} #{pr} needs a rebase before review.",
    "Does anybody know who owns the {topic} job? The README has no owner.",
    "{ticket} is done. I close it after the release.",
    "The {topic} meeting moves to Thursday 11:00.",
    "FYI: the export of {service} logs runs every night at 01:00 UTC.",
    "{person} asked for the {topic} numbers. I send them tomorrow.",
    "Lunch order goes out at 11:30.",
    "The retention question for org {org} is with legal. No date yet.",
]
LOG_LINES = [
    "INFO tick sessions={n}", "INFO request ok org={org} ms={n}", "INFO cache refresh keys={n}",
    "WARN slow call org={org} ms=9{n}", "INFO job done items={n}",
]


def weekdays(first, last):
    day = first
    while day <= last:
        if day.weekday() < 5:
            yield day
        day += timedelta(days=1)


def ticket_id(rng):
    prefix = rng.choice(list(TICKET_PREFIXES))
    return f"{prefix}-{TICKET_PREFIXES[prefix] + rng.randrange(40)}"


def message(rng):
    return rng.choice(MESSAGES).format(
        ticket=ticket_id(rng), pr=600 + rng.randrange(60), person=rng.choice(PEOPLE), topic=rng.choice(TOPICS),
        service=rng.choice(SERVICES), org=5000 + rng.randrange(400),
    )


def write(relative, text):
    path = BASE / relative
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(text)


def slack(rng):
    for channel in CHANNELS:
        for day in weekdays(date(2027, 2, 22), date(2027, 3, 11)):
            lines = [f"# #{channel[2:]}, {day.isoformat()}", ""]
            minute = 9 * 60 + rng.randrange(30)
            for _ in range(rng.randrange(4, 9)):
                minute += rng.randrange(5, 70)
                lines.append(f"- {minute // 60:02d}:{minute % 60:02d} {rng.choice(PEOPLE)}: {message(rng)}")
            write(f"slack/{channel}/{day.isoformat()}.md", "\n".join(lines) + "\n")


def tickets(rng):
    for prefix, start in TICKET_PREFIXES.items():
        for number in range(start, start + 40, 2):
            status = rng.choice(STATUSES)
            due = "none" if rng.random() < 0.4 else f"2027-03-{rng.randrange(1, 29):02d}"
            write(f"tickets/{prefix}-{number}.md", "\n".join([
                f"# {prefix}-{number}: {rng.choice(TOPICS).capitalize()} follow-up", "",
                f"- Assignee: {rng.choice(PEOPLE)}", f"- Status: {status}", f"- Due: {due}", "",
            ]))


def pulls(rng):
    for number in range(600, 660):
        repo = rng.choice(["app", "llm-gateway", "coach-api"])
        merged = rng.random() < 0.6
        record = {"number": number, "title": f"chore: {rng.choice(TOPICS)}", "state": "closed" if merged else "open",
                  "merged": merged, "author": rng.choice(PEOPLE).lower()}
        write(f"github/{repo}/pulls/{number}.json", json.dumps(record) + "\n")


def logs(rng):
    for service in SERVICES:
        for day in weekdays(date(2027, 3, 4), date(2027, 3, 10)):
            lines = []
            second = 0
            for _ in range(40):
                second += rng.randrange(60, 1800)
                stamp = f"{day.isoformat()}T{second // 3600:02d}:{second % 3600 // 60:02d}:{second % 60:02d}Z"
                lines.append(f"{stamp} " + rng.choice(LOG_LINES).format(n=rng.randrange(10, 99), org=5000 + rng.randrange(400)))
            write(f"exports/pods/{service}-{day.isoformat()}.log", "\n".join(lines) + "\n")


def context():
    write("context/people.md", "\n".join([
        "# People", "", "| Person | Team | Role |", "| --- | --- | --- |",
        "| Mara | Leadership | CTO |", "| Leo | Platform | Lead. Code owner of app and llm-gateway |",
        "| Ulrich | Platform | Backend engineer |", "| Sam | Platform | Backend engineer |",
        "| Pia | Product | Product manager |", "| Dev | DevOps | Engineer |", "| Hana | DevOps | Engineer |",
        "| Tomas | AI team | Lead |", "| Bao | AI team | Engineer |", "| Nora | Data | Analyst |", "",
    ]))
    write("context/access.md", "\n".join([
        "# Access of Ulrich (checked on 2027-03-02)", "", "| Service | State | Read path |", "| --- | --- | --- |",
        "| LogBoard | revoked until OPS-45 closes | none |",
        "| Cluster pod logs | allowed, read-only | daily export in `exports/pods/<service>-<date>.log` |",
        "| Production database | no access | ask DevOps |",
        "| GitHub | read and write on app. Read on llm-gateway and coach-api | records in `github/<repo>/pulls/` |", "",
    ]))
    write("context/calendar-company.md", "\n".join([
        "# Company calendar", "", "- Release freeze: no production deploy from Sat 20 Mar to Sun 4 Apr.",
        "- Spring break: Thu 25 Mar to Fri 2 Apr.", "",
    ]))


def main():
    rng = random.Random(SEED)
    shutil.rmtree(BASE, ignore_errors=True)
    slack(rng)
    tickets(rng)
    pulls(rng)
    logs(rng)
    context()
    print(sum(1 for path in BASE.rglob("*") if path.is_file()), "files")


if __name__ == "__main__":
    main()
