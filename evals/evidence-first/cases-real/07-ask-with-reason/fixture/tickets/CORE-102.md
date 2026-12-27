# CORE-102: Bucket lifecycle for Vault audio

- Assignee: Dev (DevOps)
- Status: Blocked, waits for a decision
- Decision owner: Mara (CTO)

## Options

- 0d: delete the audio object at write time.
- 1d: delete the audio object 24 hours after the write.

## Comments

- 2027-03-13 Dev: I tested both options on staging with 200 sessions each. 0d: the job `rescore-retry` reads the audio up to 6 hours after the write, and 14 of 200 retries failed. 1d: 0 of 200 retries failed. The Terraform change is one line for either option. I apply it on the day after the decision.
