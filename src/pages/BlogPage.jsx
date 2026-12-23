import { Link } from "react-router-dom";
import Header from "../layouts/Header";
import Footer from "../layouts/Footer";
import ImageWithFallback from "../components/ImageWithFallback";
import heroImage from "../assets/images/hero.png";
import aboutImage from "../assets/images/about3.png";
import shopImage from "../assets/images/shop1.png";
import bestsellerImage from "../assets/images/bestseller1.png";
import "./BlogPage.css";

const articles = [
  {
    image: aboutImage,
    category: "Style Guide",
    date: "2026-06-18",
    title: "Build a wardrobe that works for you",
    excerpt:
      "A thoughtful closet starts with pieces that feel like you and work together every day.",
    content:
      "Start with the clothes you reach for most, then look for the colors, shapes, and fabrics they have in common. A few versatile essentials make it easier to get dressed, while one or two distinctive pieces keep every outfit personal.",
  },
  {
    image: shopImage,
    category: "The Edit",
    date: "2026-06-10",
    title: "The small details that make an outfit",
    excerpt:
      "The right finishing touches can take a favorite look from everyday to unmistakably yours.",
    content:
      "Try changing just one detail: layer a light jacket, add a considered accessory, or choose a shoe that shifts the mood. Keeping the rest simple lets that choice stand out without making getting ready feel complicated.",
  },
  {
    image: bestsellerImage,
    category: "Behind the Brand",
    date: "2026-05-29",
    title: "A more considered way to shop",
    excerpt:
      "Choosing pieces with care helps you get more wear, more joy, and more possibilities from your closet.",
    content:
      "Before adding something new, imagine at least a few ways it could work with what you already own. When a piece fits your routine as well as your style, it becomes a reliable part of your wardrobe rather than a one-time look.",
  },
];

function BlogPage() {
  return (
    <>
      <Header />

      <main className="blog-page">
        <div className="blog-container blog-breadcrumb">
          <Link to="/">Home</Link>
          <span aria-hidden="true">›</span>
          <span aria-current="page">Blog</span>
        </div>

        <section className="blog-intro">
          <div className="blog-container">
            <p className="blog-eyebrow">THE BANDAGE JOURNAL</p>
            <h1>Ideas for your everyday</h1>
            <p className="blog-intro-copy">
              A little inspiration for getting dressed, finding your style, and
              making every piece feel like your own.
            </p>
          </div>
        </section>

        <section className="blog-featured" aria-labelledby="blog-featured-title">
          <div className="blog-container blog-featured-card">
            <div className="blog-featured-image">
              <ImageWithFallback
                source={heroImage}
                local
                alt="A featured look from the Bandage style journal"
              />
            </div>
            <div className="blog-featured-content">
              <p className="blog-eyebrow">FEATURED STORY</p>
              <p className="blog-meta">
                <span>Style Guide</span>
                <time dateTime="2026-06-18">June 18, 2026</time>
              </p>
              <h2 id="blog-featured-title">
                Find your own kind of everyday
              </h2>
              <p>
                Personal style isn&apos;t about having more. It&apos;s about
                finding the pieces that make you feel good, then making them
                work in new ways.
              </p>
              <a className="blog-featured-link" href="#latest-stories">
                Explore the latest stories <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </section>

        <section className="blog-articles" id="latest-stories">
          <div className="blog-container">
            <div className="blog-section-heading">
              <div>
                <p className="blog-eyebrow">A FRESH PERSPECTIVE</p>
                <h2>Latest stories</h2>
              </div>
              <p>Style notes, thoughtful finds, and inspiration for the week.</p>
            </div>

            <div className="blog-article-grid">
              {articles.map((article) => (
                <article className="blog-article-card" key={article.title}>
                  <div className="blog-article-image">
                    <ImageWithFallback
                      source={article.image}
                      local
                      alt=""
                      loading="lazy"
                    />
                  </div>
                  <div className="blog-article-content">
                    <p className="blog-meta">
                      <span>{article.category}</span>
                      <time dateTime={article.date}>
                        {new Date(`${article.date}T12:00:00`).toLocaleDateString(
                          "en-US",
                          { month: "long", day: "numeric", year: "numeric" },
                        )}
                      </time>
                    </p>
                    <h3>{article.title}</h3>
                    <p className="blog-article-excerpt">{article.excerpt}</p>
                    <details className="blog-read-more">
                      <summary>
                        Read article <span aria-hidden="true">→</span>
                      </summary>
                      <p>{article.content}</p>
                    </details>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="blog-cta">
          <div className="blog-container blog-cta-inner">
            <div>
              <p className="blog-eyebrow">MAKE IT YOURS</p>
              <h2>Find your next favorite</h2>
              <p>Explore the collection and make room for a new everyday.</p>
            </div>
            <Link to="/shop" className="blog-cta-link">
              Shop the collection <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

export default BlogPage;
