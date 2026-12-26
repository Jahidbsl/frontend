const social = [
  ["Behance", "https://www.behance.net/suraeasahazad"],
  ["Fiverr", "https://www.fiverr.com/kaziaklima"],
  ["Instagram", "https://www.instagram.com/sahazadidesigns"],
  ["Facebook", "https://www.facebook.com/sahazadi.graphicdesigner"],
  ["Pinterest", "https://www.pinterest.com/sahazadidesigns"],
  ["Dribbble", "https://www.dribbble.com/sahazadidesigns"],
  ["LinkedIn", "https://www.linkedin.com/in/sahazadidesigns"],
  ["Reddit", "https://www.reddit.com/u/sahazadidesigns"],
  ["YouTube", "https://www.youtube.com/@sahazadidesigns"],
];
async function Year() {
  "use cache";
  return new Date().getFullYear();
}
export default function Footer() {
  return (
    <footer>
      <p>© <Year /> Sahazadi Designs</p>
      <div>
        {social.map(([name, url]) => (
          <a key={name} href={url} target="_blank" rel="noreferrer">{name}</a>
        ))}
      </div>
    </footer>
  );
}
