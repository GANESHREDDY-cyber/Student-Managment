export default function Reference() {
  const links = [
    { name: "Official Sports Guidelines", url: "https://example.com/sports" },
    { name: "Art Club Rules", url: "https://example.com/art" },
    { name: "Music Resources", url: "https://example.com/music" },
  ];

  return (
    <div style={{ padding: "30px" }}>
      <h2>Reference & Resources</h2>
      <ul>
        {links.map((link, i) => (
          <li key={i}>
            <a href={link.url} target="_blank" rel="noopener noreferrer">
              {link.name}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
