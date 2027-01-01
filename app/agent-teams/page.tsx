import ServicePage from "@/components/ServicePage";
import AgentTeamsContent from "@/components/AgentTeamsContent";
import CtaSection from "@/components/CtaSection";
import { serviceMetadata } from "@/lib/serviceMetadata";
export const metadata = serviceMetadata(
  "AI Agent Teams: Starter and Scale | Automation Warrior",
  "Five or ten AI agents, each with one job, set up for you and supported by our team. Starter Team $397/4 weeks, Scale Team $797/4 weeks.",
  "/agent-teams",
);
const faqs = [
  {
    q: "Which AI models do you use?",
    a: "We work with different model providers and agree the model selection with you based on the workflow, cost and data-handling needs. Free and open models are available. Starter Team uses cloud/free models only. Scale Team includes private/local-model setup for compatible workflows; hardware and hosting are included. Integrations and provider terms still matter.",
  },
  {
    q: "Is my data used to train AI models?",
    a: "We do not use your business data to train our own AI models. That statement does not guarantee how every third-party provider handles data. Your chosen providers’ terms and account settings govern their processing, including training and retention. We agree the data flows and settings with you before setup.",
  },
  {
    q: "How long does setup take?",
    a: "It depends on the roles, tools and access involved. We discuss the scope and expected timeline on your strategy call, then confirm the setup plan before work begins.",
  },
  {
    q: "What is the minimum term, and how do I cancel?",
    a: "Both teams have a minimum term of three 28-day billing periods. After the minimum term, you may cancel by email with 28 days’ written notice (one billing period). Cancellation takes effect 28 days after we receive your notice. If you cancel, we do not refund the setup fee or the unused portion of a 28-day billing period unless applicable law or your agreement requires a refund. This does not limit your rights if we fail to provide the agreed services. The one-time setup fee is additional to the recurring service fee and equals one billing period of your tier: $397 for Starter Team or $797 for Scale Team. Billing: At signing you pay the one-time setup fee plus your first 4 weeks of service, in advance. After that, service is billed in advance every 4 weeks (28 days). Applicable taxes are extra.",
  },
  {
    q: "Who pays for the AI models?",
    a: "You pay your own model providers directly through your own accounts, separately from our service and setup fees. Usage may be priced in tokens or under the provider’s other billing terms. Free and open models are available. On the Scale Team, hardware and hosting are included in the service fee.",
  },
  {
    q: "What is the difference between the two teams?",
    a: "Starter Team has 5 agents and uses cloud/free models only. Scale Team has 10 agents and adds a monthly strategy session and private/local-model deployment: AI running on hardware we set up for you, with local-model setup included. Hardware and hosting are included in the service fee. We confirm the deployment scope and responsibilities before setup.",
  },
];
export default function Page() {
  return (
    <ServicePage
      name="AI Agent Teams"
      path="/agent-teams"
      hero={{
        eyebrow: "AI Agent Teams",
        title: "AI Agent Teams for Your Business",
        paragraph:
          "A team of AI agents, each with one job, working inside your tools and supported by our team. Choose a Starter Team of 5 agents at $397 every 4 weeks or a Scale Team of 10 agents at $797 every 4 weeks. We set up the agreed workflows, train your people, and provide ongoing support.",
        trustItems: [],
        secondaryHref: "",
      }}
      sections={[]}
      faqs={faqs}
      faqHeading="Common questions"
      cta={
        <CtaSection
          title="Ready to build your team?"
          text="Start with a free conversation about the work you want off your plate, and we will help you choose the right team."
        />
      }
    >
      <AgentTeamsContent />
    </ServicePage>
  );
}
