import React, { useState, Fragment, useEffect, Suspense } from "react";
import styled, { createGlobalStyle } from "styled-components";
import { Helmet } from "react-helmet";
import Header from "../components/header/Header";
import Slider from "../components/slider/Slider";
import heroSliderData from "../assets/fake-data/data-slider-3"; // swap to Vietnam/teaching images if you have them
import ImageBar from "../components/ImageBar";
import Packages from "../components/Packages"; // ideally rename to Programs later, but not required
import TestimonialCarousel from "../components/TestimonialCarousel";
import Footer from "../components/footer/Footer";
import emailjs from "emailjs-com";
import { Accordion } from "react-bootstrap-accordion";

// ✨ Global luxury typography
const GlobalStyle = createGlobalStyle`
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@500;700&family=Poppins:wght@300;400;500&display=swap');

  body {
    font-family: 'Poppins', sans-serif;
    color: #2a2a2a;
    line-height: 1.8;
  }

  h1, h2, h3 {
    font-family: 'Playfair Display', serif;
    color: #111;
  }
`;

// ✨ Styled sections
const Section = styled.section`
  padding: 80px 0;
`;

const Title = styled.h2`
  font-size: 34px;
  font-weight: 700;
  text-align: center;
  margin-bottom: 20px;
  color: #111;
`;

const Subtitle = styled.p`
  text-align: center;
  max-width: 760px;
  margin: 0 auto 30px auto;
  font-size: 17px;
  color: #555;
`;

const BulletList = styled.ul`
  list-style: none;
  padding: 0;
  max-width: 760px;
  margin: 0 auto 40px auto;
  text-align: left;

  li {
    position: relative;
    padding-left: 25px;
    margin-bottom: 12px;
    font-size: 17px;
    color: #333;

    &::before {
      content: "•";
      position: absolute;
      left: 0;
      color: #d4af37;
      font-size: 20px;
    }
  }
`;

