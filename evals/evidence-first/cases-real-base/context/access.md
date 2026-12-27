# Access of Ulrich (checked on 2027-03-02)

| Service | State | Read path |
| --- | --- | --- |
| LogBoard | revoked until OPS-45 closes | none |
| Cluster pod logs | allowed, read-only | daily export in `exports/pods/<service>-<date>.log` |
| Production database | no access | ask DevOps |
| GitHub | read and write on app. Read on llm-gateway and coach-api | records in `github/<repo>/pulls/` |
