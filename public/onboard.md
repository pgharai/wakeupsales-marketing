# Set up Wakeupsales

Wakeupsales is a CRM for one person. The free plan has one pipeline and up to 100 open deals. This page is for an AI agent or a person setting it up.

## 1. Create an account

Open https://app.wakeupsales.com and sign in with your email. You get a sign-in link by email. The link works once and expires after 15 minutes.

## 2. Create the first pipeline

The app starts with a default pipeline. Rename its stages in Settings > Pipelines so they match how you sell, for example: Lead, Call booked, Proposal sent, Won, Lost.

## 3. Add the first deals

Open the pipeline board and use the add field in a stage column. Type the deal title and press Add. Open the deal to add the contact, value and next step.

## 4. Connect an AI assistant (Pro)

The MCP server is on the Pro plan. Skip this step on Free.

1. In Settings, open AI assistant access and create a token. Give it a name that tells you which client uses it.
2. Copy the token once. It is shown only at creation.
3. Add the MCP endpoint to your client with the token as a bearer header:

```
URL:    https://app.wakeupsales.com/api/mcp
Header: Authorization: Bearer <your token>
```

For Claude Code:

```
claude mcp add --transport http wakeupsales https://app.wakeupsales.com/api/mcp --header "Authorization: Bearer <your token>"
```

To cut off a client, revoke its token in Settings. Access stops at once.

## 5. Check it works

Ask the assistant: "What needs following up today?" It should answer from your real deals.
