const DELIVERS = [
  "AI voice agents that call, screen, schedule and follow up with candidates",
  "Screening, scheduling and follow-up conversations with transcripts for recruiter review",
  "AI Voice Recruiter for candidate screening and qualification",
  "Interview scheduling, reminders and joining confirmation calls",
  "Onboarding and employee check-in conversations with human handoff",
  "Collaborative hiring workflows for recruiters and hiring managers",
  "Integrations that keep call outcomes available beside existing hiring tools",
  "Analytics, pipeline tracking, and hiring performance insights",
];

const WHO_USES = [
  "Staffing & Recruitment Agencies",
  "Executive Search Firms",
  "RPO Companies",
  "Startups and Scale-ups",
  "Enterprise Talent Acquisition Teams",
  "Global Capability Centers (GCCs)",
  "High-Volume Hiring Organizations",
];

export function AboutPageContent() {
  return (
    <div className="landing-legal-body mt-8">
      <p>
        Huntlo builds AI voice agents that call, screen, schedule and follow up with candidates and
        employees, so recruiters stay in charge. After seeing firsthand how broken manual recruiting
        processes were, we built Huntlo to give every hiring organization AI voice agents that handle
        repetitive conversations, with recruiters making the decisions.
      </p>
      <p>
        Huntlo AI voice agents call candidates in Hindi, English and regional languages, capture
        transcripts, and hand structured outcomes to recruiters. Teams can screen applicants,
        schedule interviews, confirm joining details and follow up with employees, while recruiters
        review the conversation record and approve every consequential hiring decision.
      </p>

      <section className="landing-legal-section">
        <h2>Why We Built Huntlo</h2>
        <p>
          Recruiting teams were spending too much time on repeated phone screens, missed follow-ups
          and scheduling back-and-forth. Point-solution tools solved one step but left conversation
          records scattered. We built Huntlo so voice agents can run those repetitive hiring
          conversations, while recruiters stay responsible for relationships and hiring decisions.
        </p>
      </section>

      <section className="landing-legal-section">
        <h2>What Huntlo Delivers</h2>
        <ul>
          {DELIVERS.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section className="landing-legal-section">
        <h2>Who Uses Huntlo</h2>
        <ul>
          {WHO_USES.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section className="landing-legal-section">
        <h2>Company details</h2>
        <p>
          Huntlo is built by the EarlyJobs team. The legal entity is Victa EarlyJobs Technologies
          Private Limited. The registered office is 53, HustleHub, 5th Cross, 4th Block,
          Koramangala, Bengaluru, Karnataka 560034, India.
        </p>
        <p>
          Founding team:{" "}
          <a
            href="https://www.linkedin.com/in/mesauravkumar"
            target="_blank"
            rel="noopener noreferrer"
          >
            Saurav Kumar
          </a>
          ,{" "}
          <a
            href="https://www.linkedin.com/in/raviprakashkumar"
            target="_blank"
            rel="noopener noreferrer"
          >
            Ravi Prakash Kumar
          </a>{" "}
          and{" "}
          <a
            href="https://www.linkedin.com/in/thesurbhirani"
            target="_blank"
            rel="noopener noreferrer"
          >
            Surbhi Rani
          </a>
          .
        </p>
      </section>

      <section className="landing-legal-section">
        <h2>Our Mission</h2>
        <p>
          To help organizations hire with clearer conversation records, reduce repetitive recruiting
          work, and keep recruiters in charge of every hiring decision.
        </p>
        <p>
          Huntlo is building voice AI infrastructure for hiring and HR, where screening, scheduling
          and follow-up calls happen with transcripts, while humans focus on hiring the right talent.
        </p>
      </section>
    </div>
  );
}
