// Blog posts published December 2026: Daiji and recent events.
// Facts checked against the sources listed at the end of each post (21 Dec 2026).
import type { BlogPost } from "./blog-posts"

const PUBLISHED = "2026-12-21"

const src = (links: [string, string][]) =>
  `<h2>Sources</h2>\n<ul>\n${links.map(([label, href]) => `<li><a href="${href}" rel="noopener" target="_blank">${label}</a></li>`).join("\n")}\n</ul>`

const DAIJI_SOURCES = src([
  ["Daijiworld: Ramesh Aravind reinvents himself in 'Daiji' (25 Sep 2025)", "https://www.daijiworld.com/news/newsDisplay?newsID=1293360"],
  ["Daijiworld: 'Daiji' teaser wows audiences with striking costume design (28 Sep 2025)", "https://daijiworld.com/news/newsDisplay?newsID=1293641"],
  ["DT Next: Ramesh Aravind's Daiji teaser unveiled (Sep 2025)", "https://www.dtnext.in/entertainment/cinema/ramesh-aravinds-daiji-teaser-unveiled-846192"],
  ["Daijiworld: Sivasri Skandaprasad turns playback singer with 'Daiji' (31 Oct 2026)", "https://daijiworld.com/news/newsDisplay?newsID=1334018"],
  ["ETV Bharat Kannada: Daiji release date announced (25 Nov 2026)", "https://www.etvbharat.com/kn/entertainment/ramesh-aravind-starrer-daiji-release-date-announce-kas26112500905"],
  ["Vijayavani: Daiji release date fixed (26 Nov 2026)", "https://www.vijayavani.net/cinevani/sandalwood/ramesh-aravind-starrer-daiji-release-date-announced"],
  ["Asianet Suvarna: Ramesh Aravind on his birthday, Daiji and new projects (11 Sep 2026)", "https://kannada.asianetnews.com/sandalwood/kannada-actor-ramesh-aravind-birthday-special-actor-talks-about-daiji-and-his-upcoming-projects-gvd/articleshow-bgr06zm"],
  ["Official teaser: DAIJI – The Beginning (YouTube)", "https://www.youtube.com/watch?v=DNIIyoj5YxM"],
])

