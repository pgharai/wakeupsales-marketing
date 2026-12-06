import type { Metadata } from "next";
import { AssistantMock, FeaturePage } from "@/components/feature-page";
import { pageAlternates } from "@/lib/seo";

export const metadata: Metadata = {
  ...pageAlternates("/features/ai-assistant/"),
  title: "AI assistant access",
  description: "On Pro, an MCP server lets your AI assistant read your pipeline, move deals, and log work, with a token you can revoke at any time.",
};

export default function AssistantPage() {
  return (
    <FeaturePage
      eyebrow="AI assistant (Pro)"
      title="An assistant that can read and update your pipeline"
      intro="Connect any MCP client to your pipeline. Ask what needs following up, or tell it what to change, and it works on your real deals."
      visual={<AssistantMock />}
      ctaLabel="Start with Pro"
      closing={{
        title: "Put the assistant on your pipeline",
        body: "The MCP server and AI next-step suggestions are on Pro. Start there when you want an assistant working from your deals.",
      }}
      chipsTitle="Tools the MCP server exposes"
      chips={[
        "pipeline_summary",
        "next_steps_today",
        "list_deals",
        "get_deal",
        "create_deal",
        "move_deal_stage",
        "set_deal_status",
        "add_activity",
        "add_task",
        "complete_task",
        "search_contacts",
        "add_meeting",
        "list_proposals",
        "create_proposal",
      ]}
      blocks={[
        {
          title: "Ask about your pipeline",
          body: "See what needs a reply today, which deals are stuck, and where the value sits.",
        },
        {
          title: "Change deals by chat",
          body: "Create a deal, move it to another stage, or set it as won or lost.",
        },
        {
          title: "Log the work",
          body: "Add an activity or a task, complete one, record a meeting, or draft a proposal on a deal.",
        },
      ]}
      steps={[
        { title: "Create a token", body: "In Settings, create an MCP token. Give it a name so you know which client uses it." },
        { title: "Connect your client", body: "Add the MCP endpoint to any client that supports it, and paste in the token." },
        { title: "Ask or instruct", body: "Ask what needs following up, or tell it what to change. Revoke the token to cut off access at once." },
      ]}
      plan="The MCP server is on Pro. Revoke a token in Settings at any time, and that client loses access straight away."
    />
  );
}
