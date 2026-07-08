# STEPS-WITH-CLAUDE.md
Steps I did with Claude in order to build the project

Initial plan:
1. Let Claude read the task details in README.md
2. Come up with a plan on how to have a local development environment that can run Shopify, and worst case create an actual Shopify dev store (Need to figure out how to do development in this case)
3. If the option is a local environment development, ensure it's runnable via Docker
4. Come up with a plan on how to accomplish the task given my limited knowledge with Shopify
5. Create a Claude.md to ensure the project's context is always clear even in new sessions
6. Have Claude generate a DEVELOPMENT-PLAN.md file, this will be a checklist and a reference for me and Claude while building the project. Make sure this DEVELOPMENT-PLAN.md is always up to date and add change logs. This will help with less token consumption.
7. Add the steps on how to run the project to README.md

How it went:
1. Let Claude read the task details in README.md
2. Shopify is proprietary so we can't run it on Docker locally, the approach agreed with Claude will be to create a Shopify Partner Account and free development store, then Shopify CLI which then we can do edits on theme files locally and render it against the cloud dev store.
3. Created Claude.MD and DEVELOPMENT-PLAN.md for my reference and for Claude