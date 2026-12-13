import ArrasReviewCarousel from "./arras-review-carousel";
import { ArrowUpRight } from "lucide-react";

const stamps = ["poppies", "italy", "cove", "sakura", "island"];

const thread = "https://www.reddit.com/r/macapps/comments/1x8yz99/os_arras_v25_native_macos_desktop_photo_widgets/";
const comments = [
  {
    author: "AceReviewer",
    subreddit: "r/MacOSApps",
    quote: "This is very nice. Thank you for making it free and accessible.",
    url: "https://www.reddit.com/r/MacOSApps/comments/1u5bmnt/comment/orjtccm/",
  },
  {
    author: "LostInInaka",
    quote: "Been using it since…sorry I forgot what the app used to be called before the name change to arras …but always been great!",
    url: "https://www.reddit.com/r/macapps/comments/1x8yz99/comment/phgwwfz/",
  },
  {
    author: "blazegreenhalgh",
    quote: "Cool app, such cozy vibes. Great work",
    url: "https://www.reddit.com/r/macapps/comments/1x8yz99/comment/phhexqf/",
  },
  {
    author: "21CenturyAD",
    quote: "This is such a good app! Thanks for making it free and open source!",
    url: "https://www.reddit.com/r/macapps/comments/1x8yz99/comment/phhj84g/",
  },
  {
    author: "_alanb",
    quote: "Cheers to your excellent work on this app.",
    url: "https://www.reddit.com/r/macapps/comments/1x8yz99/comment/phhata2/",
  },
  {
    author: "meuwop",
    subreddit: "r/MacOSApps",
    quote: "Nice work!",
    url: "https://www.reddit.com/r/MacOSApps/comments/1u5bmnt/comment/p5t01t9/",
  },
  {
    author: "BarisSayit",
    quote: "Looks nice. It being open source is another great point.",
    url: "https://www.reddit.com/r/macapps/comments/1x8yz99/comment/phihzw6/",
  },
  {
    author: "JeyK333",
    quote: "nice to see it notarized now. that gatekeeper warning puts a lot of people off open-source mac apps.",
    url: "https://www.reddit.com/r/macapps/comments/1x8yz99/comment/phi36nq/",
  },
  {
    author: "Sea_Confidence_57",
    quote: "always needed one !!",
    url: "https://www.reddit.com/r/macapps/comments/1x8yz99/comment/phgu5qr/",
  },
  {
    author: "iamgroad",
    subreddit: "r/MacOSApps",
    quote: "Very nice and thanks for Making it Open Source ❤️👍",
    url: "https://www.reddit.com/r/MacOSApps/comments/1u5bmnt/comment/orjjlku/",
  },
];

export default function ArrasCommunity() {
  return (
    <section className="postbox" aria-labelledby="arras-community-heading">
      <div className="ar-wrap postbox-inner">
        <header>
          <h2 id="arras-community-heading">Notes from <em>Reddit.</em></h2>
          <a href={thread}>Join the discussion <ArrowUpRight size={17} /></a>
        </header>
        <ArrasReviewCarousel>
          {comments.map(({ author, quote, subreddit = "r/macapps", url }, index) => (
            <figure className="postcard" key={url}>
              <div className="postage" aria-hidden="true">
                <img src={`/puremac/arras/2.6/${stamps[index % stamps.length]}-120.webp`} alt="" loading="lazy" />
              </div>
              <blockquote cite={url}>“{quote}”</blockquote>
              <figcaption>
                <a href={url}>u/{author} <ArrowUpRight size={15} /></a>
                <span>{subreddit}</span>
              </figcaption>
            </figure>
          ))}
        </ArrasReviewCarousel>
      </div>
    </section>
  );
}
