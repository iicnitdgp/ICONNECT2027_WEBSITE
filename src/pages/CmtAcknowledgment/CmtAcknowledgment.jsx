import PageBanner from "../../components/PageBanner/PageBanner";
import "../Proceedings/Proceedings.css";

export default function CmtAcknowledgment() {
  return (
    <>
      <PageBanner title="CMT Acknowledgment" subtitle="Peer-review management through Microsoft CMT." />
      <section className="section">
        <div className="container procd">
          <article>
            <p>
              The Microsoft CMT service was used for managing the peer-reviewing
              process for this conference. This service was provided for free by
              Microsoft and they bore all expenses, including costs for Azure
              cloud services as well as for software development and support.
            </p>
          </article>
        </div>
      </section>
    </>
  );
}