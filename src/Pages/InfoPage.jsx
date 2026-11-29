import { useLocation } from "wouter";

// "About Us" page, linked from the footer.
// Edit the text below to change what the page says.

const ABOUT = {
  eyebrow: "ABOUT US",
  title: "About ITRAVEL",
  intro: "Travel. Discover. Begin again.",
  sections: [
    {
      heading: "What we do",
      body: [
        "ITRAVEL helps you find places to stay, flights, activities and tours, and keep all your travel plans in one place.",
        "When you search, we connect you with trusted travel partners where you can compare options and complete your booking.",
      ],
    },
    {
      heading: "Your travel journal",
      body: [
        "Create a free account to save trips and keep track of your travel plans.",
      ],
    },
  ],
};

function InfoPage() {
  const [, navigate] = useLocation();

  return (
    <section className="welcome-section account-page info-page">
      <p className="eyebrow">{ABOUT.eyebrow}</p>
      <h2>{ABOUT.title}</h2>
      <p>{ABOUT.intro}</p>

      <div className="info-content">
        {ABOUT.sections.map((section) => (
          <div className="info-section" key={section.heading}>
            <h3>{section.heading}</h3>
            {section.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        ))}
      </div>

      <button className="login-link" type="button" onClick={() => navigate("/")}>
        Back to Home
      </button>
    </section>
  );
}

export default InfoPage;
