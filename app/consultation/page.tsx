import { ConsultationForm } from "@/components/consultation-form";
export const metadata = {
  title: "Wellness Consultations",
  alternates: { canonical: "/consultation" },
};
export default function Page() {
  return (
    <section className="section">
      <div className="page-intro">
        <h1>Wellness consultations</h1>
        <p>
          Ask about your routine, botanical interests or product choices. Choose
          a preferred time and our team will contact you to confirm.
        </p>
      </div>
      <div className="consult-layout">
        <aside>
          <h2>How it works</h2>
          <p>1. Tell us how to reach you.</p>
          <p>2. Choose your preferred format and time.</p>
          <p>3. Review the email that opens and click Send.</p>
          <p className="fine">
            Our team will reply to confirm. Appointment preferences use
            Africa/Lagos time. Fees, location and meeting details will be
            confirmed directly.
          </p>
        </aside>
        <ConsultationForm />
      </div>
    </section>
  );
}