export const decemberPosts: BlogPost[] = [
  {
    slug: "daiji-movie-ramesh-aravind",
    published: PUBLISHED,
    title: "Daiji Movie: Everything About Ramesh Aravind's Kannada Horror Thriller",
    description: "Daiji, the Kannada horror thriller starring Dr Ramesh Aravind as Surya, releases on 14 January 2027 (Sankranti). Cast, story, music and teaser.",
    question: "What is the Daiji movie?",
    keywords: ["Daiji movie", "Daiji Kannada movie", "Ramesh Aravind Daiji", "Daiji horror thriller", "Daiji Akash Srivatsa", "Ramesh Aravind new movie"],
    html: `<p><strong><em>Daiji</em> is a Kannada psychological horror thriller starring Dr Ramesh Aravind in the lead role of Surya, releasing in theatres across Karnataka on 14 January 2027, Makara Sankranti.</strong> It is directed by Akash Srivatsa, who also directed Ramesh Aravind in <em>Shivaji Surathkal</em> and its sequel, and is produced by Ravi Kashyap and Sudha Kashyap under the Vibha Kashyap Productions banner. <em>Daiji</em> is Ramesh Aravind's 106th film as a lead actor.</p>
<h2>Daiji at a glance</h2>
<table>
<tbody>
<tr><td>Language</td><td>Kannada</td></tr>
<tr><td>Genre</td><td>Horror thriller with a psychological edge</td></tr>
<tr><td>Lead actor</td><td>Dr Ramesh Aravind as Surya</td></tr>
<tr><td>Director and editor</td><td>Akash Srivatsa</td></tr>
<tr><td>Screenplay</td><td>Abhijith Y R and Akash Srivatsa</td></tr>
<tr><td>Producers</td><td>Ravi Kashyap and Sudha Kashyap (Vibha Kashyap Productions)</td></tr>
<tr><td>Also known as</td><td><em>Daiji – The Beginning</em></td></tr>
<tr><td>Release date</td><td>14 January 2027 (Makara Sankranti), in theatres</td></tr>
</tbody>
</table>
<h2>What is Daiji about?</h2>
<p>The makers have not released a full synopsis. The title refers to a spirit deity, which director Akash Srivatsa describes as "a ghost god", drawn from spiritual beliefs. The story idea came from producer Ravi Kashyap, who says it is based on a real incident he witnessed while abroad; Ramesh Aravind has described it as a story set in the UK, with an English ghost rather than an Indian one. A sunflower is central to the mystery. Read more in <a href="/blog/daiji-meaning-and-story">What does Daiji mean?</a></p>
<h2>What has Ramesh Aravind said about Daiji?</h2>
<p>When the teaser came out in September 2025, Ramesh Aravind told Daijiworld: "This isn't your run-of-the-mill horror film. The story is layered, and Akash has brought a fresh narrative structure to the genre." He compared the experience to his long association with the director K. Balachander, under whom he acted in ten films, and said he looked forward to continuing "that same creative energy with Akash".</p>
<h2>Who else is in Daiji?</h2>
<p>Radhika Narayan plays Bhoomi and Diganth plays Gagan, Surya's younger brother. Avinash, B M Giriraj and international actors including Alexandra Taylor also appear. See the <a href="/blog/daiji-cast-and-crew">full Daiji cast and crew</a>.</p>
<h2>Daiji music</h2>
<p>The film has songs sung by Sonu Nigam and by Sivasri Skandaprasad, who makes her Kannada playback debut with <em>Daiji</em>. Music is by Judah Sandhy, Nakul Abhyankar and Sachin Basrur. Details are in <a href="/blog/daiji-songs-music">Daiji songs and music</a>.</p>
<h2>When will Daiji release?</h2>
<p><em>Daiji</em> releases in theatres on <strong>14 January 2027</strong>, the festival of Makara Sankranti. The makers announced the date in November 2026. See <a href="/blog/daiji-release-date">Daiji release date</a>.</p>
${DAIJI_SOURCES}`,
  },
  {
    slug: "daiji-cast-and-crew",
    published: PUBLISHED,
    title: "Daiji Cast and Crew: Full List of Actors and Technicians",
    description: "Full cast and crew of Daiji: Ramesh Aravind as Surya, Radhika Narayan as Bhoomi, Diganth as Gagan, directed by Akash Srivatsa.",
    question: "Who is in the cast of Daiji?",
    keywords: ["Daiji cast", "Daiji cast and crew", "Daiji Radhika Narayan", "Daiji Diganth", "Daiji director", "Daiji music director"],
    html: `<p><strong>Dr Ramesh Aravind leads the cast of <em>Daiji</em> as Surya, with Radhika Narayan as Bhoomi and Diganth as Gagan, Surya's younger brother.</strong> The Kannada horror thriller is directed and edited by Akash Srivatsa and releases on 14 January 2027.</p>
<h2>Daiji cast</h2>
<table>
<thead><tr><th>Actor</th><th>Role</th></tr></thead>
<tbody>
<tr><td>Dr Ramesh Aravind</td><td>Surya (lead)</td></tr>
<tr><td>Radhika Narayan</td><td>Bhoomi</td></tr>
<tr><td>Diganth</td><td>Gagan, Surya's younger brother</td></tr>
<tr><td>Avinash</td><td>Not yet revealed</td></tr>
<tr><td>B M Giriraj</td><td>Key role (not yet revealed)</td></tr>
<tr><td>K S Sridhar</td><td>Not yet revealed</td></tr>
<tr><td>Nidhi Hegde</td><td>Not yet revealed</td></tr>
<tr><td>Alexandra Taylor, Sandy Higgins</td><td>International cast</td></tr>
</tbody>
</table>
<p>Ramesh Aravind said he enjoyed "Diganth's vibrance and screen presence" and that working with international actors "added a unique dimension" to the film. Radhika Narayan has called Bhoomi her most challenging role since <em>Rangi Taranga</em>.</p>
<h2>Daiji crew</h2>
<table>
<thead><tr><th>Department</th><th>Name</th></tr></thead>
<tbody>
<tr><td>Director</td><td>Akash Srivatsa</td></tr>
<tr><td>Screenplay</td><td>Abhijith Y R, Akash Srivatsa</td></tr>
<tr><td>Editing</td><td>Akash Srivatsa</td></tr>
<tr><td>Producers</td><td>Ravi Kashyap, Sudha Kashyap (Vibha Kashyap Productions)</td></tr>
<tr><td>Music</td><td>Judah Sandhy, Nakul Abhyankar, Sachin Basrur</td></tr>
<tr><td>Lyrics</td><td>Dhananjaya (two songs), Sachin Basrur (one song)</td></tr>
<tr><td>Cinematography</td><td>Shreesha Kuduvalli</td></tr>
<tr><td>Costume design</td><td>Lakshmi Krishna</td></tr>
<tr><td>Casting</td><td>Sunayana</td></tr>
</tbody>
</table>
<p>Press reports spell some names differently (for example "Jude Sandy" and "Shrish Kooduvalli"); the spellings above follow the most recent coverage.</p>
<p>For the film overview, see <a href="/blog/daiji-movie-ramesh-aravind">Daiji movie: everything we know</a>.</p>
${DAIJI_SOURCES}`,
  },
  {
    slug: "daiji-meaning-and-story",
    published: PUBLISHED,
    title: "What Does Daiji Mean? The Title and the Real Story Behind the Film",
    description: "Daiji means a spirit deity, or 'ghost god'. The Ramesh Aravind film is set in the UK and based on a real incident its producer witnessed abroad.",
    question: "What does Daiji mean?",
    keywords: ["Daiji meaning", "what is Daiji", "Daiji story", "Daiji real incident", "Daiji spirit deity", "Daiji Ramesh Aravind story"],
    html: `<p><strong>"Daiji" refers to a spirit deity, which director Akash Srivatsa describes as "a ghost god", an element drawn from spiritual beliefs.</strong> The film of that name, starring Dr Ramesh Aravind, is a Kannada horror thriller built around this idea.</p>
<h2>Where did the story come from?</h2>
<p>The story idea came from the film's producer. Speaking at the time of the teaser, he said: "Ten years ago, I had narrated this story to director Akash Srivatsa. The idea is based on a real incident I witnessed while abroad." In October 2026 the producers again described <em>Daiji</em> as "a story rooted in real-life incidents".</p>
<p>Ramesh Aravind has said the film is set in the UK and that its ghost is an English one rather than an Indian one. That foreign connection shows on screen: the cast includes international actors such as Alexandra Taylor and Sandy Higgins alongside the Kannada cast.</p>
<h2>Is Daiji a regular horror film?</h2>
<p>According to its makers, no. Coverage of the teaser described an intense, dark tone with "a psychological edge unlike conventional horror flicks". Ramesh Aravind put it this way: "This isn't your run-of-the-mill horror film. The story is layered, and Akash has brought a fresh narrative structure to the genre."</p>
<h2>What is the plot of Daiji?</h2>
<p>A full synopsis has not been released. Ramesh Aravind plays Surya, Diganth plays his younger brother Gagan, and Radhika Narayan plays Bhoomi. Surya, Bhoomi and Gagana mean sun, earth and sky, and the director says the three characters stand for these basic elements of nature. A sunflower, a symbol of sunlight, hope and renewal, is tied to a mystery around a child's birth.</p>
<h2>Why does Daiji release on Sankranti?</h2>
<p>Makara Sankranti marks the day the sun changes its path and enters Makara. Director Akash Srivatsa says the team chose the date because the film explores hidden mysteries of the life cycle, and its hero is named after the sun.</p>
<h2>Why is it also called Daiji – The Beginning?</h2>
<p>The official teaser is titled <em>Daiji – The Beginning</em>. The makers have not said whether this means further films are planned.</p>
<p>More: <a href="/blog/daiji-movie-ramesh-aravind">Daiji movie overview</a> · <a href="/blog/daiji-cast-and-crew">Daiji cast and crew</a></p>
${DAIJI_SOURCES}`,
  },
  {
    slug: "daiji-teaser",
    published: PUBLISHED,
    title: "Daiji Teaser: What the First Look at Ramesh Aravind's Horror Film Reveals",
    description: "The 71-second Daiji teaser, released in September 2025, introduced Ramesh Aravind's new avatar in Akash Srivatsa's Kannada horror thriller.",
    question: "When was the Daiji teaser released?",
    keywords: ["Daiji teaser", "Daiji trailer", "Daiji The Beginning teaser", "Ramesh Aravind Daiji teaser", "Daiji first look"],
    html: `<p><strong>The teaser of <em>Daiji</em> was released in September 2025.</strong> Titled <em>Daiji – The Beginning</em>, the 71-second video introduced Dr Ramesh Aravind in what Daijiworld called "a completely new avatar", in a dark, mysterious thriller with supernatural elements.</p>
<h2>What does the teaser show?</h2>
<ul>
<li><strong>Tone:</strong> intense and dark, with what reviewers called a psychological edge rather than standard horror shocks.</li>
<li><strong>Look:</strong> the costume design by Lakshmi Krishna was singled out in press coverage as a highlight of the teaser.</li>
<li><strong>Story:</strong> it gives away very little, which keeps the focus on mood and on Ramesh Aravind's character, Surya.</li>
</ul>
<p>You can watch it on YouTube: <a href="https://www.youtube.com/watch?v=DNIIyoj5YxM" rel="noopener" target="_blank">DAIJI – The Beginning, official teaser</a>.</p>
<h2>How did audiences respond?</h2>
<p>Within days of release, Daijiworld reported that the teaser was "receiving widespread acclaim", particularly for its visuals and costume design.</p>
<h2>What did Ramesh Aravind say at the time?</h2>
<p>"This isn't your run-of-the-mill horror film," he said. "The story is layered, and Akash has brought a fresh narrative structure to the genre."</p>
<h2>Is there a Daiji trailer?</h2>
<p>Not yet. The film releases on 14 January 2027, and the trailer is expected before then. See <a href="/blog/daiji-release-date">Daiji release date: latest update</a>.</p>
${DAIJI_SOURCES}`,
  },
  {
    slug: "daiji-songs-music",
    published: PUBLISHED,
    title: "Daiji Songs: Sonu Nigam, Sivasri Skandaprasad and the Film's Music",
    description: "Daiji's songs feature Sonu Nigam and the Kannada playback debut of Sivasri Skandaprasad. Music by Judah Sandhy, Nakul Abhyankar and Sachin Basrur.",
    question: "Who sang the songs in Daiji?",
    keywords: ["Daiji songs", "Daiji music director", "Daiji Sonu Nigam", "Sivasri Skandaprasad Daiji", "Daiji Kannada songs", "Daiji album"],
    html: `<p><strong>The songs of <em>Daiji</em> are sung by Sonu Nigam, Sivasri Skandaprasad and others, with music by Judah Sandhy, Nakul Abhyankar and Sachin Basrur.</strong> <em>Daiji</em> marks Sivasri Skandaprasad's debut as a playback singer in Kannada cinema.</p>
<h2>Who sings in Daiji?</h2>
<table>
<thead><tr><th>Singer</th><th>Details</th></tr></thead>
<tbody>
<tr><td>Sonu Nigam</td><td>Sings one of the two songs written by Dhananjaya</td></tr>
<tr><td>Sivasri Skandaprasad</td><td>Sings the other Dhananjaya song; her Kannada playback debut</td></tr>
<tr><td>Sachin Basrur</td><td>Wrote and sang one track himself</td></tr>
<tr><td>Vibha</td><td>Sings an English-language song composed by Judah Sandhy</td></tr>
<tr><td>Abbi V</td><td>Sings a devotional song</td></tr>
</tbody>
</table>
<h2>Who composed the music?</h2>
<p>Three composers worked on the film: Judah Sandhy, who also scores the background music, Nakul Abhyankar and Sachin Basrur. A background score matters more than usual in a horror thriller, where much of the tension comes from sound. Sound mixing was under way in late 2026.</p>
<h2>Who wrote the lyrics?</h2>
<p>Dhananjaya wrote the lyrics for two songs. Sachin Basrur wrote the words for the track he sings.</p>
<h2>When will the Daiji songs be released?</h2>
<p>The song titles have not been announced. With the film releasing on 14 January 2027, the songs are expected in the weeks before; follow the <a href="https://www.instagram.com/ramesh.aravind.official/" rel="noopener" target="_blank">official Instagram</a> and <a href="https://www.youtube.com/c/RameshAravindOfficial" rel="noopener" target="_blank">YouTube channel</a> for announcements.</p>
<p>More: <a href="/blog/daiji-movie-ramesh-aravind">Daiji movie overview</a></p>
${DAIJI_SOURCES}`,
  },
  {
    slug: "daiji-release-date",
    published: PUBLISHED,
    title: "Daiji Release Date: Ramesh Aravind's Film Releases on 14 January 2027",
    description: "Daiji releases in theatres across Karnataka on 14 January 2027, Makara Sankranti. Release timeline, why Sankranti, and where to get updates.",
    question: "When is Daiji releasing?",
    keywords: ["Daiji release date", "Daiji release", "Daiji movie release date", "Ramesh Aravind upcoming movie", "Daiji OTT"],
    html: `<p><strong><em>Daiji</em> releases in theatres across Karnataka on 14 January 2027, the festival of Makara Sankranti.</strong> The makers announced the date with a new poster in late November 2026.</p>
<h2>Daiji timeline so far</h2>
<table>
<thead><tr><th>When</th><th>Milestone</th></tr></thead>
<tbody>
<tr><td>September 2025</td><td>Teaser, <em>Daiji – The Beginning</em>, released</td></tr>
<tr><td>2026</td><td>Shooting completed; film enters post-production</td></tr>
<tr><td>September 2026</td><td>New poster released on Ramesh Aravind's birthday</td></tr>
<tr><td>October 2026</td><td>Songs recorded with Sonu Nigam and Sivasri Skandaprasad; sound mixing and VFX under way</td></tr>
<tr><td>November 2026</td><td>Release date announced: 14 January 2027</td></tr>
<tr><td>14 January 2027</td><td>Theatrical release on Makara Sankranti</td></tr>
</tbody>
</table>
<h2>Why Sankranti?</h2>
<p>Makara Sankranti is the day the sun changes its path. Director Akash Srivatsa says the team chose it because the film explores hidden mysteries of the life cycle; the hero, Surya, is named after the sun. Read more in <a href="/blog/daiji-meaning-and-story">What does Daiji mean?</a></p>
<h2>Will Daiji release on OTT?</h2>
<p><em>Daiji</em> is planned as a theatrical release. No streaming partner has been announced.</p>
<h2>Where to get official updates</h2>
<ul>
<li><a href="https://www.instagram.com/ramesh.aravind.official/" rel="noopener" target="_blank">Dr Ramesh Aravind on Instagram</a></li>
<li><a href="https://www.youtube.com/c/RameshAravindOfficial" rel="noopener" target="_blank">Official YouTube channel</a></li>
<li>This blog</li>
</ul>
<p>More: <a href="/blog/daiji-movie-ramesh-aravind">Daiji movie overview</a> · <a href="/blog/ramesh-aravind-2026-year-in-review">Ramesh Aravind in 2026</a></p>
${DAIJI_SOURCES}`,
  },
  {
    slug: "ramesh-aravind-akash-srivatsa-shivaji-surathkal-to-daiji",
    published: PUBLISHED,
    title: "Ramesh Aravind and Akash Srivatsa: From Shivaji Surathkal to Daiji",
    description: "Daiji is the third film pairing Dr Ramesh Aravind with director Akash Srivatsa, after Shivaji Surathkal (2020) and Shivaji Surathkal 2 (2023).",
    question: "Which films have Ramesh Aravind and Akash Srivatsa made together?",
    keywords: ["Ramesh Aravind Akash Srivatsa", "Akash Srivatsa films", "Shivaji Surathkal director", "Daiji director", "Ramesh Aravind thriller movies"],
    html: `<p><strong>Dr Ramesh Aravind and director Akash Srivatsa have made three films together: <em>Shivaji Surathkal</em> (2020), <em>Shivaji Surathkal 2</em> (2023) and the upcoming <em>Daiji</em>.</strong> All three are thrillers, and the partnership has given Ramesh Aravind some of the most talked-about roles of his later career.</p>
<h2>The three films</h2>
<table>
<thead><tr><th>Film</th><th>Year</th><th>Genre</th><th>Ramesh Aravind's role</th></tr></thead>
<tbody>
<tr><td><em>Shivaji Surathkal</em></td><td>2020</td><td>Detective thriller</td><td>Detective Shivaji Surathkal</td></tr>
<tr><td><em>Shivaji Surathkal 2</em></td><td>2023</td><td>Detective thriller</td><td>Detective Shivaji Surathkal</td></tr>
<tr><td><em>Daiji</em></td><td>Upcoming</td><td>Horror thriller</td><td>Surya</td></tr>
</tbody>
</table>
<h2>What the partnership has achieved</h2>
<p>For <em>Shivaji Surathkal 2</em>, Ramesh Aravind won Best Actor at the 5th Chandanavana Film Critics Academy Awards. Read more in <a href="/blog/shivaji-surathkal-ramesh-aravind-detective">Shivaji Surathkal: Ramesh Aravind as a detective</a>.</p>
<h2>Why move from detective to horror?</h2>
<p>With <em>Daiji</em>, the pair move from crime-solving to the supernatural. Ramesh Aravind has said Akash Srivatsa "has brought a fresh narrative structure to the genre", and compared their working relationship to his years with K. Balachander: "I've acted in ten films under the legendary K. Balachander, and I look forward to continuing that same creative energy with Akash." Srivatsa, for his part, said Ramesh Aravind "felt like the perfect fit for the lead, and he instantly connected with the story."</p>
<p>Akash Srivatsa also edits <em>Daiji</em> himself and co-wrote its screenplay with Abhijith Y R.</p>
<h2>Ramesh Aravind and the supernatural</h2>
<p><em>Daiji</em> follows <em>Bhairadevi</em> (2024), a supernatural thriller in which Ramesh Aravind played DCP Aravind. This time he leads the story himself.</p>
<p>More: <a href="/blog/daiji-movie-ramesh-aravind">Daiji movie overview</a></p>
${src([
  ["Daijiworld: Ramesh Aravind reinvents himself in 'Daiji' (25 Sep 2025)", "https://www.daijiworld.com/news/newsDisplay?newsID=1293360"],
  ["Wikipedia: Ramesh Aravind filmography", "https://en.wikipedia.org/wiki/Ramesh_Aravind_filmography"],
  ["Wikipedia: Akash Srivatsa", "https://en.wikipedia.org/wiki/Akash_Srivatsa"],
])}`,
  },
  {
    slug: "kannadada-dhruva-thare-prajavani-cine-sammana-2026",
    published: PUBLISHED,
    title: "Kannadada Dhruva Thare: Ramesh Aravind Honoured at Prajavani Cine Sammana 2026",
    description: "In June 2026 Prajavani conferred the honorary title 'Kannadada Dhruva Thare' on Dr Ramesh Aravind for his contribution to Kannada cinema, literature and society.",
    question: "What is the Kannadada Dhruva Thare honour?",
    keywords: ["Kannadada Dhruva Thare", "Ramesh Aravind Prajavani", "Prajavani Cine Sammana 2026", "Ramesh Aravind award 2026", "Ramesh Aravind honour"],
    html: `<p><strong>At the Prajavani Cine Sammana 2026, held in Bengaluru in June 2026, Dr Ramesh Aravind received the honorary title "Kannadada Dhruva Thare".</strong> The Kannada daily Prajavani gave the title in recognition of his contribution to Kannada culture, cinema, literature and society.</p>
<h2>What does Kannadada Dhruva Thare mean?</h2>
<p>"Dhruva Thare" is the pole star, the fixed star used for guidance. "Kannadada Dhruva Thare" means the pole star of Kannada: a figure who has stayed constant and given direction over a long career. For Ramesh Aravind that career runs from his debut in 1986 to more than 140 films, eight films as director, five seasons of <em>Weekend With Ramesh</em> and bestselling books such as <em>Preetiyinda Ramesh</em>.</p>
<h2>What is the Prajavani Cine Sammana?</h2>
<p>The Prajavani Cine Sammana is an annual awards event run by Prajavani to honour Kannada filmmakers, actors and technicians. The 2026 edition was its fourth, recognising work across 15 categories for Kannada films released in 2025.</p>
<h2>Why was Ramesh Aravind honoured?</h2>
<p>The title recognises work that goes beyond acting:</p>
<ul>
<li><strong>Cinema:</strong> four decades as actor and director in Kannada, Tamil, Telugu and Hindi</li>
<li><strong>Literature:</strong> his books, including <em>Preetiyinda Ramesh</em> and <em>Art of Success</em></li>
<li><strong>Society:</strong> his talks as a motivational speaker and the life stories told on <em>Weekend With Ramesh</em></li>
</ul>
<h2>Other recent honours</h2>
<ul>
<li>2025: 23 August declared "Dr Ramesh Aravind Day" in Austin, Texas (<a href="/blog/dr-ramesh-aravind-day-austin">read more</a>)</li>
<li>2024: Best Actor, Chandanavana Film Critics Academy Awards, for <em>Shivaji Surathkal 2</em></li>
<li>2022: Honorary doctorate from Rani Channamma University, Belagavi</li>
</ul>
<p>See the full list in <a href="/blog/ramesh-aravind-awards-and-honours">Ramesh Aravind awards and honours</a> and on the <a href="/awards">Awards page</a>.</p>
${src([
  ["Wikipedia: Ramesh Aravind", "https://en.wikipedia.org/wiki/Ramesh_Aravind"],
  ["Prajavani Cine Sammana 2026 (official site)", "https://pvca.prajavani.net/"],
])}`,
  },
  {
    slug: "dr-ramesh-aravind-day-austin",
    published: PUBLISHED,
    title: "Dr Ramesh Aravind Day: How Austin, Texas Honoured Him on 23 August",
    description: "The City of Austin proclaimed 23 August 2025 as 'Dr Ramesh Aravind Day' at the Day of Gratitude Gala 2025, held at Austin Central Library.",
    question: "What is Dr Ramesh Aravind Day?",
    keywords: ["Dr Ramesh Aravind Day", "Ramesh Aravind Austin", "Day of Gratitude Gala 2025", "Ramesh Aravind USA", "Ramesh Aravind honour Texas"],
    html: `<p><strong>"Dr Ramesh Aravind Day" is 23 August, proclaimed by the City of Austin, Texas, in 2025.</strong> Austin Mayor Pro Tem Vanessa Fuentes presented the official mayoral proclamation at the Day of Gratitude Gala 2025, held at the Austin Central Library Special Events Center.</p>
<h2>What happened at the gala?</h2>
<p>The Day of Gratitude Gala brought together the Kannada and Indian community in Austin with civic and nonprofit leaders. Alongside the proclamation, the evening included a musical tribute and the debut of a song. Guests named in the event's announcement included CNN Hero and nonprofit founder Doniece Sandoval and David Gray, the City of Austin's Homeless Strategy Officer.</p>
<h2>Why gratitude?</h2>
<p>Gratitude is a theme Ramesh Aravind returns to in his talks, his books and on <em>Weekend With Ramesh</em>, where guests thank the people who shaped their lives. A gala built around gratitude was a natural setting for the honour.</p>
<h2>Is this his first international recognition?</h2>
<p>He has a large following among Kannada communities abroad, and in 2025 Feedspot ranked him the 4th top motivational speaker in India and 28th in the world. The Austin proclamation is the first civic honour of its kind for him in the United States.</p>
<h2>Booking Dr Ramesh Aravind for an event</h2>
<p>He speaks at corporate, college and community events in India and overseas. See the <a href="/speaker-portfolio">speaker page</a> or write to the team through the <a href="/contact">contact page</a>.</p>
<p>More: <a href="/blog/kannadada-dhruva-thare-prajavani-cine-sammana-2026">Kannadada Dhruva Thare honour (2026)</a> · <a href="/blog/ramesh-aravind-awards-and-honours">All awards and honours</a></p>
${src([
  ["City of Austin proclaims August 23 as Dr. Ramesh Aravind Day (press release, 17 Sep 2025)", "https://markets.financialcontent.com/pennwell.pennenergy/article/newsdirect-2025-9-17-city-of-austin-proclaims-august-23-as-dr-ramesh-aravind-day-during-the-day-of-gratitude-gala-2025"],
  ["Wikipedia: Ramesh Aravind", "https://en.wikipedia.org/wiki/Ramesh_Aravind"],
])}`,
  },
  {
    slug: "ramesh-aravind-2026-year-in-review",
    published: PUBLISHED,
    title: "Ramesh Aravind in 2026: KD The Devil, Daiji and Upcoming Movies",
    description: "Dr Ramesh Aravind's 2026: KD: The Devil, Raktha Kashmira, the Kannadada Dhruva Thare and Udaya Kannadiga honours, and Daiji releasing 14 January 2027.",
    question: "What are Ramesh Aravind's latest and upcoming movies?",
    keywords: ["Ramesh Aravind 2026", "Ramesh Aravind latest movie", "Ramesh Aravind upcoming movies", "KD The Devil Ramesh Aravind", "Raktha Kashmira", "Yours Sincerely Raam"],
    html: `<p><strong>In 2026 Dr Ramesh Aravind appeared in <em>KD: The Devil</em> and <em>Raktha Kashmira</em>, received the "Kannadada Dhruva Thare" honour from Prajavani, and completed his 106th lead film, the horror thriller <em>Daiji</em>, which releases on 14 January 2027.</strong> Here is his year, and what comes next.</p>
<h2>Films released in 2026</h2>
<table>
<thead><tr><th>Film</th><th>Released</th><th>Role</th></tr></thead>
<tbody>
<tr><td><em>Raktha Kashmira</em></td><td>January 2026</td><td>Special appearance as himself in the song "Star Star"; directed by S. V. Rajendra Singh Babu</td></tr>
<tr><td><em>KD: The Devil</em></td><td>30 April 2026</td><td>Dharma, a school headmaster and brother of the hero, Kaali; directed by Prem</td></tr>
</tbody>
</table>
<p><em>KD: The Devil</em>, starring Dhruva Sarja, began streaming on ZEE5 on 5 June 2026 in Kannada, with dubbed versions in Tamil, Telugu and Malayalam. Ramesh Aravind has described Dharma as a righteous man who believes in doing things the right way.</p>
<h2>Honours in 2026</h2>
<ul>
<li><strong>June 2026:</strong> Prajavani conferred on him the title "Kannadada Dhruva Thare" for his contribution to Kannada culture, cinema, literature and society. <a href="/blog/kannadada-dhruva-thare-prajavani-cine-sammana-2026">Read more</a>.</li>
<li><strong>October 2026:</strong> he received the Udaya Kannadiga 2026 award from Sun Udaya, saying it honours Kannadigas and Kannada identity with pride.</li>
</ul>
<h2>Upcoming Ramesh Aravind movies</h2>
<table>
<thead><tr><th>Film</th><th>His role</th><th>Status</th></tr></thead>
<tbody>
<tr><td><em><a href="/blog/daiji-movie-ramesh-aravind">Daiji</a></em></td><td>Lead (Surya)</td><td>Releases 14 January 2027</td></tr>
<tr><td><em>Yours Sincerely Raam</em></td><td>Actor; directed by Vikhyath A R</td><td>Completed</td></tr>
<tr><td><em>Thunthuru</em></td><td>Actor; directed by Mussanje Mahesh</td><td>Upcoming</td></tr>
<tr><td><em>Butterfly</em></td><td>Director; Kannada remake of the Hindi film <em>Queen</em></td><td>Awaiting release</td></tr>
</tbody>
</table>
<p>Apart from <em>Daiji</em>, release dates for these films have not been officially announced.</p>
<h2>Where to follow him</h2>
<p>Dr Ramesh Aravind shares event appearances, talks and film updates with more than a million followers on <a href="https://www.instagram.com/ramesh.aravind.official/" rel="noopener" target="_blank">Instagram</a>, and longer talks on his <a href="https://www.youtube.com/c/RameshAravindOfficial" rel="noopener" target="_blank">YouTube channel</a>.</p>
<p>More: <a href="/blog/ramesh-aravind-movies-guide">Ramesh Aravind movies guide</a> · <a href="/movies">Filmography</a></p>
${src([
  ["Wikipedia: Ramesh Aravind filmography", "https://en.wikipedia.org/wiki/Ramesh_Aravind_filmography"],
  ["Wikipedia: KD: The Devil", "https://en.wikipedia.org/wiki/KD:_The_Devil"],
  ["DT Next: Ramesh Aravind joins KD – The Devil", "https://www.dtnext.in/entertainment/cinema/ramesh-aravind-joins-dhruva-sarja-shilpa-shetty-kundra-sanjay-dutt-starrer-kd-the-devil-745502"],
  ["Filmibeat: Ramesh Aravind movies", "https://www.filmibeat.com/celebs/ramesh-aravind.html"],
  ["Public TV: Udaya Kannadiga 2026 award (Oct 2026)", "https://publictv.in/udaya-kannadiga-2026-award-program/"],
  ["ETV Bharat Kannada: Daiji release date announced (25 Nov 2026)", "https://www.etvbharat.com/kn/entertainment/ramesh-aravind-starrer-daiji-release-date-announce-kas26112500905"],
  ["Wikipedia: Ramesh Aravind", "https://en.wikipedia.org/wiki/Ramesh_Aravind"],
])}`,
  },
]
