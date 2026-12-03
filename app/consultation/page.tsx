import { ConsultationForm } from "@/components/consultation-form";
export const metadata = {
  title: "Request a consultation",
  alternates: { canonical: "/consultation" },
};
export default function Page() {
  return (
    <section className="section">
      <div className="page-intro">
        <span className="eyebrow">A CONVERSATION ABOUT YOU</span>
        <h1>
          A little guidance.
          <br />A more personal kind of care.
        </h1>
        <p>
          Request a virtual or in-person consultation. Choose a preferred time
          and the pharmacist will follow up to confirm the arrangements.
        </p>
      </div>
      <div className="consult-layout">
        <aside>
          <h2>Space for your questions.</h2>
          <p>1. Tell us how to reach you.</p>
          <p>2. Choose your preferred format and time.</p>
          <p>3. Wait for the pharmacist to confirm.</p>
          <p className="fine">
            Appointment preferences use Africa/Lagos time. Fees, location and
            meeting details will be confirmed directly.
          </p>
        </aside>
        <ConsultationForm />
      </div>
    </section>
  );
}
