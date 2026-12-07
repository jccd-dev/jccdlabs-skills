# Commands the user runs

When the user must run something, such as on a server or in a dashboard, give commands that work when pasted:

- Real values, not placeholders like `<app-container>`. For an unknown value, give the command that finds it first.
- Which user runs it and whether it needs `sudo`, matching the host's permissions.
- The expected output, and what to do if it differs.
- One step at a time when a step depends on earlier output.
