# The Veedu: four n8n workflows

Sample workflows from part 3 of The Veedu case study, a pre-launch homestay network in Kochi. n8n moves the information, Claude reads and writes, and a person decides before anything reaches a family.

**These are samples, not a live system.** All names, phone numbers, replies and figures in them are made up. They ran in n8n 2.50.24 with that sample data. Claude, Telegram, Google and the database were not connected.

| Workflow | What it does | Who decides |
| --- | --- | --- |
| [Reply helper](1-reply-helper.json) | Alerts the host to a new enquiry with a draft reply, and reminds them after 45 minutes | Host |
| [Local helper](2-local-helper.json) | Finds a taxi, pharmacy or shop from a checked list, then the map | Host |
| [After-stay helper](3-after-stay-helper.json) | Drafts a thank-you, or tells the founder something went wrong | Host or founder |
| [Monday reporter](4-monday-reporter.json) | Writes one page on the week and saves the founder's decision | Founder |

## Try one

1. Open a workflow file above and download it.
2. In n8n, create a workflow, open the menu at the top right and choose **Import from file**.
3. Press **Execute** at the bottom. Sample data is pinned to the steps, so it runs without any accounts. Red warnings on some steps only mean that no account is connected yet.

## Before real use

- Connect your own accounts, and choose a Claude model in the Claude step.
- Replace `HOST_CHAT_ID`, `FOUNDER_CHAT_ID`, `YOUR_SHEET_ID`, `YOUR-N8N`, `YOUR-SITE` and the sample IDs.
- Unpin the sample data, or the workflow will keep using sample data.
- Give n8n a database login that can only read what it needs and change an enquiry's status.
- Test it on made-up enquiries first.

The local helper looks for common emergency words and answers "call 112". It will not catch every emergency, so hosts should call 112 first and never wait for it.

## Screens

The coloured line is the path the sample run took.

### 1. Reply helper
![Reply helper workflow](screens/1-reply-helper.png)

### 2. Local helper
![Local helper workflow](screens/2-local-helper.png)

### 3. After-stay helper
![After-stay helper workflow](screens/3-after-stay-helper.png)

### 4. Monday reporter
![Monday reporter workflow](screens/4-monday-reporter.png)
