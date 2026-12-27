# Privacy

This policy covers the dryclean plugin. Last updated: 2026-12-27.

**The author of dryclean collects no data.** The plugin contains only Markdown instructions. It has no server, no analytics, no hooks and no programs, and it sends nothing to the author.

**What Claude reads.** When you use dryclean, Claude reads the code in the folder you point it at and runs that project's own checks on your machine. If your code or test data contains personal data, Claude may see it. dryclean does not look for personal data. It tells Claude never to print secrets or open environment files whole. To make sure checks cannot reach a live database or service, Claude may read a few connection settings from them, such as the host and database name, through a filter that leaves out passwords.

**What is stored.** Changes and commits stay in your local repository. Temporary files for checks stay on your machine. dryclean never pushes or merges.

**Other services.** Claude itself is provided by Anthropic, or by the agent you use, under their own privacy terms. If you agree to install a missing tool or dependency, it is downloaded from that tool's usual source.

**Questions.** Open an issue at https://github.com/Pacific-Feng/dryclean/issues. Issues are public, so leave out private code and data.
