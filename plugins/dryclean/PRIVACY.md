# Privacy

This policy covers the dryclean plugin. Last updated: 2026-12-29.

**The author of dryclean collects no data.** The plugin contains only Markdown instructions. It has no server, no analytics and no programs, and it sends nothing to the author.

**What Claude reads.** When you use dryclean, Claude reads the code in the folder you point it at and runs that project's own checks on your machine. If your code or test data contains personal data, Claude may see it. dryclean does not look for personal data. Before it runs a check, it tells Claude to look at what that check connects to, so that nothing live is changed. It tells Claude never to print secrets.

**What is stored.** Changes and commits stay in a local branch or a local copy of your project. Temporary files for checks stay on your machine and are removed at the end. dryclean never pushes or merges.

**Other services.** Claude itself is provided by Anthropic, or by the product you use, under their own privacy terms. If you agree to add a missing tool, it comes from that tool's usual source.

**Questions.** Open an issue at https://github.com/Pacific-Feng/dryclean/issues. Issues are public, so leave out private code and data.