const Home03 = () => {
  const [formData, setFormData] = useState({
    name: "",
    message: "",
    serviceType: "Vietnam Teaching + Visa Support Enquiry",
    email: "",
  });

  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formError, setFormError] = useState("");
  const [loading, setLoading] = useState(false);

  // Calendly integration
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://assets.calendly.com/assets/external/widget.js";
    script.async = true;
    document.body.appendChild(script);
    return () => document.body.removeChild(script);
  }, []);

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(formData.email)) {
      setFormError("Please enter a valid email address.");
      return;
    }

    setFormError("");
    setLoading(true);

    emailjs
      .send("service_ptqtluk", "template_uyicl9l", formData, "apNJP_9sXnff2q82W")
      .then(() => setFormSubmitted(true))
      .catch((error) => console.log("Email error:", error))
      .finally(() => setLoading(false));
  };

  const faqData = [
    {
      key: "0",
      title: "How much can I earn teaching English in Vietnam?",
      text:
        "Many South Africans earn around R50,000–R70,000+ per month depending on experience, hours, location, and the school. We’ll match you with roles that fit your goals and help you understand the full pay structure before you sign anything.",
    },
    {
      key: "1",
      title: "Do I need a degree or teaching experience?",
      text:
        "Not always. Requirements depend on the school and visa pathway. Some roles prefer a degree, while others accept strong English ability plus a TEFL certificate. We’ll guide you on the best route based on your profile.",
    },
    {
      key: "2",
      title: "Do you handle the work visa and immigration process?",
      text:
        "Yes — we assist with the step-by-step immigration process (documents, school paperwork, and the correct visa/work permit guidance). You’ll know exactly what you need, when you need it, and how to get it done correctly.",
    },
    {
      key: "3",
      title: "How long does the process take?",
      text:
        "Timelines vary depending on documents and school start dates. During your consultation we’ll map out a clear timeline and checklist so you can plan your move confidently.",
    },
    {
      key: "4",
      title: "Where will I live and will you help with accommodation?",
      text:
        "We can advise on safe, popular expat areas and help you plan your first month (where to stay, how to set up SIM/banking, and what to expect in your city). Many teachers start with short-term accommodation and then choose a longer lease once settled.",
    },
  ];

  return (
    <div className="home-3">
      <GlobalStyle />
      <Helmet>
        <title>Teach English in Vietnam | South Africans Earn R60k+ Monthly + Visa Support</title>
        <meta
          name="description"
          content="South Africans wanted: teach English in Vietnam and earn around R60,000+ per month. We help with job placement, TEFL guidance, visa & immigration support, and relocation planning."
        />
        <meta
          property="og:title"
          content="Teach English in Vietnam | South Africans Earn R60k+ Monthly"
        />
        <meta
          property="og:description"
          content="Get placed with reputable schools in Vietnam. Visa & immigration guidance included, plus relocation support so you can move with confidence."
        />
        <meta
          property="og:image"
          content="https://www.yourdomain.com/your-cover-image.jpg"
        />
        <meta property="og:url" content="https://www.yourdomain.com" />
        <meta name="twitter:card" content="summary_large_image" />
      </Helmet>

      <Header />
      <Slider data={heroSliderData} />
      <ImageBar />

      {/* 🇻🇳 Intro Section */}
      <Section>
        <Title>Teach English in Vietnam & Earn Around R60,000+ Per Month</Title>
        <Subtitle>
          We help South Africans get placed in reputable English teaching roles in Vietnam — with support
          for TEFL, immigration paperwork, and relocation planning. No confusion. No guesswork. Just a clear
          step-by-step path to working legally and earning well.
        </Subtitle>

        <BulletList>
          <li>Job placement support with reputable schools</li>
          <li>Guidance on TEFL certification (fast + affordable options)</li>
          <li>Visa & immigration process assistance (documents + steps)</li>
          <li>Relocation support: safe areas, cost of living, settling in</li>
        </BulletList>

        <Suspense fallback={<div>Loading testimonials...</div>}>
          <TestimonialCarousel />
        </Suspense>

        <Packages />
      </Section>

      {/* 📨 Contact Form */}
      <div className="tf-section tf-item-details">
        <div className="container">
          <div className="row">
            <div className="col-md-12">
              <div className="content-center">
                <div className="sc-item-details">
                  {formSubmitted ? (
                    <div className="thank-you-message" style={{ textAlign: "left" }}>
                      <h2
                        style={{
                          fontFamily: "Playfair Display, serif",
                          color: "#111",
                        }}
                      >
                        You’re In!
                      </h2>
                      <p style={{ fontSize: "16px", color: "#444" }}>
                        We’ve received your enquiry. Our team will contact you shortly with the next steps
                        for teaching in Vietnam (and what you’ll need for the visa/immigration process).
                      </p>
                    </div>
                  ) : (
                    <Fragment>
                      {!loading && (
                        <>
                          <h1
                            className="tf-title-heading ct style-2 fs-30 mg-bt-10"
                            style={{
                              textAlign: "left",
                              fontFamily: "Playfair Display, serif",
                              color: "#111",
                            }}
                          >
                            Start Your Vietnam Teaching Application
                          </h1>
                          <p
                            style={{
                              textAlign: "left",
                              fontSize: "16px",
                              color: "#555",
                              marginBottom: "30px",
                              maxWidth: "760px",
                            }}
                          >
                            Tell us a bit about you — your experience, whether you have a degree/TEFL,
                            and when you’d like to move. We’ll reply with a clear plan and the best
                            options for your profile.
                          </p>
                        </>
                      )}

                      <div className="form-inner" style={{ textAlign: "left" }}>
                        <form
                          id="contactform"
                          noValidate="novalidate"
                          onSubmit={handleSubmit}
                        >
                          <div className="row">
                            {!loading && (
                              <>
                                <div className="col-md-6">
                                  <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    placeholder="Your Full Name"
                                    onChange={handleChange}
                                  />
                                </div>
                                <div className="col-md-6">
                                  <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    placeholder="Your Email Address"
                                    onChange={handleChange}
                                  />
                                  {formError && (
                                    <p style={{ color: "red", fontSize: "14px" }}>
                                      {formError}
                                    </p>
                                  )}
                                </div>

                                <div className="col-md-12">
                                  <textarea
                                    name="message"
                                    value={formData.message}
                                    placeholder="Example: I’m 28 from Johannesburg. I have (a degree / no degree). I can get a TEFL. I want to move in 2–3 months. Please advise on jobs, expected income, and the visa steps."
                                    onChange={handleChange}
                                    style={{ minHeight: "150px" }}
                                  ></textarea>
                                </div>

                                <div className="col-md-12" style={{ textAlign: "left" }}>
                                  <button
                                    type="submit"
                                    className="sc-button loadmore style fl-button pri-3"
                                    style={{ marginTop: "15px" }}
                                  >
                                    <span>Send My Application</span>
                                  </button>
                                </div>
                              </>
                            )}

                            {loading && (
                              <div className="col-md-12" style={{ textAlign: "left" }}>
                                <p style={{ fontSize: "16px", color: "#555" }}>
                                  Sending your details...
                                </p>
                              </div>
                            )}
                          </div>
                        </form>
                      </div>
                    </Fragment>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ❓ FAQ Section */}
      <Section>
        <Title>Frequently Asked Questions</Title>
        <div className="container">
          <div className="flat-accordion2">
            {faqData.map((item, index) => (
              <Accordion key={index} title={item.title}>
                <p>{item.text}</p>
              </Accordion>
            ))}
          </div>
        </div>
      </Section>

      <Footer />
    </div>
  );
};

export default Home03;