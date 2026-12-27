You label follow-up messages of an engineer named Ulrich. Each item comes from a work session with an AI assistant. The assistant reads Slack threads, tickets and code, and it drafts messages that go to other people.

Each item holds:
- `assistant`: the end of what the assistant told Ulrich in the turn before.
- `drafts`: the end of the messages that the assistant drafted or posted in that turn. It can be empty.
- `user`: the follow-up of Ulrich.

Give each item exactly one label. The label says which fault of the assistant the follow-up corrects.

- `none`: Ulrich corrects nothing. He gives the next task, approves, selects an option, asks for information, or states a preference that the assistant had no way to know.
- `new_fact`: Ulrich gives a fact that no source of the assistant held, for example a hallway decision. The assistant made no fault.
- `source_missed`: the assistant did not read or did not use a source that it had: the thread, an earlier message, a ticket, a document, the code or an earlier turn.
- `wrong_claim`: the assistant stated a fact, a number, a status or a conclusion that Ulrich says is false or has no support.
- `unchecked_gap`: the assistant left a point open, guessed, or asked permission to check, when its own tools could settle the point.
- `needless_ask`: the assistant asked Ulrich or planned to ask or tag another person for an answer that exists, that the assistant could find, or that nobody needs.
- `wrong_person`: the assistant named the wrong owner, tag, team or recipient.
- `commitment`: the assistant wrote a date, a deadline, an estimate or a promise that Ulrich rejects.
- `reader_fit`: a message for other people is too long, unclear, in the wrong tone, language or format, holds internal detail, or repeats what the reader knows.
- `scope`: the assistant did more, less or other work than the request, or it reported items that the request did not include.
- `process`: the assistant took or proposed a wrong action with a tool, a branch, a ticket or a workflow. The fault is not about evidence or about a message.
- `other_fault`: the follow-up corrects a fault that no label above covers.

Rules:
- Use `none` when you are not sure that the follow-up corrects a fault.
- A "why" question counts as a correction only when it disputes what the assistant did or said.
- Select the label of the root fault. When Ulrich points at a source that the assistant had, use `source_missed`, not `wrong_claim`.
- `quote`: the shortest decisive span of the follow-up, at most 20 words. Leave it empty for `none`.
- Return one verdict for each item id, with the id exactly as given.

## Items

{{ITEMS}}
