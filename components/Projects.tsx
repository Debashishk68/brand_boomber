import "./Projects.css";
import Link from "next/link";

type Project = {
  category: string;
  name: string;
  description: string;
  tags: string[];
  links: { name: string; url: string }[];
  style: "c1" | "c2" | "c3 wide";
  image?: string; // optional screenshot, e.g. "/work/shop.jpg"
};

// Add your videos here. youtubeId is the part after "v=" or "shorts/".
// For your own file, put it in /public and use src instead.
type Video = { title: string; type: string; youtubeId?: string; src?: string };

const videos: Video[] = [
  // { title: "Client promo", type: "Promotional Video", youtubeId: "VIDEO_ID" },
  // { title: "Brand story", type: "Brand Story", src: "/videos/brand.mp4" },
];

const projects: Project[] = [
  {
    category: "E-Commerce & Digital Platforms",
    name: "Digital Experiences",
    description:
      "Modern digital platforms built to improve online shopping, content discovery, and customer experiences.",
    tags: ["Web Development", "E-Commerce", "Responsive UI"],
    links: [
      { name: "OnlineEverything", url: "https://onlineverything.in" },
      { name: "Newz", url: "https://newz.net.au" },
    ],
    style: "c1",
  },
  {
    category: "Business & Automation",
    name: "Business Solutions",
    description:
      "Professional business websites and digital solutions designed to strengthen brand presence and streamline operations.",
    tags: ["Business Websites", "Automation", "Branding"],
    links: [
      { name: "Northwest Automation", url: "https://asplsoftware.com/northwest_automation" },
      { name: "The Brand Project", url: "https://thebrandproject.com.au" },
      { name: "Car-Bon", url: "https://car-bon.com.au" },
    ],
    style: "c2",
  },
  {
    category: "Hospitality & Accommodation",
    name: "Hospitality Websites",
    description:
      "Engaging hospitality and accommodation websites that showcase properties, improve visibility, and make it easier for guests to connect.",
    tags: ["Web Design", "Hospitality", "SEO"],
    links: [
      { name: "Ganesha Sadan Srisailam", url: "https://ganeshasadansrisalam.com/" },
      { name: "Panchjanyam Rest House", url: "https://panchjanyamresthouseguruvayur.com/" },
    ],
    style: "c3 wide",
  },
];

const websites = projects.flatMap((p) =>
  p.links.map((l) => ({ ...l, category: p.category }))
);

export default function Projects() {
  return (
    <section id="work" className="pj">
      <div className="w">
        <header className="pj-head">
          <div>
            <span className="pj-eyebrow">Our Work</span>
            <h2 className="rv">
              Ideas brought to <span>life.</span>
            </h2>
          </div>
          <p>
            A showcase of our digital work: websites, videos, and creative
            solutions that help brands grow.
          </p>
        </header>

        <div className="pj-grid">
          <article className="pj-card pj-feature">
            <span className="pj-label">Our Client’s Websites</span>
            <h3>Stunning websites. Real business growth.</h3>
            <p>Modern, responsive websites built for our clients to grow online.</p>
            <Link className="pj-btn" href="/projects">
              Explore All Websites →
            </Link>
          </article>
          <article className="pj-card">
            <span className="pj-label">Our Client’s Videos</span>
            <h3>Scroll. Watch. Connect.</h3>
            <p>Creative videos that tell stories, build trust and drive action.</p>
            <Link className="pj-btn" href="/projects#videos">
              Watch Our Videos ▶
            </Link>
          </article>
        </div>

         {/* <div id="websites" className="pj-section">
          <h3 className="pj-title">All websites</h3>
          <div className="pj-gallery">  */}
            {/* {websites.map((site) => (
              <a
                key={site.url}
                className="pj-item"
                href={site.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                <div className="pj-thumb"> */}
                  {/* swap for <img src="..." alt="" /> when you have screenshots */}
                  {/* <span>{new URL(site.url).hostname}</span>
                </div>
                <strong>{site.name} ↗</strong>
                <small>{site.category}</small>
              </a>
            ))} */}
          {/* </div>
        </div> */}

        {/* <div id="videos" className="pj-section">
          <h3 className="pj-title">All videos</h3>
          {videos.length === 0 ? (
            <p className="pj-empty">Videos coming soon.</p>
          ) : (
            <div className="pj-gallery">
              {videos.map((v) => (
                <figure key={v.title} className="pj-item">
                  <div className="pj-thumb">
                    {v.youtubeId ? (
                      <iframe
                        src={`https://www.youtube-nocookie.com/embed/${v.youtubeId}`}
                        title={v.title}
                        loading="lazy"
                        allow="encrypted-media; picture-in-picture; fullscreen"
                        allowFullScreen
                      />
                    ) : (
                      <video src={v.src} controls preload="metadata" />
                    )}
                  </div>
                  <strong>{v.title}</strong>
                  <small>{v.type}</small>
                </figure>
              ))}
            </div>
          )}
        </div> */}
      </div>
    </section>
  );
}